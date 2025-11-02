#!/usr/bin/env bash
set -euo pipefail

# Simple migration runner using psql. Requires a Postgres connection string in DATABASE_URL
# Example DATABASE_URL: postgres://postgres:password@db.host:5432/postgres

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERROR: DATABASE_URL is not set. Please export DATABASE_URL to your Supabase Postgres connection string." >&2
  exit 2
fi

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
MIGRATIONS_DIR="$ROOT_DIR/supabase/migrations"

if [ ! -d "$MIGRATIONS_DIR" ]; then
  echo "No migrations directory found at $MIGRATIONS_DIR" >&2
  exit 3
fi

echo "Applying migrations from $MIGRATIONS_DIR to $DATABASE_URL"

for f in $(ls -1 "$MIGRATIONS_DIR"/*.sql | sort); do
  echo "--- Applying: $f ---"
  psql "$DATABASE_URL" -f "$f"
  echo "--- Done: $f ---"
done

echo "All migrations applied."
