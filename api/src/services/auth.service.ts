import bcrypt from 'bcryptjs';
import { supabaseAdmin, supabaseAnon } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { generatePassword } from '../lib/credentials.js';
import { logger } from '../lib/logger.js';
import { revokeUserSessions, revokeOtherUserSessions } from '../lib/sessions.js';
import { writeAuditLog } from './auditLog.service.js';
import { currentAcademicYearForSchool } from '../lib/schoolAcademicYear.js';
import type { LoginInput, PinLoginInput, PinRosterQuery, PinSectionsQuery } from '../schemas/auth.schema.js';
import type { AuthUser, Role } from '../types/index.js';
import { joinSession } from './liveSession.service.js';
import { internalAuthEmail, normaliseLoginId } from '../lib/loginIds.js';

/** Fire-and-forget — powers the School/Super Admin "active logins" panels.
 *  Never allowed to fail a login just because the log write hiccuped. */
function recordLoginEvent(userId: string, schoolId: string | null, role: Role, method: 'password' | 'pin'): void {
  const now = new Date().toISOString();
  void supabaseAdmin
    .from('login_events')
    .insert({ user_id: userId, school_id: schoolId, role, method })
    .then(({ error }) => {
      if (error) logger.warn({ error }, 'Failed to record login event');
    });
  void supabaseAdmin
    .from('user_profiles')
    .update({ last_seen_at: now })
    .eq('id', userId)
    .then(({ error }) => {
      if (error) logger.warn({ error }, 'Failed to update last_seen_at on login');
    });
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | undefined;
  userId: string;
  role: Role;
  schoolId: string | null;
  fullName: string;
  redirectPath: string;
  /** True while the account still uses a password issued by an admin or class
   *  teacher, rather than one the user chose. Reported so the UI *may* offer a
   *  gentle "set your own password" nudge; nothing blocks on it. PIN login
   *  (Classes 1-4) never sets it. */
  usingIssuedPassword?: boolean;
}

/** Where each role lands after a successful login. Students route by batch, derived from class_num. */
function redirectPathFor(role: Role, batchId: number | null): string {
  switch (role) {
    case 'student':
      if (!batchId) throw new ApiError('INTERNAL_ERROR', 'Student has no batch_id — profile is incomplete');
      return `/batch${batchId}/home`;
    case 'teacher':
      return '/teacher/dashboard';
    case 'school_admin':
      return '/school-admin/dashboard';
    case 'lab_incharge':
      return '/lab-incharge/dashboard';
    case 'super_admin':
      return '/super-admin/dashboard';
  }
}

/**
 * Did GoTrue actually reject the credential, as opposed to failing to answer?
 *
 * Deliberately allow-list rather than deny-list. An unrecognised failure is
 * treated as an outage, because the two mistakes are not equally costly: a
 * genuine wrong password reported as "temporarily unavailable" is a mild
 * annoyance the user resolves by retrying, whereas an outage reported as a
 * wrong password sends a whole school chasing credentials that were never
 * broken.
 *
 * GoTrue answers a bad credential with 400 `invalid_credentials`, and an
 * unverified address with 400 `email_not_confirmed`; a transport failure
 * surfaces with no status at all.
 */
function isCredentialRejection(error: { status?: number; code?: string; message?: string } | null): boolean {
  if (!error) return true; // no error but no session — treat as a rejection
  if (error.status === 400 || error.status === 401) {
    const code = (error.code ?? '').toLowerCase();
    const message = (error.message ?? '').toLowerCase();
    return (
      code.includes('invalid_credentials') ||
      code.includes('invalid_grant') ||
      code.includes('email_not_confirmed') ||
      message.includes('invalid login credentials') ||
      message.includes('email not confirmed')
    );
  }
  return false;
}

