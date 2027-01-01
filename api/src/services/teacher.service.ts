import { supabaseAdmin } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { currentAcademicYearForSchool } from '../lib/schoolAcademicYear.js';
import { resetStudentCredential, type StudentCredential } from './schoolAdmin.service.js';

// ─────────────────────────────────────────────────────────────
//  TEACHING SCOPE
//  Source of truth: teaching_assignments (teacher x section x subject)
//  plus class_sections.class_teacher_id (the class-teacher role, who
//  sees their whole section even with no subject assignment). Teachers
//  the admin hasn't mapped yet fall back to the legacy
//  teacher_profiles.classes_taught[] so existing schools keep working.
// ─────────────────────────────────────────────────────────────
export interface TeachingSection {
  classSectionId: string;
  classNum: number;
  section: string;
  subjects: string[];
  isClassTeacher: boolean;
}

export interface TeachingScope {
  sections: TeachingSection[];
  classNums: number[];
  /** true when built from legacy classes_taught[] (no assignments yet) */
  legacyFallback: boolean;
}

export async function getTeachingScope(teacherId: string, schoolId: string): Promise<TeachingScope> {
  const year = await currentAcademicYearForSchool(schoolId);

  const { data: assignments, error: aError } = await supabaseAdmin
    .from('teaching_assignments')
    .select('subject, class_sections!inner(id, class_num, section_label, academic_year, is_active)')
    .eq('teacher_id', teacherId)
    .eq('class_sections.academic_year', year)
    .eq('class_sections.is_active', true);
  if (aError) throw new ApiError('INTERNAL_ERROR', 'Failed to load teaching assignments', aError.message);

  const { data: ownSections, error: sError } = await supabaseAdmin
    .from('class_sections')
    .select('id, class_num, section_label')
    .eq('class_teacher_id', teacherId)
    .eq('academic_year', year)
    .eq('is_active', true);
  if (sError) throw new ApiError('INTERNAL_ERROR', 'Failed to load class-teacher sections', sError.message);

  const byId = new Map<string, TeachingSection>();

  for (const row of assignments ?? []) {
    const cs = Array.isArray(row.class_sections) ? row.class_sections[0] : row.class_sections;
    if (!cs) continue;
    const existing = byId.get(cs.id);
    if (existing) {
      if (!existing.subjects.includes(row.subject)) existing.subjects.push(row.subject);
    } else {
      byId.set(cs.id, {
        classSectionId: cs.id,
        classNum: cs.class_num,
        section: cs.section_label,
        subjects: [row.subject],
        isClassTeacher: false,
      });
    }
  }

  for (const cs of ownSections ?? []) {
    const existing = byId.get(cs.id);
    if (existing) {
      existing.isClassTeacher = true;
    } else {
      byId.set(cs.id, {
        classSectionId: cs.id,
        classNum: cs.class_num,
        section: cs.section_label,
        subjects: [],
        isClassTeacher: true,
      });
    }
  }

  if (byId.size > 0) {
    const sections = [...byId.values()].sort((a, b) => a.classNum - b.classNum || a.section.localeCompare(b.section));
    const classNums = [...new Set(sections.map((s) => s.classNum))].sort((a, b) => a - b);
    return { sections, classNums, legacyFallback: false };
  }

  // Legacy fallback: expand classes_taught[] to whatever sections exist for
  // those classes (subjects unknown — the UI offers the class whitelist).
  const { data: profile } = await supabaseAdmin
    .from('teacher_profiles')
    .select('classes_taught')
    .eq('user_id', teacherId)
    .single();
  const classesTaught = ((profile?.classes_taught as number[]) ?? []).filter((n) => Number.isInteger(n));
  if (classesTaught.length === 0) return { sections: [], classNums: [], legacyFallback: true };

  const { data: fallbackSections } = await supabaseAdmin
    .from('class_sections')
    .select('id, class_num, section_label')
    .eq('school_id', schoolId)
    .eq('academic_year', year)
    .eq('is_active', true)
    .in('class_num', classesTaught);

  return {
    sections: (fallbackSections ?? [])
      .map((cs) => ({
        classSectionId: cs.id,
        classNum: cs.class_num,
        section: cs.section_label,
        subjects: [],
        isClassTeacher: false,
      }))
      .sort((a, b) => a.classNum - b.classNum || a.section.localeCompare(b.section)),
    classNums: classesTaught,
    legacyFallback: true,
  };
}

