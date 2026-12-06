import type { Pool } from "pg";

export type EventSettings = {
  registrationOpen: boolean;
};

export class EventSettingsRepository {
  constructor(private readonly pool: Pool) {}

  async get(): Promise<EventSettings> {
    const result = await this.pool.query<{ registration_open: boolean }>(
      "SELECT registration_open FROM event_settings WHERE id = 1",
    );
    const row = result.rows[0];
    return row
      ? { registrationOpen: row.registration_open }
      : { registrationOpen: false };
  }

  async update(settings: EventSettings): Promise<EventSettings> {
    const result = await this.pool.query<{ registration_open: boolean }>(
      `INSERT INTO event_settings (id, registration_open)
       VALUES (1, $1)
       ON CONFLICT (id) DO UPDATE SET registration_open = EXCLUDED.registration_open,
                                      updated_at = now()
       RETURNING registration_open`,
      [settings.registrationOpen],
    );
    const row = result.rows[0];
    return { registrationOpen: row.registration_open };
  }
}
