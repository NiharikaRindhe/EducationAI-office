-- Put a student's school login ID on the directory view.
--
-- Migration 191 gave every student a public login ID (DEMO2024-S0001) and it
-- is what they type at sign-in, but the only places it ever appeared were the
-- moment of creation, the printed credential sheet and a password reset. A
-- School Admin looking at their roster a month later had no way to read one
-- back: the fastest route to "what is this child's ID?" was resetting their
-- password, which invalidates the credential the family already has.
--
-- The column is only surfaced here; login_id itself is unchanged and still
-- issued by next_login_id (191). Appended last so the replace is additive for
-- anything selecting the existing columns.
create or replace view public.student_directory as
  select
    up.id,
    up.school_id,
    sc.name as school_name,
    sc.code as school_code,
    up.full_name,
    up.is_active,
    up.has_logged_in_ever,
    up.last_seen_at,
    sp.class_num,
    sp.section,
    sp.batch_id,
    sp.roll_number,
    sp.avatar,
    sp.xp,
    sp.level,
    sp.streak,
    sp.longest_streak,
    sp.class_num * 1000 + ascii(upper("left"(sp.section, 1))) as class_sort,
    up.exited_at,
    up.exit_reason,
    (up.exited_at is not null) as has_left,
    exists (
      select 1 from student_enrollments se
      where se.student_id = up.id and se.outcome = 'graduated'
    ) as graduated,
    -- Null only for a student created before 191's backfill could reach them
    -- (none today); the UI falls back to a dash rather than printing "null".
    up.login_id
  from user_profiles up
    join student_profiles sp on sp.user_id = up.id
    join schools sc on sc.id = up.school_id
  where up.role = 'student';
