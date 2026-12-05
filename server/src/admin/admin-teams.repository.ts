import type { Pool } from "pg";

export type TeamListFilters = {
  page: number;
  pageSize: number;
  trackId?: string;
};

export class AdminTeamsRepository {
  constructor(private readonly pool: Pool) {}

  async listTeams(filters: TeamListFilters) {
    const offset = (filters.page - 1) * filters.pageSize;
    const values: unknown[] = [filters.pageSize, offset];
    const trackClause = filters.trackId ? "WHERE t.track_id = $3" : "";
    if (filters.trackId) values.push(filters.trackId);

    const result = await this.pool.query(
      `SELECT
         t.team_code AS "teamCode",
         t.team_name AS "teamName",
         t.track_id AS "trackId",
         t.created_at AS "createdAt",
         json_agg(json_build_object(
           'fullName', p.full_name,
           'primaryCollegeId', p.primary_college_id,
           'collegeName', p.college_name,
           'branch', p.branch,
           'yearOfStudy', p.year_of_study,
           'whatsappNumber', p.whatsapp_number,
           'email', p.email,
           'isLead', p.is_lead
         ) ORDER BY p.is_lead DESC, p.created_at ASC) AS participants
       FROM teams t
       JOIN participants p ON p.team_id = t.id
       ${trackClause}
       GROUP BY t.id
       ORDER BY t.created_at DESC
       LIMIT $1 OFFSET $2`,
      values,
    );

    const count = await this.pool.query(
      `SELECT COUNT(*)::int AS total FROM teams t ${trackClause}`,
      filters.trackId ? [filters.trackId] : [],
    );

    return {
      items: result.rows,
      page: filters.page,
      pageSize: filters.pageSize,
      total: count.rows[0]?.total ?? 0,
    };
  }
}
