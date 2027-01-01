import { ensureSectionExists } from './classSection.service.js';
import ExcelJS from 'exceljs';
import { supabaseAdmin } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { resetStudentCredential } from './schoolAdmin.service.js';
import { assertStudentsInSchool } from './studentDirectory.service.js';
import { revokeSessionsForUsers } from '../lib/sessions.js';
import { writeAuditLog } from './auditLog.service.js';
import type { StudentCredential } from './schoolAdmin.service.js';

/**
 * Bulk roster operations behind the student directory's selection bar.
 *
 * Every function re-verifies that the ids belong to the caller's school
 * before writing — the ids arrive from the client, so they are treated as
 * untrusted input no matter which portal sent them.
 */

export interface BulkOutcome {
  succeeded: number;
  failed: { studentId: string; reason: string }[];
}

/**
 * Regenerate PIN (Class 1-4) or password (Class 5-10) for each selected
 * student and return the new credentials for printing.
 *
 * Deliberately sequential: each reset is an auth-admin write, and firing
 * hundreds concurrently gets rate-limited and leaves the roster in a
 * half-reset state that's impossible to reconcile against printed slips.
 * One failure does not abort the rest — the caller gets both lists, so a
 * partial run is still usable and the failures are visible.
 */
export async function bulkResetStudentCredentials(
  schoolId: string,
  studentIds: string[],
  actorId: string,
): Promise<BulkOutcome & { credentials: StudentCredential[] }> {
  await assertStudentsInSchool(studentIds, schoolId);

  const credentials: StudentCredential[] = [];
  const failed: BulkOutcome['failed'] = [];

  for (const studentId of studentIds) {
    try {
      credentials.push(await resetStudentCredential(schoolId, studentId, actorId));
    } catch (err) {
      failed.push({
        studentId,
        reason: err instanceof ApiError ? err.message : 'Reset failed',
      });
    }
  }

  return { succeeded: credentials.length, failed, credentials };
}

/**
 * Move students into another class-section (transfers, section rebalancing).
 *
 * Note this can change a student's batch: moving Class 4 -> 5 flips them from
 * PIN login to password login, and batch_id is a generated column so it
 * follows automatically. Their existing PIN hash stays until a credential
 * reset is run, which the UI prompts for after a cross-batch move.
 */
export async function bulkMoveStudents(
  schoolId: string,
  studentIds: string[],
  target: { classNum: number; section: string },
): Promise<BulkOutcome & { crossBatch: number }> {
  await assertStudentsInSchool(studentIds, schoolId);

  if (target.classNum < 1 || target.classNum > 10) {
    throw new ApiError('VALIDATION_ERROR', 'Class must be between 1 and 10');
  }
  const section = target.section.trim().toUpperCase();
  if (!section) throw new ApiError('VALIDATION_ERROR', 'Section is required');

  // Count how many cross the Class 4/5 PIN-vs-password boundary so the UI can
  // tell the admin their logins need reissuing.
  const { data: before, error: beforeError } = await supabaseAdmin
    .from('student_profiles')
    .select('user_id, class_num')
    .in('user_id', studentIds);
  if (beforeError) throw new ApiError('INTERNAL_ERROR', 'Failed to read students', beforeError.message);

  const targetIsBatch1 = target.classNum <= 4;
  const crossBatch = (before ?? []).filter((r) => (r.class_num <= 4) !== targetIsBatch1).length;

  // A section that exists only on the student has no teachers and no timetable.
  await ensureSectionExists(schoolId, target.classNum, section);

  const { error } = await supabaseAdmin
    .from('student_profiles')
    .update({ class_num: target.classNum, section })
    .in('user_id', studentIds);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to move students', error.message);

  return { succeeded: studentIds.length, failed: [], crossBatch };
}

/**
 * Enable or disable logins in bulk (students who left, or locking a cohort
 * out during an exam window). Reversible — this never deletes a record.
 */
