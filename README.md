# Global Game Jam 2027 — Sri City IIIT

An interactive 3D landing and information site for the college event. The
classic 2D experience is available at `/classic`.

The planned registration flow collects and securely stores team details on this
site first, then sends the team lead to complete registration on the official
Global Game Jam page:

https://globalgamejam.org/jam-sites/2027/ggj27-sri-city-iiit

The registration data model and privacy rules are documented in
[`REGISTRATION_DATA_DESIGN.md`](./REGISTRATION_DATA_DESIGN.md). The form, API,
database, and admin access still need to be implemented.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run build
```

The site uses Next.js App Router, React, TypeScript, Tailwind CSS, Three.js,
React Three Fiber, GSAP, and Zustand.

## Deployment

Deploy the Next.js application and registration service to the chosen hosting
provider, with PostgreSQL configured for registration storage. Registration
must remain unavailable until the server-side credentials and database are
configured.
