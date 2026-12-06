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

## Environment setup

The backend reads its private configuration from `server/.env`.

Create `server/.env` locally using this shape:

```env
PORT=4000
DATABASE_URL=your_postgres_connection_string
ADMIN_TOKEN_SHA256=sha256_hash_of_your_admin_token
```

Rules:

- Never commit `server/.env`.
- Never put `DATABASE_URL` in frontend code.
- Never put `ADMIN_TOKEN_SHA256` in frontend code.
- `ADMIN_TOKEN_SHA256` is the SHA-256 hash of the original admin token.
- Admin requests send the original token in the `x-admin-token` header; they do not send the hash.
- Restart the backend after changing `.env`.
- The public frontend should not call admin APIs with the admin token. Use a protected server-side admin panel or backend proxy.

Example command to create the hash for an original token:

```bash
printf '%s' 'your-original-admin-token' | sha256sum
```

Local startup:

```bash
cd server
npm install
npm run dev
```

The backend should be available at `http://localhost:4000`.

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

## Registration form requirements

Build the public registration form with these sections:

1. Team details
   - Team name
   - Track selection

2. Lead participant
   - Full name
   - Primary college ID
   - College name
   - Branch
   - Year of study
   - WhatsApp number
   - Email

3. Additional participants
   - Allow 0 to 3 additional members.
   - Provide add/remove participant controls.
   - Show the maximum team size: 4 people including the lead.

4. Consent
   - Require an explicit consent checkbox.
   - Do not submit until consent is `true`.

Validate these values in the frontend before sending the request, but always handle backend validation as authoritative. The backend can still reject a request because registration closed, a participant is duplicated, or the data is invalid.

Use a disabled submit button while the request is in progress. Prevent accidental double submission. Preserve entered data when a request fails, except where privacy or product requirements say otherwise.

## Registration status and user messages

Handle these backend responses:

- `201`: registration succeeded; display and ask the user to save the team code.
- `400 Invalid registration details`: show field-level or form-level validation feedback.
- `404 Team not found`: the entered team code does not match a registration.
- `409 Registration is closed`: tell the user registration is currently closed and disable or hide submission.
- `409 A participant is already registered`: tell the user that a participant identifier is already used and ask them to check the details.
- Network error: tell the user the server could not be reached and allow retry.

The registration page may check the backend or use an admin-provided page setting, but the backend response is authoritative. Do not claim that a registration succeeded until the API returns HTTP 201.

## Team lookup and display

Add a separate “Find my registration” or “Manage registration” flow:

1. Ask for the team code.
2. Call `GET /api/registrations/:teamCode`.
3. Display the returned team name, track, status, timestamps, and participants.
4. Provide an edit action that loads the same data into the registration form.
5. After editing, call the update endpoint and show the updated team details.

Participant data is personal information. Display only what the product needs, protect the page from casual sharing, and avoid sending participant data to analytics or third-party scripts.

## Admin frontend requirements

The public frontend must not contain the admin token or call admin endpoints directly from browser code.

Build admin functionality separately, preferably in a protected server-side application or server-side API route. The admin area should support:

- Reading whether registration is open.
- Opening or closing registration.
- Listing teams with pagination and filters.
- Filtering by track and status.
- Marking a team as `registered` or `cancelled`.
- Showing loading, empty, unauthorized, and server-error states.

Admin API requests require the original admin token in `x-admin-token`. The SHA-256 hash stays only in the backend environment.

## Production and operational checklist

- Replace `http://localhost:4000` with the deployed backend URL.
- Configure CORS if the frontend and backend use different origins.
- Use HTTPS in production.
- Do not commit `.env`, database URLs, admin tokens, or token hashes.
- Do not include admin credentials in `NEXT_PUBLIC_*`, browser bundles, local storage, or public source files.
- Test registration success, closed registration, duplicate participants, invalid data, lookup, update, and not-found behavior.
- Test mobile form layout and copy/download of the team code.
- Confirm that error messages do not expose database details.

The frontend must immediately show the returned `teamCode` as the registration confirmation code.
Tell the user to save it. It is the key used to retrieve and update the registration.

Recommended confirmation screen:

- Show the team name and team code clearly.
- Add a copy button.
- Add a download or print confirmation option if practical.
- Explain that the team code must be kept private and safe.
- Do not assume the user can recover the code from a login account; the current backend returns the code only in the successful registration response.
- Provide a “View registration” action that opens the lookup flow using the team code.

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

The current backend does not provide a separate public authentication token for team edits. The team code is the identifier used by the current lookup and update routes.

Frontend requirements for the edit flow:

- Ask the user for the team code before loading a registration.
- Do not expose a list of all teams or guess team codes.
- Keep the team code in local UI state only when needed; do not log it to analytics or console output.
- Show the existing registration with `GET /api/registrations/:teamCode`.
- Allow editing with `PUT /api/registrations/:teamCode`.
- Reuse the same validation rules as the registration form.
- Show `Team not found` clearly when the code is wrong.
- After an update, show a fresh confirmation message and keep the team code visible.

Important security note: the current backend does not verify an email, OTP, or password for public team lookup/update. Treat the team code as sensitive. Do not put it in public URLs, screenshots, analytics events, or shared links.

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
