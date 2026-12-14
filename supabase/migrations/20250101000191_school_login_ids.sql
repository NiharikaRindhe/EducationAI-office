-- One login ID format per school: <SCHOOLPREFIX>-S0001 for students,
-- <SCHOOLPREFIX>-T001 for teachers.
--
-- Until now a student or teacher's login ID was their Supabase Auth email,
-- generated as name.<random 6 hex>@<school slug>.eduai.local. Within a single
-- school that produced IDs like aarav.sharma.85cea4@demo.2024.eduai.local next
-- to student9@demo.eduai.local: a random component nobody can track, a slug
-- that renders the same school two different ways, and an email shape the
-- school asked to be rid of.
--
-- The auth email stays exactly as it is. It is now an internal identity only.
-- login_id is the public ID: printed on sheets and typed at sign-in. Existing
-- accounts keep signing in with their old email as well, so nothing handed out
-- before this migration stops working (auth.service.ts resolves either form).
--
-- School admins are deliberately excluded: they sign in with the real address
-- the super admin onboarded them with, and welcome/notice mail goes to it.
-- Lab in-charges are out of scope for now and keep their generated email IDs.


-- 1. A school's login prefix is its code with separators removed:
--    DEMO-2024 -> DEMO2024, SPS-DELHI-01 -> SPSDELHI01.
--    School codes are unique but their prefixes need not be ("SPS-01" and
--    "SPS01" both give SPS01), and two schools sharing a prefix would issue
--    colliding login IDs. The unique index makes that impossible at the source;
--    superAdmin.service.ts createSchool turns the violation into a readable
--    error. Verified before writing this that the existing codes normalise to
--    distinct prefixes.
alter table schools
  add column if not exists login_prefix text
  generated always as (upper(regexp_replace(code, '[^A-Za-z0-9]', '', 'g'))) stored;

create unique index if not exists schools_login_prefix_key on schools (login_prefix);


-- 2. The public login ID. Always stored upper-case, so a plain unique index is
--    enough to rule out case-variant duplicates and sign-in can match with =.
alter table user_profiles add column if not exists login_id text;

alter table user_profiles drop constraint if exists user_profiles_login_id_upper;
alter table user_profiles
  add constraint user_profiles_login_id_upper check (login_id is null or login_id = upper(login_id));

create unique index if not exists user_profiles_login_id_key on user_profiles (login_id);


-- 3. Running counters, one per school per role. Numbers are never reused, even
--    after a student leaves, so an ID always points at one person.
create table if not exists school_login_counters (
  school_id uuid not null references schools (id) on delete cascade,
  role      text not null check (role in ('student', 'teacher')),
  last_seq  integer not null default 0,
  primary key (school_id, role)
);

-- RLS on, no policies: only the service role (which bypasses RLS) may touch it.
alter table school_login_counters enable row level security;


-- 4. Issue the next ID atomically. The upsert-returning takes a row lock on the
--    counter, so two admins adding students at the same moment cannot be handed
--    the same number.
create or replace function next_login_id(p_school_id uuid, p_role text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prefix text;
  v_letter text;
  v_width  integer;
  v_seq    integer;
begin
  if p_role = 'student' then
    v_letter := 'S'; v_width := 4;
  elsif p_role = 'teacher' then
    v_letter := 'T'; v_width := 3;
  else
    raise exception 'next_login_id: unsupported role %', p_role;
  end if;

  select login_prefix into v_prefix from schools where id = p_school_id;
  if v_prefix is null or v_prefix = '' then
    raise exception 'next_login_id: school % has no usable login prefix', p_school_id;
  end if;

  insert into school_login_counters (school_id, role, last_seq)
  values (p_school_id, p_role, 1)
  on conflict (school_id, role)
  do update set last_seq = school_login_counters.last_seq + 1
  returning last_seq into v_seq;

  -- The width is a minimum, not a cap: S9999 is followed by S10000.
  return v_prefix || '-' || v_letter || lpad(v_seq::text, greatest(v_width, length(v_seq::text)), '0');
end
$$;

revoke all on function next_login_id(uuid, text) from public, anon, authenticated;
grant execute on function next_login_id(uuid, text) to service_role;


-- 5. Backfill every existing student and teacher (former ones too, so their
--    numbers stay reserved and a reinstated account already has an ID), in the
--    order they were created. Offset by any counter that already exists, so
--    re-running this cannot hand out a number twice. Then record the highest
--    number issued so new accounts continue the sequence.
with base as (
  select school_id, role, last_seq from school_login_counters
),
ranked as (
  select
    up.id,
    up.school_id,
    up.role,
    coalesce(b.last_seq, 0)
      + row_number() over (partition by up.school_id, up.role order by up.created_at, up.id) as seq
  from user_profiles up
  left join base b on b.school_id = up.school_id and b.role = up.role
  where up.role in ('student', 'teacher')
    and up.school_id is not null
    and up.login_id is null
),
assigned as (
  update user_profiles up
  set login_id =
        s.login_prefix || '-'
        || case r.role when 'student' then 'S' else 'T' end
        || lpad(r.seq::text,
                greatest(case r.role when 'student' then 4 else 3 end, length(r.seq::text)),
                '0')
  from ranked r
  join schools s on s.id = r.school_id
  where up.id = r.id
  returning r.school_id, r.role, r.seq
)
insert into school_login_counters (school_id, role, last_seq)
select school_id, role, max(seq) from assigned group by school_id, role
on conflict (school_id, role)
do update set last_seq = greatest(school_login_counters.last_seq, excluded.last_seq);
