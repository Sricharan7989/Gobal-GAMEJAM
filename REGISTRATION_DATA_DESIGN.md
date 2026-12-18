# Registration data design

This document defines the data and privacy contract for the local team
registration step. Registration must be saved here before the participant is
sent to the official Global Game Jam site.

## Team and participant rules

- A team has one to four participants. A solo team is valid.
- One participant is designated as the team lead and submits the form.
- Team names are unique without regard to capitalization or surrounding
  whitespace.
- Email addresses are unique across all teams without regard to
  capitalization or surrounding whitespace.
- Accept valid student, institutional, and professional email addresses.
  Do not require a corporate domain because student teams may use college
  accounts or personal email services.
- Store one WhatsApp contact number for the team lead. Do not require every
  participant to provide a phone number.
- Each participant has a name, email address, and college name. The lead's
  college is also the team's primary college. Other participants may be from
  different colleges.
- Do not collect college ID, academic year, branch, date of birth, or other
  personal details unless the event team later establishes a clear need.

## Logical record shape

### Team

| Field | Rule |
| --- | --- |
| `id` | Internal random UUID primary key |
| `team_id` | Unique, randomly generated public reference shown after saving |
| `team_name` | Required, trimmed, 2–120 characters, unique case-insensitively |
| `created_at` | Server-generated timestamp |
| `status` | Server-controlled state, initially `submitted` |
| `consent_at` | Server-generated timestamp recording the lead's confirmation that teammates know their details are submitted |

### Participant

| Field | Rule |
| --- | --- |
| `id` | Internal random UUID primary key |
| `team_id` | Foreign key to the team |
| `full_name` | Required, trimmed, 2–120 characters |
| `email` | Required, valid email, normalized and globally unique |
| `college_name` | Required, trimmed, 2–160 characters |
| `is_lead` | Exactly one participant per team is the lead |
| `whatsapp_number` | Required only for the lead, normalized and stored on that participant |

The team and all its participants must be inserted in one database transaction.
Uniqueness must be enforced by database constraints as well as form validation
so simultaneous submissions cannot create duplicates.

## Access and privacy rules

- Database credentials and privileged API access remain server-side.
- Public registration may create a team through a narrowly scoped endpoint. It
  must not expose database queries, admin credentials, or participant records.
- Admin listing and detail endpoints require server-verified admin
  authentication. The browser must not receive an admin secret.
- A `team_id` is a reference, not an authentication credential. Knowing it
  alone must not reveal private participant information or allow edits.
- Any later participant self-service lookup must verify control of a team
  member's email, such as with a one-time code, before showing private details.
- The public team directory may show only the team name and member count. It
  must not show team IDs, participant names, emails, phone numbers, or college
  names unless participants are explicitly asked and agree to that disclosure.
- Do not include personal data in URLs, analytics, client logs, or error
  messages. Limit stored data to the fields above and document a retention
  period before launch.

## Required registration API behavior

- Validate all fields on the server and normalize team names and emails before
  checking uniqueness.
- Reject teams with fewer than one or more than four participants.
- Reject duplicate emails within the submitted team and emails already used by
  another team.
- Reject a team name already in use, including case-only differences.
- Return the generated `team_id` only after the full transaction commits.
- Require the lead to confirm that teammates know their details are being submitted, and record the confirmation time.
- Return generic conflict responses for duplicate team names or emails without
  disclosing the other team or participant using that value.
- Provide a separate, privacy-safe public directory response containing only
  approved team summary fields.

## Completion flow

1. Explain that both the local team information form and official Global Game
   Jam registration are required.
2. Save the team and participants locally.
3. Show the team ID and tell the lead to save it for support and reference.
   The ID by itself does not grant access to private records.
4. Offer a clear continuation link to the official jam-site registration.
5. Explain that local submission alone does not complete the official Global
   Game Jam registration.

## Implementation choice

The previous implementation used PostgreSQL. Reuse PostgreSQL for the new
registration service unless deployment constraints require a different host.
The registration tables and endpoints must be recreated for the new data
contract. The removed backend must not be assumed to still exist or to contain
usable participant data.