/** Same rule as exams and tasks: a teacher acts on the classes they teach. */
export async function assertTeachesSection(teacherId: string, schoolId: string, classNum: number, section?: string) {
  const scope = await getTeachingScope(teacherId, schoolId);
  const label = section?.trim().toUpperCase();
  const teaches = scope.sections.some((s) => s.classNum === classNum && (!label || s.section.toUpperCase() === label));
  if (!teaches) {
    throw new ApiError('FORBIDDEN', `You do not teach Class ${classNum}${label ? `-${label}` : ''}. Ask the school admin to add it to your classes.`);
  }
}

/** PostgREST or-filter matching students to the teacher's exact
 *  (class, section) pairs — a teacher of 7A must not see 7B. */
function sectionPairsOrFilter(sections: TeachingSection[]): string {
  return sections
    .map((s) => `and(class_num.eq.${s.classNum},section.eq.${s.section.replace(/[^A-Za-z0-9]/g, '')})`)
    .join(',');
}

// NOT async on purpose: PostgREST builders are thenables, so returning one
// from an async function would execute the query instead of returning it.
// The select string is dynamic, so rows come back untyped.
function scopedStudentQuery(scope: TeachingScope, schoolId: string, select: string) {
  let query = supabaseAdmin
    .from('user_profiles')
    .select(select)
    .eq('school_id', schoolId)
    .eq('role', 'student')
    // Children who left, and last year's Class 10, keep their old class on file.
    .eq('is_active', true);

  if (!scope.legacyFallback) {
    query = query.or(sectionPairsOrFilter(scope.sections), { referencedTable: 'student_profiles' });
  } else {
    query = query.in('student_profiles.class_num', scope.classNums);
  }
  return query;
}

// Service-role queries bypass RLS entirely, so the "only sections this
// teacher teaches" scoping that RLS enforces for direct client queries has
// to be re-applied explicitly here — the Node API is not exempt from that rule.
export async function listStudentsForTeacher(
  teacherId: string,
  schoolId: string,
  filters: { classNum?: number; section?: string; search?: string } = {},
) {
  const scope = await getTeachingScope(teacherId, schoolId);
  if (scope.sections.length === 0 && scope.classNums.length === 0) return [];

  let query = scopedStudentQuery(
    scope,
    schoolId,
    'id, full_name, is_active, student_profiles!inner(class_num, section, roll_number, avatar, xp, streak, batch_id)',
  );

  if (filters.classNum !== undefined) query = query.eq('student_profiles.class_num', filters.classNum);
  if (filters.section) query = query.eq('student_profiles.section', filters.section);
  if (filters.search) query = query.ilike('full_name', `%${filters.search}%`);

  const { data, error } = await query;
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to list students', error.message);
  return data;
}

