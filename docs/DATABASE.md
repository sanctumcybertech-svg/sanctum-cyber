# Database schema

PostgreSQL, managed with Drizzle ORM. Source of truth: `src/lib/db/schema.ts`. The generated SQL is in `drizzle/`.

## Enums

| Enum | Values |
|---|---|
| `user_role` | `admin`, `staff`, `student` *(reserved for the future student portal)* |
| `enquiry_status` | `new`, `contacted`, `enrolled`, `closed`, `spam` |
| `message_status` | `new`, `read`, `archived` |
| `certificate_status` | `valid`, `revoked` |

## Tables

### `users`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| email | varchar(254) unique | lower-cased |
| name | varchar(120) | |
| password_hash | text | bcrypt |
| role | user_role | default `staff` |
| is_active | boolean | deactivating ends all sessions |
| last_login_at | timestamptz | |
| created_at | timestamptz | |

### `sessions`
| Column | Type | Notes |
|---|---|---|
| id | varchar(64) PK | **SHA-256 of the session token**; the raw token exists only in the cookie |
| user_id | uuid FK → users (cascade) | indexed |
| expires_at | timestamptz | 8h lifetime |
| created_at | timestamptz | |
| user_agent | varchar(400) | |

### `enquiries` (private)
`id, full_name, email, mobile, qualification, employment_status, interested_course, learning_mode, message, status, admin_notes, consent, created_at, updated_at`, indexed on `created_at` and `status`.

### `contact_messages` (private)
`id, name, email, subject, message, status, created_at`, indexed on `created_at`.

### `certificates`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | internal only |
| certificate_id | varchar(32) **unique** | public ID, format `SC-<CODE>-<YYYY>-<NNNN>` |
| student_name | varchar(120) | shown on verification |
| student_email | varchar(254) | **private**, never returned publicly |
| course_name | varchar(160) | |
| issue_date | date | |
| status | certificate_status | `revoked` → verifies as **Invalid** |
| revoked_reason | text | internal |
| issued_by | uuid FK → users (set null) | |
| created_at / updated_at | timestamptz | |

IDs are allocated per course code and year (`max(seq)+1`). The unique constraint plus a retry loop handles concurrent issuing.

### `audit_log`
`id, user_id, action, entity, entity_id, detail, ip (inet), created_at`. Records logins, failed logins, enquiry updates/deletes/exports, message status changes, certificate issue/revoke/reinstate and user changes.

## Changing the schema

1. Edit `src/lib/db/schema.ts`
2. `npm run db:generate` creates a new SQL file in `drizzle/`; review it
3. `npm run db:migrate` locally, and `npm run db:migrate:deploy` in CI/production
