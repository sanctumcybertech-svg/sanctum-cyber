# Deployment

The app is a standard Next.js server that needs a PostgreSQL database.

## 1. Provision PostgreSQL
Use a managed service (e.g. Neon, Supabase, AWS RDS, DigitalOcean, Railway). Create a dedicated database and a least-privilege user. Enable TLS and set `DATABASE_SSL=true`.

## 2. Configure environment variables
Set every variable from `.env.example` in your host's secret manager. In particular:
- `NEXT_PUBLIC_SITE_URL`: the final https URL (used for canonical links, sitemap and OG)
- `DATABASE_URL`
- Branding, contact and certificate signatory values
- Optional: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`

`NEXT_PUBLIC_*` values are embedded at **build time**, so rebuild after changing them.

## 3. Migrate and bootstrap
```bash
npm ci
npm run db:migrate:deploy                      # uses DATABASE_URL from the environment
ADMIN_EMAIL=... ADMIN_NAME=... ADMIN_PASSWORD=... npx tsx scripts/create-admin.ts
```
Remove `ADMIN_PASSWORD` from the environment after the account exists. Further staff accounts can be created from **Admin → Users**.

## 4. Build and run

### Option A: Vercel
- Import the repo, set env vars, and deploy. Run migrations from CI or locally against the production `DATABASE_URL`.
- Serverless functions run as many instances, so replace the in-memory rate limiter (`src/lib/rate-limit.ts`) with Redis/Upstash, or enable Turnstile.
- Use a pooled connection string (e.g. Neon's `-pooler` host) and keep `DATABASE_POOL_MAX` low (1–3).

### Option B: Node server / VPS / container
```bash
npm ci && npm run build
NODE_ENV=production npm start        # listens on :3000
```
Put it behind a reverse proxy (Nginx or Caddy) that terminates TLS and sets `X-Forwarded-For`. Run it under a process manager (systemd, PM2) or in Docker.

## 5. Post-deploy checks
Run through `docs/TESTING_CHECKLIST.md` on the live URL, then submit `https://<domain>/sitemap.xml` in Google Search Console.

## Backup and recovery
- **Automated backups:** enable your provider's daily snapshots and point-in-time recovery (7–30 days retention).
- **Logical backups (extra copy):**
  ```bash
  pg_dump --format=custom --no-owner "$DATABASE_URL" > sanctum-$(date +%F).dump
  ```
  Schedule this daily and store it encrypted off-site (e.g. a separate cloud account or bucket with versioning).
- **Restore:**
  ```bash
  pg_restore --clean --no-owner --dbname "$RESTORE_DATABASE_URL" sanctum-YYYY-MM-DD.dump
  ```
- **Test restores quarterly** into a scratch database. The `certificates` table is the most critical: it backs public verification.
- Source code and migrations live in Git, so the app can be rebuilt from any commit.
