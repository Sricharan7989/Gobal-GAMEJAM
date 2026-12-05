import type { Pool, PoolClient } from "pg";
import type { RegistrationInput, ParticipantInput } from "./validation.js";

export type RegistrationResult = { teamCode: string };

export interface RegistrationRepository {
  createTeam(input: RegistrationInput): Promise<RegistrationResult>;
}

function createTeamCode(): string {
  return `GGJ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

export class PostgresRegistrationRepository implements RegistrationRepository {
  constructor(private readonly pool: Pool) {}

  async createTeam(input: RegistrationInput): Promise<RegistrationResult> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      const settings = await client.query<{ registration_open: boolean; max_teams: number | null }>(
        "SELECT registration_open, max_teams FROM event_settings WHERE id = 1 FOR UPDATE",
      );
      const event = settings.rows[0];
      if (!event?.registration_open) {
        const error = new Error("Registration is closed");
        (error as Error & { code?: string }).code = "REGISTRATION_CLOSED";
        throw error;
      }
      if (event.max_teams !== null) {
        const count = await client.query<{ count: number }>("SELECT COUNT(*)::int AS count FROM teams WHERE status = 'registered'");
        if ((count.rows[0]?.count ?? 0) >= event.max_teams) {
          const error = new Error("Registration capacity reached");
          (error as Error & { code?: string }).code = "REGISTRATION_FULL";
          throw error;
        }
      }
      const teamCode = createTeamCode();
      const team = await client.query<{ id: string }>(
        "INSERT INTO teams (team_code, team_name, track_id) VALUES ($1, $2, $3) RETURNING id",
        [teamCode, input.teamName, input.trackId],
      );
      const participants: Array<[ParticipantInput, boolean]> = [
        [input.lead, true],
        ...input.members.map((member) => [member, false] as [ParticipantInput, boolean]),
      ];
      for (const [participant, isLead] of participants) {
        await client.query(
          `INSERT INTO participants
            (team_id, full_name, primary_college_id, college_name, branch, year_of_study,
             whatsapp_number, email, is_lead)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [team.rows[0].id, participant.fullName, participant.primaryCollegeId.trim().toLowerCase(), participant.collegeName, participant.branch, participant.yearOfStudy, participant.whatsappNumber.replace(/[\s()-]/g, ""), participant.email, isLead],
        );
      }
      await client.query("COMMIT");
      return { teamCode };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
