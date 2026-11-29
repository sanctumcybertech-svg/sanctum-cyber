# Sanctum Cyber Website

**TRUST · PROTECT · DEFEND**

Website for Sanctum Cyber: cybersecurity training, Blue Team education and SOC Analyst career development.

| | |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 with brand tokens, Framer Motion animations |
| Database | PostgreSQL via Drizzle ORM (SQL migrations in `drizzle/`) |
| Auth | Server-side sessions (hashed tokens in Postgres), bcrypt passwords, role-based access (`admin`, `staff`) |
| Validation | Zod, shared between browser and server |

---

## Features

- **Public site:** Home, About, Training Programs (6-phase syllabus and printable syllabus), Courses (current plus *planned* offerings), Practical Labs (7 categories with detail pages), Certifications, Resources/blog (search and category filters, related articles), Contact, Enroll, Privacy, Terms.
- **Student enquiry system:** validated form with honeypot, minimum fill time, per-IP rate limits and optional Cloudflare Turnstile. Submissions are stored in Postgres and visible only in the admin area.
- **Certificate verification:** public lookup by ID (e.g. `SC-SOC-2026-0007`). It returns only name, course, ID, issue date and Valid/Invalid status, and is rate-limited against enumeration. Shareable link: `/certifications?id=SC-SOC-2026-0007`.
- **Admin dashboard (`/admin`):** stats, enquiries (search, filter, status, internal notes, CSV export), contact messages, certificate issuing (auto-sequenced IDs), viewing/printing, revoking/reinstating, user management and an audit log of sensitive actions.
- **SEO:** per-page metadata, Open Graph/Twitter cards, a generated OG image, `sitemap.xml`, `robots.txt`, and JSON-LD (`EducationalOrganization`, `Course`, `Article`).

> **Honesty by design:** no prices, batch dates, instructors, testimonials, statistics or accreditations are invented. Every business detail is configurable and shows "To be announced" until it is set.

---

## Quick start (local development)

Prerequisites: Node.js 20.9+, Docker (for local Postgres).

```bash
npm install
cp .env.example .env.local          # then edit values (DB password, admin credentials, etc.)
npm run db:up                       # start local PostgreSQL in Docker
npm run db:migrate                  # apply database migrations
npm run admin:create                # create the first admin from ADMIN_* env vars
npm run dev                         # http://localhost:3000
```

Admin sign-in: <http://localhost:3000/admin/login>.

### Useful scripts

| Script | Purpose |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build and serve |
| `npm run lint` / `typecheck` | Static checks |
| `npm run db:up` | Start the local Postgres container |
| `npm run db:generate` | Generate a new SQL migration after editing `src/lib/db/schema.ts` |
| `npm run db:migrate` | Apply migrations using `.env.local` |
| `npm run db:migrate:deploy` | Apply migrations using the process environment (CI/production) |
| `npm run db:studio` | Browse the database with Drizzle Studio |
| `npm run admin:create` | Create an admin or reset an admin's password |

---

## Before going live: supply official assets and details

1. **Logo:** put the official logo in `public/brand/` and set `NEXT_PUBLIC_LOGO_PATH`.
2. **Certificate design:** adjust `src/components/certificates/CertificateTemplate.tsx` to match the official certificate reference, and set the signatory env vars.
3. **Contact and socials:** set the `NEXT_PUBLIC_CONTACT_*` and `NEXT_PUBLIC_SOCIAL_*` env vars.
4. **Course business details:** fill `fee`, `nextBatch`, `modes`, `instructor` and `syllabusPdf` in `src/content/courses.ts`.
5. **Legal pages:** complete the bracketed items in Privacy Policy and Terms, and have them reviewed.

---

## Project structure

```
sanctum-cyber/
├─ drizzle/                      SQL migrations (generated, committed)
├─ docs/                         Database, deployment, testing, student-portal plan
├─ public/brand/                 Official logo goes here
├─ public/syllabus/              Optional syllabus PDF
├─ scripts/create-admin.ts       Bootstrap / reset an admin account
├─ src/
│  ├─ app/
│  │  ├─ (site)/                 Public pages (shared header/footer layout)
│  │  │  ├─ page.tsx             Home
│  │  │  ├─ about/ courses/ training-programs/ practical-labs/[slug]/
│  │  │  ├─ certifications/ resources/[slug]/ contact/ enroll/
│  │  │  └─ privacy-policy/ terms/
│  │  ├─ admin/
│  │  │  ├─ login/               Sign-in page
│  │  │  ├─ (panel)/             Protected dashboard (layout enforces auth)
│  │  │  └─ actions.ts           Server actions (each re-checks role)
│  │  ├─ api/                    enquiries · contact · certificates/verify
│  │  ├─ sitemap.ts robots.ts opengraph-image.tsx not-found.tsx error.tsx
│  │  └─ layout.tsx globals.css  Fonts, metadata, brand tokens
│  ├─ components/                ui/ layout/ sections/ forms/ certificates/ admin/
│  ├─ content/                   Editable content: site config, courses, labs, articles
│  ├─ lib/                       db/ (schema, client), auth/, validation, spam, rate-limit, seo, audit
│  └─ proxy.ts                   Optimistic /admin gate (Next 16 "proxy", formerly middleware)
├─ docker-compose.yml            Local Postgres
└─ .env.example                  All environment variables, documented
```

### Editing content

- **Courses / syllabus:** `src/content/courses.ts`
- **Labs:** `src/content/labs.ts`
- **Articles:** `src/content/articles.ts` (add an entry; it appears in listings, search, sitemap and related articles automatically)
- **Navigation, contact, branding:** `src/content/site.ts` plus env vars

---

## Security overview

- Admin routes are gated twice: `src/proxy.ts` redirects requests without a cookie, and **every** admin page and server action calls `requireStaff()`/`requireAdmin()` against the database.
- Sessions: 256-bit random token in an `HttpOnly`, `SameSite=Lax`, `Secure` (in production) cookie. Only its SHA-256 hash is stored. Sessions expire after 8 hours and are revoked on logout or deactivation.
- Passwords: bcrypt (cost 12). Login is rate-limited per IP and per account, with timing-safe handling of unknown emails.
- Public POST APIs: same-origin check, JSON size cap, Zod validation, honeypot, minimum fill time, rate limiting, optional Turnstile.
- Certificate verification never exposes email or internal IDs, and is rate-limited.
- CSV export protects against spreadsheet formula injection.
- Security headers: HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Audit log records logins, failed logins, certificate issue/revoke, enquiry changes, exports and user changes.
- Secrets live only in environment variables; nothing is hardcoded.

> The rate limiter is in-memory, which suits a single Node server. For serverless or multi-instance hosting, swap `src/lib/rate-limit.ts` to a Redis store (e.g. Upstash).

See also: [docs/DATABASE.md](docs/DATABASE.md) · [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) · [docs/TESTING_CHECKLIST.md](docs/TESTING_CHECKLIST.md) · [docs/STUDENT_PORTAL_PLAN.md](docs/STUDENT_PORTAL_PLAN.md)
