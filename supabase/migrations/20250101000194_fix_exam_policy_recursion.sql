-- ═════════════════════════════════════════════════════════════
--  Break the RLS loop between `exams` and `exam_assignments`.
--
--  exams_student_assigned_read (…0182) looks up exam_assignments, and
--  exam_assignments_teacher_read_own_exam looks up exams, so evaluating
--  either one evaluates the other. Postgres refuses with 42P17 "infinite
--  recursion detected in policy". Nothing leaked — every direct read was
--  refused — but it also refused reads the policies mean to allow.
--
--  Ownership and assignment are now checked by SECURITY DEFINER helpers,
--  which read the other table without triggering its policies. Who may see
--  what is unchanged. Both answer only about the CALLER (auth.uid()), so
--  being callable reveals nothing about anyone else.
-- ═════════════════════════════════════════════════════════════

create or replace function owns_exam(p_exam_id uuid)
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (select 1 from exams where id = p_exam_id and created_by = auth.uid());
$$;

create or replace function is_assigned_exam(p_exam_id uuid)
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from exam_assignments where exam_id = p_exam_id and student_id = auth.uid()
  );
$$;

revoke all on function owns_exam(uuid) from public, anon;
revoke all on function is_assigned_exam(uuid) from public, anon;
grant execute on function owns_exam(uuid) to authenticated, service_role;
grant execute on function is_assigned_exam(uuid) to authenticated, service_role;

drop policy if exists exams_student_assigned_read on exams;
create policy exams_student_assigned_read on exams
  for select using (
    jwt_role() = 'student'
    and status <> 'draft'
    and is_assigned_exam(id)
  );

drop policy if exists exam_assignments_teacher_read_own_exam on exam_assignments;
create policy exam_assignments_teacher_read_own_exam on exam_assignments
  for select using (owns_exam(exam_id));
