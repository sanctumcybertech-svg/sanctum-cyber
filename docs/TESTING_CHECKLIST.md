# Testing checklist

## Automated
- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run build` succeeds

## Public pages (desktop ≥1280px, tablet 768px, mobile 375px)
- [ ] Every nav link works; the active link is highlighted; the mobile menu opens, closes, and closes on navigation
- [ ] **Enroll Now** is visible in the header (desktop) or the mobile menu
- [ ] Home: hero, intro, core areas, why-choose, featured course and "View Full Syllabus" link to `#syllabus`
- [ ] Training Programs: all 6 phases expand and collapse; the printable syllabus opens and prints cleanly
- [ ] Courses: planned offerings are clearly marked **Planned**
- [ ] Practical Labs: 7 labs, each "View Lab" detail page loads, and the disclaimer about no live lab platform is visible
- [ ] Resources: search filters results, category filters work, an article page shows author/date/category and related articles
- [ ] No page scrolls horizontally on mobile
- [ ] Unknown URL shows the branded 404

## Enquiry and contact forms
- [ ] Empty submit shows inline errors and focuses the first invalid field
- [ ] Invalid email or mobile is rejected
- [ ] Consent checkbox is required (enquiry)
- [ ] Valid submit shows the success state, and the record appears in **Admin → Enquiries** / **Messages**
- [ ] Submitting within 3 seconds of first focus is rejected
- [ ] More than 5 submissions per hour from one IP returns "Too many submissions"
- [ ] A cross-origin POST to `/api/enquiries` returns 403
- [ ] If Turnstile is configured, the widget appears and submissions without it fail

## Certificate verification
- [ ] Badly formatted ID shows a format error
- [ ] Unknown ID shows **Invalid** (not issued)
- [ ] Issued ID shows **Valid** with name, ID, course and issue date
- [ ] Revoked ID shows **Invalid** (revoked)
- [ ] `/certifications?id=<ID>` auto-verifies
- [ ] The API response never includes email or internal UUID

## Admin
- [ ] `/admin/*` without signing in redirects to `/admin/login`
- [ ] Wrong password shows a generic error; 6 rapid failures for one account are throttled
- [ ] Staff user can see enquiries, messages and certificates, but cannot issue/revoke certificates or open Users
- [ ] Admin can issue a certificate (auto ID increments; a duplicate custom ID is rejected), view or print it, and revoke or reinstate it
- [ ] Enquiry status and notes save; CSV export downloads; delete asks for confirmation
- [ ] Deactivating a user signs them out immediately
- [ ] Sign out invalidates the session (the back button doesn't restore access)
- [ ] `audit_log` contains entries for the actions above

## SEO and accessibility
- [ ] `/sitemap.xml` and `/robots.txt` use the production domain
- [ ] Page titles and descriptions are unique; social preview checked with a sharing debugger
- [ ] Keyboard navigation works across the site, including the skip link and visible focus rings
- [ ] Lighthouse: Performance, Accessibility, Best Practices and SEO ≥ 90 on Home
- [ ] `prefers-reduced-motion` disables animations

## Security headers (production)
- [ ] `curl -I https://<domain>` shows HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and no `X-Powered-By`
- [ ] Session cookie is `HttpOnly; Secure; SameSite=Lax`
