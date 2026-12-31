#!/bin/sh
# Applies every migration that has not been applied yet, then the reference
# data every install needs. Safe to run any number of times.
#
# It records progress in the same table the Supabase CLI uses, so
# `supabase migration list` against this database tells the truth.
set -eu

export PGHOST=db PGUSER=postgres PGDATABASE=postgres PGPASSWORD="$POSTGRES_PASSWORD"
run() { psql -v ON_ERROR_STOP=1 --no-psqlrc -q "$@"; }

run -c 'create schema if not exists supabase_migrations;
        create table if not exists supabase_migrations.schema_migrations
          (version text primary key, statements text[], name text);'

applied=0
for file in /migrations/*.sql; do
  base=$(basename "$file" .sql)
  version=${base%%_*}
  name=${base#*_}
  if [ -n "$(run -At -c "select 1 from supabase_migrations.schema_migrations where version = '$version'")" ]; then
    continue
  fi
  echo "[migrate] $base"
  # One transaction: a migration that fails half way leaves nothing behind.
  run --single-transaction -f "$file" \
    -c "insert into supabase_migrations.schema_migrations (version, name) values ('$version', '$name')"
  applied=$((applied + 1))
done

run -f /seed.sql
echo "[migrate] done, $applied applied"