export async function getStudentDrillDown(teacherId: string, schoolId: string, studentId: string) {
  // subject_progress and student_badges both carry student_id -> student_
  // profiles(user_id), not user_profiles(id) — so PostgREST can only embed
  // them nested under student_profiles, never as siblings of it. The
  // previous flat select asked for a user_profiles<->subject_progress
  // relationship that doesn't exist and PGRST200'd on every call, which the
  // blanket `error || !data` check below then reported as a plain
  // "Student not found" no matter which student was opened.
  const { data, error } = await supabaseAdmin
    .from('user_profiles')
    .select(
      `id, full_name, school_id,
       student_profiles(class_num, section, roll_number, avatar, xp, level, streak, longest_streak,
         subject_progress(subject, class_num, chapters_done, total_chapters),
         student_badges(badge_id, earned_at, badges(name, icon))
       )`,
    )
    .eq('id', studentId)
    .eq('school_id', schoolId) // reject cross-school lookups outright — section labels (e.g. "7A") repeat across schools
    .single();

  if (error || !data) throw new ApiError('NOT_FOUND', 'Student not found');

  const sp = Array.isArray(data.student_profiles) ? data.student_profiles[0] : data.student_profiles;
  const scope = await getTeachingScope(teacherId, schoolId); // the teacher's own school, never derived from the student row

  const inScope =
    sp &&
    (scope.legacyFallback
      ? scope.classNums.includes(sp.class_num)
      : scope.sections.some((s) => s.classNum === sp.class_num && s.section === sp.section));
  if (!inScope) {
    throw new ApiError('FORBIDDEN', 'This student is not in one of your classes');
  }

  // Reshaped back to the flat shape the frontend (Students.tsx) already
  // expects — only the query nesting changed, not the response contract.
  return {
    id: data.id,
    full_name: data.full_name,
    school_id: data.school_id,
    student_profiles: sp
      ? {
          class_num: sp.class_num, section: sp.section, roll_number: sp.roll_number,
          avatar: sp.avatar, xp: sp.xp, level: sp.level, streak: sp.streak, longest_streak: sp.longest_streak,
        }
      : null,
    subject_progress: sp?.subject_progress ?? [],
    student_badges: sp?.student_badges ?? [],
  };
}

// At-risk = no activity logged in the last 3 days (streak reset to 0) OR
// average of their last 3 exam submissions is below 50%. Exam-based
// detection naturally yields nothing until exams exist in the system —
// that's expected, not a bug, for a freshly onboarded school.
export async function getAtRiskStudents(teacherId: string, schoolId: string) {
  const scope = await getTeachingScope(teacherId, schoolId);
  if (scope.sections.length === 0 && scope.classNums.length === 0) return [];

  const query = scopedStudentQuery(
    scope,
    schoolId,
    'id, full_name, student_profiles!inner(class_num, section, streak, xp)',
  );

  const { data, error } = await query;
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load students for at-risk check', error.message);
  const students = (data ?? []) as unknown as {
    id: string;
    full_name: string;
    student_profiles: { class_num: number; section: string; streak: number; xp: number } | { class_num: number; section: string; streak: number; xp: number }[];
  }[];

  const flagged = [];
  for (const student of students) {
    const sp = Array.isArray(student.student_profiles) ? student.student_profiles[0] : student.student_profiles;
    if (!sp) continue;

    const risks: { type: string; label: string }[] = [];
    if (sp.streak === 0) risks.push({ type: 'streak_broken', label: 'No recent activity' });

    const { data: recentSubmissions } = await supabaseAdmin
      .from('exam_submissions')
      .select('total_score, max_score')
      .eq('student_id', student.id)
      // An unmarked paper has a total of 0 so far. It is not a score of 0%.
      .eq('is_reviewed', true)
      .order('submitted_at', { ascending: false })
      .limit(3);

    if (recentSubmissions && recentSubmissions.length > 0) {
      const scores = recentSubmissions
        .filter((s) => s.max_score && s.max_score > 0)
        .map((s) => (Number(s.total_score) / Number(s.max_score)) * 100);
      const avg = scores.reduce((a, b) => a + b, 0) / (scores.length || 1);
      if (scores.length > 0 && avg < 50) {
        risks.push({ type: 'low_score', label: scores.length === 1 ? `Scored ${avg.toFixed(0)}% in the last exam` : `Average ${avg.toFixed(0)}% in the last ${scores.length} exams` });
      }
    }

    if (risks.length > 0) flagged.push({ id: student.id, fullName: student.full_name, classInfo: sp, risks });
  }

  return flagged;
}