export async function bulkSetStudentActive(
  schoolId: string,
  studentIds: string[],
  isActive: boolean,
  actorId: string,
): Promise<BulkOutcome> {
  await assertStudentsInSchool(studentIds, schoolId);

  const { error } = await supabaseAdmin
    .from('user_profiles')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .in('id', studentIds);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to update student accounts', error.message);

  // One entry for the batch, not one per student: this is a single
  // administrative decision, and a 300-row burst would bury the log.
  await writeAuditLog({
    schoolId,
    actorId,
    action: isActive ? 'student.reactivated' : 'student.deactivated',
    entity: 'student',
    metadata: { count: studentIds.length, studentIds },
  });

  // requireAuth re-reads is_active per request, so a deactivated student is
  // refused on their very next call regardless. Revoking as well closes the
  // token they are still holding on a shared lab machine right now.
  if (!isActive) {
    await revokeSessionsForUsers(studentIds, 'account_deactivated', { actorId, schoolId });
  }

  return { succeeded: studentIds.length, failed: [] };
}

/**
 * Record that students have left the school.
 *
 * This is what the roster's "remove" action does, and it is deliberately not a
 * DELETE. Twelve tables reference student_profiles with NO ACTION, so deleting
 * a student who has ever sat an exam is rejected by the database — and even
 * where it would succeed, discarding a leaver's marks is the wrong outcome. An
 * exited student leaves the active roster and loses their login; their
 * submissions, badges and results stay attached to them.
 *
 * Reversible via reinstateStudents, because "left" is frequently entered by
 * mistake on the wrong row.
 */
export async function exitStudents(
  schoolId: string,
  studentIds: string[],
  reason: string | null,
  actorId: string,
): Promise<BulkOutcome> {
  await assertStudentsInSchool(studentIds, schoolId);

  const now = new Date().toISOString();

  // Exit and login-disable are one write: both live on user_profiles, and a
  // leaver who stayed signed in because the second update failed would be a
  // security hole rather than a cosmetic bug.
  const { error } = await supabaseAdmin
    .from('user_profiles')
    .update({ exited_at: now, exit_reason: reason, is_active: false, updated_at: now })
    .in('id', studentIds);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to archive students', error.message);

  // Close out this year's enrolment so the promotion run doesn't carry a
  // student who has left into the next class.
  await supabaseAdmin
    .from('student_enrollments')
    .update({ outcome: 'left' })
    .in('student_id', studentIds)
    .eq('outcome', 'enrolled');

  await writeAuditLog({
    schoolId,
    actorId,
    action: 'student.exited',
    entity: 'student',
    metadata: { count: studentIds.length, studentIds, reason },
  });

  await revokeSessionsForUsers(studentIds, 'student_exited', { actorId, schoolId });

  return { succeeded: studentIds.length, failed: [] };
}

/** Undo an exit — the student never left, or has come back. */
export async function reinstateStudents(
  schoolId: string,
  studentIds: string[],
  actorId: string,
): Promise<BulkOutcome> {
  await assertStudentsInSchool(studentIds, schoolId);

  const now = new Date().toISOString();

  const { error } = await supabaseAdmin
    .from('user_profiles')
    .update({ exited_at: null, exit_reason: null, is_active: true, updated_at: now })
    .in('id', studentIds);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to reinstate students', error.message);

  await supabaseAdmin
    .from('student_enrollments')
    .update({ outcome: 'enrolled' })
    .in('student_id', studentIds)
    .eq('outcome', 'left');

  await writeAuditLog({
    schoolId,
    actorId,
    action: 'student.reinstated',
    entity: 'student',
    metadata: { count: studentIds.length, studentIds },
  });

  return { succeeded: studentIds.length, failed: [] };
}


