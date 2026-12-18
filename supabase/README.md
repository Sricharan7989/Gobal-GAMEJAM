# Registration database setup

Apply `migrations/202612190001_registration.sql` to the Supabase project using
its SQL editor before enabling registration. The migration creates private team
and participant tables, uniqueness constraints, row-level security, and the
transactional team creation function used by the app.

Configure these variables in the server environment. Keep them out of browser
bundles and source control.

```text
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
REGISTRATION_ADMIN_TOKEN=long-random-admin-secret
```

The app uses the service-role key only in server-only modules. The admin API
also requires `Authorization: Bearer <REGISTRATION_ADMIN_TOKEN>`. Generate a
long random token with a password manager or a cryptographic random generator.

The public API is `POST /api/registrations` and `GET /api/teams`. Admin-only
routes are `GET /api/admin/registrations` and
`GET /api/admin/registrations/{teamId}`. Both directory and admin list routes
accept `page` and `pageSize` query parameters, with a maximum page size of 100.
