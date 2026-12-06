ALTER TABLE teams ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled'));

CREATE TABLE IF NOT EXISTS event_settings (
  id SMALLINT PRIMARY KEY CHECK (id = 1),
  registration_open BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO event_settings (id, registration_open)
VALUES (1, false)
ON CONFLICT (id) DO NOTHING;