/**
 * One spreadsheet of logins for a set of students, for the school office to
 * print and hand out.
 *
 * This RESETS every selected student's credential — it is not a lookup, and
 * there is no way to make it one: passwords and PINs exist only as bcrypt
 * hashes, so the plaintext is knowable for exactly the instant it is
 * generated. Anyone still signed in is logged out by the reset, which is why
 * the caller has to say so plainly before running it.
 *
 * The sheet lists a whole class together, by product decision, and students
 * are not made to change the password afterwards. So treat it as a live key
 * to every account on it for as long as it exists: it should be handed out,
 * used, and then deleted. user_profiles.using_issued_password records who is
 * still on their sheet password so a class teacher can see the exposure.
 */
export async function buildCredentialSheet(
  schoolId: string,
  studentIds: string[],
  actorId: string,
): Promise<{ buffer: Buffer; filename: string; outcome: BulkOutcome }> {
  const result = await bulkResetStudentCredentials(schoolId, studentIds, actorId);
  const { buffer, filename } = await formatCredentialSheet(schoolId, result.credentials);
  return { buffer, filename, outcome: { succeeded: result.succeeded, failed: result.failed } };
}

/**
 * Write already-issued credentials to a workbook. Pure formatting — no reset,
 * no database write of any kind.
 *
 * Exists because the two ways a school gets a login sheet need opposite
 * behaviour. Right after an import or a single add the plaintext is already in
 * hand, and resetting again would invalidate the very passwords the admin is
 * looking at on screen. Exporting a class months later has no plaintext to
 * work from, so it must reset. buildCredentialSheet above is that second case.
 */
export async function formatCredentialSheet(
  schoolId: string,
  credentials: StudentCredential[],
): Promise<{ buffer: Buffer; filename: string }> {
  const result = { credentials };

  const { data: school } = await supabaseAdmin
    .from('schools')
    .select('name, code')
    .eq('id', schoolId)
    .maybeSingle();

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'EduAI';
  workbook.created = new Date();
  const sheet = workbook.addWorksheet('Student logins');

  sheet.columns = [
    { header: 'Name', key: 'fullName', width: 28 },
    { header: 'Class', key: 'classNum', width: 8 },
    { header: 'Section', key: 'section', width: 9 },
    { header: 'Login ID', key: 'username', width: 38 },
    { header: 'Password / PIN', key: 'secret', width: 18 },
  ];

  sheet.getRow(1).font = { bold: true };
  sheet.getRow(1).alignment = { vertical: 'middle' };

  // Sorted so a printed sheet matches how a teacher reads a class list.
  const rows = [...result.credentials].sort(
    (a, b) =>
      a.classNum - b.classNum ||
      a.section.localeCompare(b.section) ||
      a.fullName.localeCompare(b.fullName),
  );

  for (const c of rows) {
    const row = sheet.addRow({
      fullName: c.fullName,
      classNum: c.classNum,
      section: c.section,
      username: c.username,
      secret: c.password ?? c.pin ?? '',
    });
    // Force text: a numeric PIN like "0417" loses its leading zero the moment
    // Excel decides the column is a number, and the child then cannot log in.
    row.getCell('secret').numFmt = '@';
    row.getCell('secret').font = { name: 'Consolas' };
    row.getCell('username').font = { name: 'Consolas', size: 10 };
  }

  sheet.addRow([]);
  const note = sheet.addRow([
    'These passwords were generated just now and replace any previous ones. They are not stored anywhere and cannot be looked up again. Anyone holding this sheet can sign in as any student on it — delete it once the class is set up.',
  ]);
  note.font = { italic: true, size: 9 };
  sheet.mergeCells(`A${note.number}:E${note.number}`);
  note.getCell(1).alignment = { wrapText: true };

  const stamp = new Date().toISOString().slice(0, 10);
  const codePart = (school?.code as string | undefined)?.replace(/[^A-Za-z0-9-]/g, '') ?? 'school';

  return {
    buffer: Buffer.from(await workbook.xlsx.writeBuffer()),
    filename: `logins-${codePart}-${stamp}.xlsx`,
  };
}
