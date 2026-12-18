# Deployment guide

## Hosting requirements

Deploy this as a Node.js Next.js application with App Router and Route Handler
support. Static export is not supported because registration, the public team
directory, and admin tools use server APIs. Use Node.js 20.9 or newer.

Build with `npm ci` followed by `npm run build`. Start a built server with
`npm run start`, or use a hosting platform's supported Next.js deployment.

## Production setup

1. Create or select the production Supabase project.
2. In its SQL Editor, apply every migration in `supabase/migrations/` in filename
   order. Do this before accepting registrations.
3. Add these server-side environment variables to the host:
   - `SUPABASE_URL`: project root URL, with no `/rest/v1` suffix.
   - `SUPABASE_SERVICE_ROLE_KEY`: a Supabase server-only secret/service-role key.
   - `REGISTRATION_ADMIN_TOKEN`: a cryptographically random secret of at least
     32 characters.
   - `SITE_IS_PUBLIC`: `false` for previews; `true` only for the verified public
     production build. This value is read during the build.
4. Keep private credentials out of client variables, source control, build logs,
   and shared screenshots. Use a separate Supabase project and admin token for
   preview deployments.
5. Deploy over HTTPS. Open `/admin/registrations` and provide the admin token
   directly in the password field; it is held in page memory only.

## Before making the site public

Confirm and replace the sample event information in `lib/content.ts`, including
the college, city, venue, event dates, contact email, schedule, prizes, sponsors,
organizer details, social links, and any placeholder images or URLs. Confirm the
registration wording and official Global Game Jam destination. Publish a
privacy notice that identifies the responsible event contact and explains data
use and retention; choose and document a retention period before collecting
live participant data. Keep `SITE_IS_PUBLIC=false` until these items are
verified; set it to `true` in the production build environment when the site is
ready for indexing.

## Release checks

Run these from the repository root before each release:

```bash
npm ci
npm run lint
npm run build
```

After deployment, verify the landing page and `/classic`, submit a test team,
confirm its team ID, check that `/teams` shows only team names and member counts,
and confirm `/admin/registrations` requires the admin token before showing
private participant details. Remove test registrations before opening signups.
