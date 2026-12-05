import type { Pool } from "pg";

export class AdminTeamStatusRepository {
  constructor(private readonly pool: Pool) {}

  async updateStatus(teamCode: string, status: "registered" | "cancelled") {
    const result = await this.pool.query(
      "UPDATE teams SET status = $2, updated_at = now() WHERE team_code = $1 RETURNING team_code AS \"teamCode\", status",
      [teamCode, status],
    );
    return result.rows[0] ?? null;
  }
}
