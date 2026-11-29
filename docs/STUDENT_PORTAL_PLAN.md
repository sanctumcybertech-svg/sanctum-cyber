# Student portal: implementation plan (future)

Status: **planned, not implemented.** The current build includes the foundations: a `student` role in `user_role`, role-checked sessions, the audit log and the certificates table.

## Student features
| Feature | Data / approach |
|---|---|
| Login | Reuse `users` and `sessions` with `role = 'student'`. Add email verification and password reset (signed, single-use tokens with short expiry). Consider MFA for admins first. |
| Profile | `student_profiles (user_id PK/FK, phone, qualification, …)` |
| Enrolled course and syllabus | `courses`, `course_modules`, `enrollments (user_id, course_id, batch_id, status)` |
| Learning progress | `module_progress (enrollment_id, module_id, completed_at)` |
| Assignment submissions | `assignments`, `submissions (file_key, submitted_at, grade, feedback)`. Store files in object storage (S3/R2) with private buckets and signed URLs, and limit file types and sizes. |
| Lab completion | `lab_completions (enrollment_id, lab_slug, completed_at, reviewer_id)` |
| Assessment results | `assessments`, `assessment_results` |
| Certificate access | Link `certificates.user_id` (nullable FK) so students can download their own certificate |

## Admin features (add to the existing dashboard)
Manage students, courses and batches, upload materials, track progress, manage assessments, and convert an enquiry into a student invitation. Certificate issue, verify and revoke already exists.

## Security requirements
- Route group `app/student/(portal)` with a `requireStudent()` guard. Every query is scoped to the session user's ID; never trust IDs from the client.
- No public listing of students or records. All files are served through authorised, signed URLs.
- Rate-limit login and password reset, and audit-log grade and certificate changes.
- Keep `student` sessions separate from staff privileges. Staff actions continue to use `requireStaff()`/`requireAdmin()`.
