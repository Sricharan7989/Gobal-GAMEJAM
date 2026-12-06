# Frontend and Backend Integration Guide

This file is for the frontend developer.

The backend API is implemented in the `server/` directory.
Use `server/api.txt` for the complete simple API reference.

## Backend location

Backend code:

```text
server/
```

Local backend URL:

```text
http://localhost:4000
```

The frontend must use the deployed backend URL in production instead of `localhost`.

## Current backend status

The following backend features are available:

- Team registration
- Team lookup using a team code
- Team updates
- Registration open/close control
- Admin team listing
- Admin team status updates
- Health checks
- Database readiness check
- Request validation
- Duplicate participant protection
- Database migrations

## Public API endpoints

### Check server health

```text
GET /health
```

Response:

```json
{
  "ok": true
}
```

### Check database health

```text
GET /health/ready
```

Success response:

```json
{
  "ok": true,
  "database": "up"
}
```

### Register a team

```text
POST /api/registrations
```

Required header:

```text
Content-Type: application/json
```

Request body:

```json
{
  "teamName": "Pixel Pioneers",
  "trackId": "game-dev",
  "lead": {
    "fullName": "Rahul Kumar",
    "primaryCollegeId": "CSE-001",
    "collegeName": "ABC College",
    "branch": "Computer Science",
    "yearOfStudy": 3,
    "whatsappNumber": "+919876543210",
    "email": "rahul@example.com"
  },
  "members": [
    {
      "fullName": "Asha Rao",
      "primaryCollegeId": "CSE-002",
      "collegeName": "ABC College",
      "branch": "Computer Science",
      "yearOfStudy": 3,
      "whatsappNumber": "+919876543211",
      "email": "asha@example.com"
    }
  ],
  "consent": true
}
```

Rules:

- `lead` is required.
- `members` can contain 0 to 3 people.
- Maximum team size is 4 people, including the lead.
- `consent` must be `true`.
- All participant emails must be different.
- All participant WhatsApp numbers must be different.
- All participant college IDs must be different.
- `trackId` must be one of:
  - `game-dev`
  - `ai-in-games`
  - `web3-gaming`
  - `open-innovation`

Success response: HTTP 201

```json
{
  "teamCode": "GGJ-1234ABCD"
}
```

Common errors:

```json
{
  "error": "Invalid registration details"
}
```

```json
{
  "error": "Registration is closed"
}
```

```json
{
  "error": "A participant is already registered"
}
```

### Get a team

```text
GET /api/registrations/:teamCode
```

Example:

```text
GET /api/registrations/GGJ-1234ABCD
```

Success response:

```json
{
  "teamCode": "GGJ-1234ABCD",
  "teamName": "Pixel Pioneers",
  "trackId": "game-dev",
  "status": "registered",
  "createdAt": "2026-01-01T10:00:00.000Z",
  "updatedAt": "2026-01-01T10:00:00.000Z",
  "participants": [
    {
      "fullName": "Rahul Kumar",
      "primaryCollegeId": "CSE-001",
      "collegeName": "ABC College",
      "branch": "Computer Science",
      "yearOfStudy": 3,
      "whatsappNumber": "+919876543210",
      "email": "rahul@example.com",
      "isLead": true
    }
  ]
}
```

If the team does not exist, the API returns HTTP 404:

```json
{
  "error": "Team not found"
}
```

### Update a team

```text
PUT /api/registrations/:teamCode
```

Example:

```text
PUT /api/registrations/GGJ-1234ABCD
```

Use the same request body structure as team registration.

Success response:

```json
{
  "message": "Team updated"
}
```

## Admin API endpoints

Admin APIs are not public APIs.

They require this request header:

```text
x-admin-token: YOUR_ADMIN_TOKEN
```

Do not put the admin token in public frontend code.
Only use admin APIs from a secure admin panel or server-side code.

### List teams

```text
GET /api/admin/teams
```

Optional query parameters:

```text
?page=1&pageSize=25&trackId=game-dev&status=registered
```

Allowed status values:

- `registered`
- `cancelled`

### Change team status

```text
PATCH /api/admin/teams/:teamCode/status
```

Request body:

```json
{
  "status": "cancelled"
}
```

Allowed values:

- `registered`
- `cancelled`

### Get registration settings

```text
GET /api/admin/settings
```

Response:

```json
{
  "registrationOpen": true
}
```

### Open or close registration

```text
PATCH /api/admin/settings
```

Request body to open registration:

```json
{
  "registrationOpen": true
}
```

Request body to close registration:

```json
{
  "registrationOpen": false
}
```

## Frontend integration example

```ts
const response = await fetch("http://localhost:4000/api/registrations", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(formData)
});

const data = await response.json();

if (!response.ok) {
  console.error(data.error);
} else {
  console.log("Team code:", data.teamCode);
}
```

## Important frontend notes

- The main public registration endpoint is `POST /api/registrations`.
- Do not use `/register` as an API endpoint. `/register` is not the backend API route.
- Use `/api/registrations` for registration.
- Use the returned `teamCode` to display or save the team confirmation code.
- Show the backend `error` value to the user when a request fails.
- Send JSON with `Content-Type: application/json`.
- Do not expose `x-admin-token` in the public client bundle.
- Registration may fail with `Registration is closed` when an admin has closed registration.
- The complete endpoint reference is in `server/api.txt`.

## Shared contract note

`lib/types.ts` is marked as a shared frontend/backend contract.
If its types are changed, coordinate with the backend developer first.

The current API implementation and request/response examples are documented in this file and in `server/api.txt`.
