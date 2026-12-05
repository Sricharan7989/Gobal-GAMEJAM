import type { Pool } from "pg";

export type EventSettings = {
  registrationOpen: boolean;
  maxTeams: number | null;
};

export class EventSettingsRepository {
  constructor(private readonly pool: Pool) {}

  async get(): Promise<EventSettings> {
    const result = await this.pool.query<{ registration_open: boolean; max_teams: number | null }>(
      "SELECT registration_open, max_teams FROM event_settings WHERE id = 1",
    );
    const row = result.rows[0];
    return row
      ? { registrationOpen: row.registration_open, maxTeams: row.max_teams }
      : { registrationOpen: false, maxTeams: null };
  }

  async update(settings: EventSettings): Promise<EventSettings> {
    const result = await this.pool.query<{ registration_open: boolean; max_teams: number | null }>(
      `INSERT INTO event_settings (id, registration_open, max_teams)
       VALUES (1, $1, $2)
       ON CONFLICT (id) DO UPDATE SET registration_open = EXCLUDED.registration_open,
                                      max_teams = EXCLUDED.max_teams,
                                      updated_at = now()
       RETURNING registration_open, max_teams`,
      [settings.registrationOpen, settings.maxTeams],
    );
    const row = result.rows[0];
    return { registrationOpen: row.registration_open, maxTeams: row.max_teams };
  }

  async countTeams(): Promise<number> {
    const result = await this.pool.query<{ count: number }>("SELECT COUNT(*)::int AS count FROM teams");
    return result.rows[0]?.count ?? 0;
  }
}
