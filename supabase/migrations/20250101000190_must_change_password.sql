-- Track which accounts are still using a password an adult handed them.
--
-- Class 5-10 credentials reach students on one spreadsheet the school office
-- generates (studentBulk.service.ts buildCredentialSheet) or verbally from
-- their class teacher after a reset. In both cases someone other than the
-- student has seen the password, and on a whole-class sheet that includes
-- their classmates.
--
-- This is deliberately NOT an enforcement flag: students are not made to
-- change anything, by product decision. It exists so a class teacher can see
-- at a glance who is still on the issued password -- the accounts where a
-- glimpsed sheet is still a working key -- and have a word with them.
--
-- Set true whenever a Class 5-10 credential is issued or reset; cleared the
-- moment that user sets their own password. Classes 1-4 never set it: their
-- PIN is typed in a supervised classroom and never leaves it.
alter table user_profiles
  add column if not exists using_issued_password boolean not null default false;

comment on column user_profiles.using_issued_password is
  'True while this account still uses a password issued by an admin or class teacher (never enforced, informational only). Cleared when the user sets their own.';

-- Existing Class 5-10 students who have never signed in are, by definition,
-- still on the password they were issued.
update user_profiles up
set using_issued_password = true
from student_profiles sp
where sp.user_id = up.id
  and up.role = 'student'
  and up.has_logged_in_ever = false
  and sp.class_num >= 5;