export async function login({ loginId, email: rawEmail, password }: LoginInput): Promise<LoginResult> {
  const email = await resolveAuthEmail(loginId ?? rawEmail ?? '');
  const { data: authData, error: authError } = await supabaseAnon.auth.signInWithPassword({ email, password });
  if (authError || !authData.session || !authData.user) {
    // Only a genuine credential rejection may be reported as one.
    //
    // This used to collapse EVERY failure into "Invalid email or password" —
    // including the auth service being unreachable. That is the worst possible
    // message for an outage: a school reads it as "I typed it wrong", and
    // spends the morning resetting passwords that were never wrong, while the
    // real fault goes unreported. Observed exactly that during a local
    // Postgres outage.
    if (isCredentialRejection(authError)) {
      throw new ApiError('UNAUTHORIZED', 'Invalid login ID or password');
    }
    throw new ApiError(
      'SERVICE_UNAVAILABLE',
      'Sign-in is temporarily unavailable. This is not a problem with your password — please try again shortly.',
      authError?.message,
    );
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('user_profiles')
    .select('role, school_id, full_name, is_active, has_logged_in_ever, using_issued_password, student_profiles(batch_id), schools(is_active)')
    .eq('id', authData.user.id)
    .single();

  if (profileError || !profile) throw new ApiError('UNAUTHORIZED', 'No profile for this account');
  if (!profile.is_active) throw new ApiError('FORBIDDEN', 'This account has been deactivated');

  // Suspending a school (non-payment, policy violation, off-boarding) is
  // meant to lock out everyone at that school, not just be a label in the
  // Super Admin's schools table. super_admin has no school_id and is exempt.
  const loginSchool = Array.isArray(profile.schools) ? profile.schools[0] : profile.schools;
  if (profile.school_id && loginSchool && !loginSchool.is_active) {
    throw new ApiError('FORBIDDEN', "This school's access has been suspended by EduAI. Contact your administrator.");
  }

  if (!profile.has_logged_in_ever) {
    await supabaseAdmin
      .from('user_profiles')
      .update({ has_logged_in_ever: true, first_login_at: new Date().toISOString() })
      .eq('id', authData.user.id);
  }

  const batchId = Array.isArray(profile.student_profiles)
    ? (profile.student_profiles[0]?.batch_id ?? null)
    : ((profile.student_profiles as { batch_id: number } | null)?.batch_id ?? null);

  recordLoginEvent(authData.user.id, profile.school_id as string | null, profile.role as Role, 'password');

  // One account, one live session — a classmate who learned the password
  // cannot keep using the first machine after the real owner signs in
  // (sheet items #1 / #34). The session we just minted is the newest, so
  // revoke_other_user_sessions keeps it and drops the rest.
  await revokeOtherUserSessions(authData.user.id, 'login_single_session', {
    actorId: authData.user.id,
    schoolId: profile.school_id as string | null,
  });

  return {
    accessToken: authData.session.access_token,
    refreshToken: authData.session.refresh_token,
    expiresAt: authData.session.expires_at,
    userId: authData.user.id,
    role: profile.role as Role,
    schoolId: profile.school_id as string | null,
    fullName: profile.full_name as string,
    redirectPath: redirectPathFor(profile.role as Role, batchId),
    /* Purely informational — students are never forced to change. The client
       may show a dismissible "set your own password" prompt; it must not gate
       navigation on this. */
    usingIssuedPassword: profile.using_issued_password === true,
  };
}

/**
 * Swap a refresh token for a new access token, so a lesson longer than the
 * access token's one-hour life is not cut off. This never extends the absolute
 * session limit: requireAuth measures that from when the session started.
 */
export async function refreshSession(refreshToken: string) {
  const { data, error } = await supabaseAnon.auth.refreshSession({ refresh_token: refreshToken });
  if (error || !data.session) {
    // A refused token is 4xx. Anything else is an outage, and must not be
    // reported as a dead session or the browser would sign everyone out.
    if (error && !(error.status && error.status >= 400 && error.status < 500 && error.status !== 429)) {
      throw new ApiError('SERVICE_UNAVAILABLE', 'Sign-in is temporarily unavailable — please try again shortly.', error.message);
    }
    throw new ApiError('UNAUTHORIZED', 'Session expired — please sign in again');
  }
  return { accessToken: data.session.access_token, refreshToken: data.session.refresh_token };
}

/** End this one session on the server. Clearing the browser's copy alone left
 *  the token usable by anyone who had copied it off a shared computer. */
export async function logout(accessToken: string): Promise<void> {
  const { error } = await supabaseAdmin.auth.admin.signOut(accessToken, 'local');
  if (error) logger.warn({ err: error.message }, 'Failed to end session on logout');
}

// ─────────────────────────────────────────────────────────────
//  BATCH 1 — name-pick + PIN login. Only surfaces students (and only
//  succeeds) while a live session is running for their class/section:
//  outside class time there is nothing to log into.
// ─────────────────────────────────────────────────────────────
async function requireActiveSessionFor(schoolId: string, classNum: number, section: string): Promise<string> {
  // .limit(1) rather than .maybeSingle() — see liveSession.service.ts
  // getActiveSessionForStudent for why: this gate must degrade to "found a
  // live session" rather than hard-error the moment more than one row ever
  // matches, which is exactly the failure this reproduced (a stale session
  // from a different, unrelated teacher made every genuinely-live class in
  // that section read as "nothing is live").
  const { data } = await supabaseAdmin
    .from('live_sessions')
    .select('id')
    .eq('school_id', schoolId)
    .eq('class_num', classNum)
    .eq('section', section)
    .eq('is_active', true)
    .order('started_at', { ascending: false })
    .limit(1);

  if (!data || data.length === 0) {
    throw new ApiError('FORBIDDEN', 'No class is live right now — ask your teacher to start the session');
  }
  return data[0]!.id as string;
}

async function resolveSchoolId(schoolCode: string): Promise<string> {
  const { data, error } = await supabaseAdmin.from('schools').select('id, is_active').eq('code', schoolCode).single();
  if (error || !data) throw new ApiError('SCHOOL_INVALID', 'Unknown school code');
  // Same suspension enforcement as email/password login (auth.service.ts login()) —
  // a suspended school's lab kiosk must stop offering PIN login too.
  if (!data.is_active) throw new ApiError('FORBIDDEN', "This school's access has been suspended by EduAI.");
  return data.id as string;
}

/** The sections a Class 1-4 sign-in can choose from. Labels only. */
export async function getPinSections({ schoolCode, classNum }: PinSectionsQuery): Promise<string[]> {
  const schoolId = await resolveSchoolId(schoolCode);
  const { data, error } = await supabaseAdmin
    .from('class_sections')
    .select('section_label')
    .eq('school_id', schoolId)
    .eq('academic_year', await currentAcademicYearForSchool(schoolId))
    .eq('class_num', classNum)
    .eq('is_active', true)
    .order('section_label');
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load sections', error.message);
  return (data ?? []).map((row) => row.section_label as string);
}

export async function getPinRoster({ schoolCode, classNum, section }: PinRosterQuery) {
  const schoolId = await resolveSchoolId(schoolCode);
  await requireActiveSessionFor(schoolId, classNum, section);

  const { data, error } = await supabaseAdmin
    .from('user_profiles')
    .select('id, full_name, student_profiles!inner(class_num, section, avatar)')
    .eq('school_id', schoolId)
    .eq('role', 'student')
    // Someone deactivated cannot sign in, so do not offer their name.
    .eq('is_active', true)
    .eq('student_profiles.class_num', classNum)
    .eq('student_profiles.section', section)
    // The same order every time, so a child finds their name in the same place.
    .order('full_name');

  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load class roster', error.message);

  return (data ?? []).map((row) => {
    const sp = Array.isArray(row.student_profiles) ? row.student_profiles[0] : row.student_profiles;
    return { id: row.id, fullName: row.full_name, avatar: sp?.avatar ?? '🦁' };
  });
}

export async function pinLogin({ schoolCode, studentId, pin }: PinLoginInput): Promise<LoginResult> {
  const schoolId = await resolveSchoolId(schoolCode);

  const { data: profile, error } = await supabaseAdmin
    .from('user_profiles')
    .select('full_name, is_active, has_logged_in_ever, student_profiles!inner(class_num, section, pin_hash, batch_id)')
    .eq('id', studentId)
    .eq('school_id', schoolId)
    .eq('role', 'student')
    .single();

  if (error || !profile) throw new ApiError('UNAUTHORIZED', 'Student not found');
  if (!profile.is_active) throw new ApiError('FORBIDDEN', 'This account has been deactivated');

  const sp = Array.isArray(profile.student_profiles) ? profile.student_profiles[0] : profile.student_profiles;
  if (!sp?.pin_hash) throw new ApiError('UNAUTHORIZED', 'This student has no PIN set');

  const liveSessionId = await requireActiveSessionFor(schoolId, sp.class_num, sp.section);

  const pinMatches = await bcrypt.compare(pin, sp.pin_hash);
  if (!pinMatches) throw new ApiError('UNAUTHORIZED', 'Incorrect PIN');

  const { data: authUser, error: authUserError } = await supabaseAdmin.auth.admin.getUserById(studentId);
  if (authUserError || !authUser.user?.email) throw new ApiError('INTERNAL_ERROR', 'Could not load auth account');

  // This GoTrue instance signs sessions with asymmetric ES256 keys, not the
  // legacy shared HS256 secret — a hand-minted JWT doesn't verify against
  // GoTrue's own /user endpoint no matter how the claims are shaped. Getting
  // a *real* session is simpler anyway: rotate the student's password (never
  // shown to anyone — Batch 1 credentials only ever expose the PIN) and sign
  // in with it. That's a first-class GoTrue session: it runs through
  // custom_access_token_hook like any other login, and is refreshable.
  const freshPassword = generatePassword(20);
  const { error: resetError } = await supabaseAdmin.auth.admin.updateUserById(studentId, {
    password: freshPassword,
  });
  if (resetError) throw new ApiError('INTERNAL_ERROR', 'Failed to establish session', resetError.message);

  const { data: authData, error: signInError } = await supabaseAnon.auth.signInWithPassword({
    email: authUser.user.email,
    password: freshPassword,
  });
  if (signInError || !authData.session) {
    throw new ApiError('INTERNAL_ERROR', 'Failed to establish session', signInError?.message);
  }

  if (!profile.has_logged_in_ever) {
    await supabaseAdmin
      .from('user_profiles')
      .update({ has_logged_in_ever: true, first_login_at: new Date().toISOString() })
      .eq('id', studentId);
  }

  recordLoginEvent(studentId, schoolId, 'student', 'pin');

  // Classes 1-4 can only sign in while their class is live, and their home
  // screen has no join button, so signing in IS joining. Without this the
  // teacher's register showed nobody. Never allowed to fail the login.
  await joinSession(studentId, schoolId, liveSessionId).catch((err: unknown) => {
    logger.warn({ err: err instanceof Error ? err.message : String(err) }, 'Could not add student to the live class');
  });

  await revokeOtherUserSessions(studentId, 'pin_login_single_session', {
    actorId: studentId,
    schoolId,
  });

  return {
    accessToken: authData.session.access_token,
    refreshToken: authData.session.refresh_token,
    expiresAt: authData.session.expires_at,
    userId: studentId,
    role: 'student',
    schoolId,
    fullName: profile.full_name as string,
    redirectPath: redirectPathFor('student', sp.batch_id),
  };
}

/**
 * Self-service password change (item #38/#75, UI testing pass Aug 24 2026 —
 * the "Profile & Settings" the account dropdown now links to). Requires the
 * current password rather than trusting the session alone: an access token
 * left signed-in on a shared lab PC must not be enough on its own to lock
 * the real owner out.
 *
 * On success every other session is revoked, same as an admin-triggered
 * reset — the caller's own current tab included, so the frontend must send
 * the user back through login with the new password.
 */
export async function changeOwnPassword(
  user: AuthUser,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  if (!user.email) throw new ApiError('VALIDATION_ERROR', 'This account has no password-based login to change');

  const { error: verifyError } = await supabaseAnon.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });
  if (verifyError) {
    if (isCredentialRejection(verifyError)) {
      // Not a 401: the session is fine, and the browser signs out on a 401.
      throw new ApiError('VALIDATION_ERROR', 'Current password is incorrect');
    }
    throw new ApiError('SERVICE_UNAVAILABLE', 'Could not verify your current password — please try again shortly.', verifyError.message);
  }

  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, { password: newPassword });
  if (updateError) throw new ApiError('INTERNAL_ERROR', 'Failed to update password', updateError.message);

  /* The password is now one only this user knows, so the "still using an
     issued password" flag no longer applies. Cleared here rather than in the
     controller so every path that changes a password clears it. */
  await supabaseAdmin
    .from('user_profiles')
    .update({ using_issued_password: false })
    .eq('id', user.id);

  await revokeUserSessions(user.id, 'password_self_changed', { actorId: user.id, schoolId: user.schoolId });
  await writeAuditLog({
    schoolId: user.schoolId,
    actorId: user.id,
    action: 'credential.self_changed',
    entity: 'user_profile',
    entityId: user.id,
  });
}

/**
 * Turn what someone typed at sign-in into the Supabase Auth email.
 *
 * Anything containing "@" is an email and passes through untouched: school
 * admins, and anyone still using the email-style ID they were issued before
 * school login IDs existed. Anything else is looked up as a login ID.
 *
 * An unknown login ID resolves to an address that matches no account, so
 * sign-in fails with the same "invalid login ID or password" as a wrong
 * password. From outside the two cannot be told apart, which keeps this
 * endpoint from confirming which login IDs exist.
 */
async function resolveAuthEmail(identifier: string): Promise<string> {
  const value = identifier.trim();
  if (value.includes('@')) return value;

  const loginId = normaliseLoginId(value);
  const { data: profile } = await supabaseAdmin
    .from('user_profiles')
    .select('id')
    .eq('login_id', loginId)
    .maybeSingle();
  if (!profile) return internalAuthEmail(loginId);

  const { data: authUser } = await supabaseAdmin.auth.admin.getUserById(profile.id as string);
  return authUser?.user?.email ?? internalAuthEmail(loginId);
}
