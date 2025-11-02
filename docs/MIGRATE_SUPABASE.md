# Migrate Supabase migrations to Supabase Cloud

This repository includes SQL migration files under `supabase/migrations`.

There are two ways to apply them:

1. Locally using psql (recommended for dev)
2. Using the GitHub Actions workflow that runs the migrations against a Supabase database

## 1) Run locally

Requirements:

- `psql` (Postgres client) available on your PATH
- A Supabase Postgres connection string in `DATABASE_URL` env var. Example:

```bash
export DATABASE_URL="postgres://postgres:password@db.example.supabase.co:5432/postgres"
```

Then run:

```bash
npm run migrate:supabase
```

This invokes `scripts/migrate_supabase.sh` which applies all `.sql` files in `supabase/migrations` in sorted order.

## 2) Run via GitHub Actions

The workflow is defined at `.github/workflows/supabase-migrate.yml` and can be triggered manually via the Actions tab.

Set the repository secret `SUPABASE_DB_URL` to your Supabase Postgres connection string (same format as `DATABASE_URL`).

Then go to the Actions tab, select "Supabase Migrations" and click "Run workflow".

Important: Always ensure the target database is correct and that you have backups for production databases.
