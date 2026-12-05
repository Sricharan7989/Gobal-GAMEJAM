import type { Pool, PoolClient } from "pg";
import type { RegistrationInput, ParticipantInput } from "./validation.js";

export type RegistrationResult = { teamCode: string };

export interface RegistrationRepository {
  createTeam(input: RegistrationInput): Promise<RegistrationResult>;
  getTeam?(teamCode: string): Promise<unknown | null>;
  updateTeam?(teamCode: string, input: RegistrationInput): Promise<boolean>;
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
      const settings = await client.query<{ registration_open: boolean }>(
        "SELECT registration_open FROM event_settings WHERE id = 1 FOR UPDATE",
      );
      const event = settings.rows[0];
      if (!event?.registration_open) {
        const error = new Error("Registration is closed");
        (error as Error & { code?: string }).code = "REGISTRATION_CLOSED";
        throw error;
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

  async getTeam(teamCode: string): Promise<unknown | null> {
    const result = await this.pool.query(
      `SELECT t.team_code AS "teamCode", t.team_name AS "teamName", t.track_id AS "trackId", t.status,
              t.created_at AS "createdAt", t.updated_at AS "updatedAt",
              json_agg(json_build_object(
                'fullName', p.full_name, 'primaryCollegeId', p.primary_college_id,
                'collegeName', p.college_name, 'branch', p.branch,
                'yearOfStudy', p.year_of_study, 'whatsappNumber', p.whatsapp_number,
                'email', p.email, 'isLead', p.is_lead
              ) ORDER BY p.is_lead DESC, p.created_at ASC) AS participants
       FROM teams t JOIN participants p ON p.team_id = t.id
       WHERE t.team_code = $1 GROUP BY t.id`,
      [teamCode],
    );
    return result.rows[0] ?? null;
  }

  async updateTeam(teamCode: string, input: RegistrationInput): Promise<boolean> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      const team = await client.query<{ id: string }>("SELECT id FROM teams WHERE team_code = $1 FOR UPDATE", [teamCode]);
      if (!team.rows[0]) {
        await client.query("ROLLBACK");
        return false;
      }
      await client.query("UPDATE teams SET team_name = $2, track_id = $3, updated_at = now() WHERE team_code = $1", [teamCode, input.teamName, input.trackId]);
      await client.query("DELETE FROM participants WHERE team_id = $1", [team.rows[0].id]);
      const participants: Array<[ParticipantInput, boolean]> = [[input.lead, true], ...input.members.map((member) => [member, false] as [ParticipantInput, boolean])];
      for (const [participant, isLead] of participants) {
        await client.query(
          `INSERT INTO participants (team_id, full_name, primary_college_id, college_name, branch, year_of_study, whatsapp_number, email, is_lead)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [team.rows[0].id, participant.fullName, participant.primaryCollegeId.trim().toLowerCase(), participant.collegeName, participant.branch, participant.yearOfStudy, participant.whatsappNumber.replace(/[\s()-]/g, ""), participant.email.trim().toLowerCase(), isLead],
        );
      }
      await client.query("COMMIT");
      return true;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
