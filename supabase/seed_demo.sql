-- LOCAL DEVELOPMENT ONLY. Kept apart from seed.sql so that a production
-- database (scripts/migrate.sh) never starts out with a demo school in it.

-- ─────────────────────────────────────────────────────────────
--  DEMO SCHOOL (for local dev / first pilot dry-run)
-- ─────────────────────────────────────────────────────────────
insert into schools (id, name, code, city, state, board)
values ('00000000-0000-0000-0000-000000000001', 'Demo Public School', 'DEMO-2024', 'New Delhi', 'Delhi', 'CBSE')
on conflict (code) do nothing;
