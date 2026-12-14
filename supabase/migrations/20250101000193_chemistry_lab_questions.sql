-- Custom questions for the Class 9-10 Chemistry lab, written by teachers.
--
-- The lab's Question Builder (TeacherQuestionBuilder.jsx) used to save to the
-- browser's localStorage, so a teacher's questions never left their own
-- machine and no student could see them. Rows here are written by teachers
-- through the platform API and read by students of the same school whose
-- class is in class_nums.
--
-- `question` is the builder's own question object (prompt, hint, reactants,
-- balanced equation, mechanism steps), stored as-is so the lab code reads it
-- exactly as it did from localStorage. `client_id` is the id the builder
-- assigned (custom-...), unique per teacher, which is what its save/delete
-- calls address rows by.
create table chemistry_lab_questions (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id) on delete cascade,
  -- Set null if the account is ever deleted: the school keeps the questions.
  created_by  uuid references user_profiles(id) on delete set null,
  client_id   text not null,
  class_nums  int[] not null default '{9,10}',
  question    jsonb not null,
  position    int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  -- The labs are a Class 9-10 feature; a question must reach at least one.
  constraint chemistry_lab_questions_class_nums
    check (cardinality(class_nums) > 0 and class_nums <@ array[9, 10]),
  constraint chemistry_lab_questions_owner_client unique (created_by, client_id)
);

create index chemistry_lab_questions_school_idx on chemistry_lab_questions (school_id);

-- No policies: only the service role (the API) reads or writes. The API
-- scopes every query to the caller's school, and writes to the caller's own
-- rows.
alter table chemistry_lab_questions enable row level security;