export async function getDashboardStats(teacherId: string, schoolId: string) {
  const scope = await getTeachingScope(teacherId, schoolId);

  let studentCount = 0;
  if (scope.sections.length > 0 || scope.classNums.length > 0) {
    const { data } = await scopedStudentQuery(scope, schoolId, 'id, student_profiles!inner(class_num)');
    studentCount = (data as unknown[] | null)?.length ?? 0;
  }

  const { count: tasksAssigned } = await supabaseAdmin
    .from('tasks')
    .select('id', { count: 'exact', head: true })
    .eq('created_by', teacherId);

  const { count: examsCreated } = await supabaseAdmin
    .from('exams')
    .select('id', { count: 'exact', head: true })
    .eq('created_by', teacherId);

  return {
    classesTaught: scope.classNums,
    sectionCount: scope.sections.length,
    totalStudents: studentCount,
    tasksAssigned: tasksAssigned ?? 0,
    examsCreated: examsCreated ?? 0,
  };
}

/** Powers every section picker in the teacher UI (tasks, exams, live
 *  sessions). Includes the class_subjects whitelist for the relevant
 *  classes so the UI never offers an invalid subject. */
export async function getMySections(teacherId: string, schoolId: string) {
  const scope = await getTeachingScope(teacherId, schoolId);

  const subjectsByClass: Record<number, string[]> = {};
  if (scope.classNums.length > 0) {
    const { data: subjects } = await supabaseAdmin
      .from('class_subjects')
      .select('class_num, subject')
      .in('class_num', scope.classNums)
      .order('subject');
    for (const row of subjects ?? []) {
      (subjectsByClass[row.class_num] ??= []).push(row.subject);
    }
  }

  return { sections: scope.sections, legacyFallback: scope.legacyFallback, subjectsByClass };
}


// ─────────────────────────────────────────────────────────────
//  CLASS-TEACHER CREDENTIAL RESET
//
//  A forgotten password is a classroom event, not an administrative one: the
//  child is standing in front of their class teacher, and sending them to the
//  school office is the friction this removes. Deliberately narrower than the
//  school admin's equivalent:
//
//    - only the section's DESIGNATED class teacher (class_sections
//      .class_teacher_id), not everyone who teaches there. A maths teacher
//      across five sections should not hold credentials for all of them.
//    - one student per call. Bulk reset stays with the school admin: mis-firing
//      it locks out a whole section and leaves 40 new passwords to hand out.
//    - no read path. Passwords and PINs are stored only as bcrypt hashes, so
//      "show me their password" is impossible by construction, and would be
//      wrong anyway — a teacher who can read a pupil's password can sign in as
//      them, and nothing afterwards could tell the two apart.
// ─────────────────────────────────────────────────────────────

/** The student's section, proven to be one this teacher is class teacher OF. */
async function assertClassTeacherOfStudent(
  teacherId: string,
  schoolId: string,
  studentId: string,
): Promise<{ classNum: number; section: string; fullName: string }> {
  const { data: student, error } = await supabaseAdmin
    .from('user_profiles')
    .select('id, full_name, student_profiles!inner(class_num, section)')
    .eq('id', studentId)
    .eq('school_id', schoolId) // never trust a section label alone: "7A" repeats across schools
    .eq('role', 'student')
    .maybeSingle();
  if (error || !student) throw new ApiError('NOT_FOUND', 'Student not found in your school');

  const sp = Array.isArray(student.student_profiles) ? student.student_profiles[0] : student.student_profiles;
  if (!sp) throw new ApiError('NOT_FOUND', 'Student profile missing');

  const year = await currentAcademicYearForSchool(schoolId);
  const { data: section } = await supabaseAdmin
    .from('class_sections')
    .select('id')
    .eq('school_id', schoolId)
    .eq('class_num', sp.class_num)
    .eq('section_label', sp.section)
    .eq('academic_year', year)
    .eq('class_teacher_id', teacherId)
    .limit(1);

  if (!section || section.length === 0) {
    throw new ApiError(
      'FORBIDDEN',
      `You are not the class teacher for Class ${sp.class_num}-${sp.section}. Ask the school admin to reset this login.`,
    );
  }

  return { classNum: sp.class_num, section: sp.section, fullName: student.full_name as string };
}

