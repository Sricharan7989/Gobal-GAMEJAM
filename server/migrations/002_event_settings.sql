ALTER TABLE teams ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled'));

CREATE TABLE IF NOT EXISTS event_settings (
  id SMALLINT PRIMARY KEY CHECK (id = 1),
  registration_open BOOLEAN NOT NULL DEFAULT false,
  max_teams INTEGER CHECK (max_teams IS NULL OR max_teams > 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO event_settings (id, registration_open, max_teams)
VALUES (1, false, NULL)
ON CONFLICT (id) DO NOTHING;
