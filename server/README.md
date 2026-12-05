# Global Game Jam backend

Express + PostgreSQL service for public event registration and read-only event stats.

## Commands

```bash
npm install
npm test
npm run build
npm run dev
```

The service reads `PORT`, `DATABASE_URL`, `REGISTRATION_OPEN`, and `REGISTRATION_CAPACITY` from the environment. Database migrations are in `migrations/`.

Registration identity is unique by normalized primary college ID and WhatsApp number. The API never stores passwords or unnecessary submission/mail data.
