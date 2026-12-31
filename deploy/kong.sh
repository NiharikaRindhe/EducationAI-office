#!/bin/sh
# Fills the API keys into the gateway config, then starts Kong. Kong cannot
# read environment variables inside its own config file.
set -eu
sed -e "s|{{ANON_KEY}}|$SUPABASE_ANON_KEY|" -e "s|{{SERVICE_KEY}}|$SUPABASE_SERVICE_KEY|" \
  /deploy/kong.yml > "$KONG_DECLARATIVE_CONFIG"
exec /docker-entrypoint.sh kong docker-start