/**
 * Issue a new password (Classes 5-10) or PIN (Classes 1-4) for one student.
 *
 * Delegates to the school admin's resetStudentCredential so the reset, the
 * session revocation and the audit entry are literally the same code — with
 * the teacher as actorId, so the log answers "who reset this child's login".
 * The new secret is returned once and never stored in readable form.
 */
export async function resetStudentCredentialAsClassTeacher(
  teacherId: string,
  schoolId: string,
  studentId: string,
): Promise<StudentCredential> {
  await assertClassTeacherOfStudent(teacherId, schoolId, studentId);
  return resetStudentCredential(schoolId, studentId, teacherId);
}

/**
 * Login and reset history for one of the class teacher's students.
 *
 * Answers the three questions a teacher actually asks: has this child ever
 * signed in, when were they last here, and how often has their login been
 * reset (a child needing it weekly is a different problem from a one-off).
 * Counts only — never the credentials themselves.
 */
export async function getStudentAccessLog(teacherId: string, schoolId: string, studentId: string) {
  const who = await assertClassTeacherOfStudent(teacherId, schoolId, studentId);

  const { data: profile } = await supabaseAdmin
    .from('user_profiles')
    .select('is_active, has_logged_in_ever, first_login_at, last_seen_at, using_issued_password')
    .eq('id', studentId)
    .maybeSingle();

  const { count: loginCount } = await supabaseAdmin
    .from('login_events')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', studentId);

  const { data: recentLogins } = await supabaseAdmin
    .from('login_events')
    .select('created_at, method')
    .eq('user_id', studentId)
    .order('created_at', { ascending: false })
    .limit(5);

  // Reset history is read from the audit log rather than a counter column, so
  // it cannot drift from what actually happened.
  const { data: resets } = await supabaseAdmin
    .from('audit_logs')
    .select('created_at, actor_id, metadata')
    .eq('entity', 'student')
    .eq('entity_id', studentId)
    .eq('action', 'credential.reset')
    .order('created_at', { ascending: false });

  const actorIds = [...new Set((resets ?? []).map((r) => r.actor_id as string).filter(Boolean))];
  const names = new Map<string, string>();
  if (actorIds.length > 0) {
    const { data: actors } = await supabaseAdmin
      .from('user_profiles')
      .select('id, full_name')
      .in('id', actorIds);
    for (const a of actors ?? []) names.set(a.id as string, a.full_name as string);
  }

  return {
    student: { id: studentId, fullName: who.fullName, classNum: who.classNum, section: who.section },
    isActive: profile?.is_active ?? false,
    hasLoggedInEver: profile?.has_logged_in_ever ?? false,
    /* Still signing in with the password from the class sheet. Nothing forces
       a change, so this is how a class teacher spots the accounts a glimpsed
       sheet still opens. */
    usingIssuedPassword: profile?.using_issued_password ?? false,
    firstLoginAt: profile?.first_login_at ?? null,
    lastSeenAt: profile?.last_seen_at ?? null,
    loginCount: loginCount ?? 0,
    recentLogins: (recentLogins ?? []).map((l) => ({ at: l.created_at, method: l.method })),
    resetCount: (resets ?? []).length,
    resets: (resets ?? []).slice(0, 10).map((r) => ({
      at: r.created_at,
      by: names.get(r.actor_id as string) ?? 'Unknown',
      method: (r.metadata as { method?: string } | null)?.method ?? null,
    })),
  };
}
