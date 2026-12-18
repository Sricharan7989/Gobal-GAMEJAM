# Global Game Jam 2027 — Sri City IIIT

An interactive 3D landing and information site for the college event. The
classic 2D experience is available at `/classic`.

The registration flow first saves team details on this site, then sends the
team lead to complete registration on the official Global Game Jam page:

https://globalgamejam.org/jam-sites/2027/ggj27-sri-city-iiit

The form is available at `/register`. Its API and database migration are
documented in [`REGISTRATION_DATA_DESIGN.md`](./REGISTRATION_DATA_DESIGN.md)
and [`supabase/README.md`](./supabase/README.md). Apply the migration and set
the server environment variables before accepting live registrations.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For registration locally, copy `.env.example` to `.env.local`, fill in the
server-only Supabase URL and key plus a random admin token of at least 32
characters, then apply the SQL migrations in [`supabase/migrations`](./supabase/migrations).
Never use a `NEXT_PUBLIC_` prefix for private credentials.

Useful checks:

```bash
npm run lint
npm run build
```

The site uses Next.js App Router, React, TypeScript, Tailwind CSS, Three.js,
React Three Fiber, GSAP, and Zustand.

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for hosting requirements, production
environment variables, Supabase migrations, and the pre-launch content checklist.
