import { supabaseAdmin } from './supabase.js';
import { ApiError } from './errors.js';

// ─────────────────────────────────────────────────────────────
//  SCHOOL LOGIN IDS
//
//  One format per school: <PREFIX>-S0001 for students, <PREFIX>-T001 for
//  teachers, where PREFIX is the school code without separators (DEMO-2024 ->
//  DEMO2024). Issued in sequence by the database (migration 191,
//  next_login_id), never reused, and independent of class, so promotion and
//  section moves never change a child's ID.
//
//  Supabase Auth still needs an email per account. For accounts created from
//  now on it is derived from the login ID (internalAuthEmail) and nobody ever
//  sees it. Accounts that existed before keep their original auth email, and
//  it still works at sign-in alongside the new ID.
// ─────────────────────────────────────────────────────────────

export type LoginIdRole = 'student' | 'teacher';

/** Issue the next login ID for a school, e.g. DEMO2024-S0007. Atomic in the
 *  database, so two admins adding students at once never get the same number. */
export async function issueLoginId(schoolId: string, role: LoginIdRole): Promise<string> {
  const { data, error } = await supabaseAdmin.rpc('next_login_id', { p_school_id: schoolId, p_role: role });
  if (error || typeof data !== 'string' || !data) {
    throw new ApiError('INTERNAL_ERROR', 'Could not issue a login ID', error?.message);
  }
  return data;
}

/** The Supabase Auth identity behind a login ID. Internal only: people sign in
 *  with the login ID, which the login route resolves back to this. */
export function internalAuthEmail(loginId: string): string {
  return `${loginId.toLowerCase()}@login.eduai.local`;
}

/** What someone typed, in the stored form. Login IDs are always upper-case in
 *  the database (enforced by a check constraint), so "demo2024-s0007" works. */
export function normaliseLoginId(value: string): string {
  return value.trim().toUpperCase();
}

/**
 * The ID to show for an account on a sheet, slip or reset result: the school
 * login ID when it has one, otherwise its auth email. School admins and lab
 * in-charges have no login ID and correctly fall through to their email.
 */
export async function publicLoginId(userId: string, fallbackEmail: string): Promise<string> {
  const { data } = await supabaseAdmin.from('user_profiles').select('login_id').eq('id', userId).maybeSingle();
  return (data?.login_id as string | null | undefined) ?? fallbackEmail;
}
