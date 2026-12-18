# Registration database setup

Apply the SQL files in `migrations/` order to the Supabase project using its SQL
editor before enabling registration. They create private team and participant
tables, uniqueness constraints, row-level security, and the transactional team
creation function used by the app. The second migration requires the lead's
teammate-notification confirmation and stores its timestamp.

Configure these variables in the server environment. Keep them out of browser
bundles and source control.

```text
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
REGISTRATION_ADMIN_TOKEN=at-least-32-random-characters
```

The app uses the service-role key only in server-only modules. The admin API
also requires `Authorization: Bearer <REGISTRATION_ADMIN_TOKEN>`. Generate a
long random token with a password manager or a cryptographic random generator.

The public API is `POST /api/registrations` and `GET /api/teams`. Admin-only
routes are `GET /api/admin/registrations` and
`GET /api/admin/registrations/{teamId}`. Both directory and admin list routes
accept `page` and `pageSize` query parameters, with a maximum page size of 100.

`SUPABASE_URL` must be the project root, such as `https://project-ref.supabase.co`,
without `/rest/v1` or another path. Admin tokens shorter than 32 characters are
rejected.

Organizers can use `/admin/registrations` to review teams. Enter the admin
token in the page; it stays in page memory and is cleared on logout or when the
page is closed. The list shows team summaries. Participant details are fetched
only when an organizer selects a team. Use HTTPS in deployed environments and
share the token only with organizers who need access.
