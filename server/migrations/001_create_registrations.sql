CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  primary_college_id TEXT NOT NULL,
  college_name TEXT NOT NULL,
  course TEXT NOT NULL,
  year_of_study SMALLINT NOT NULL CHECK (year_of_study BETWEEN 1 AND 8),
  whatsapp_number TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  team_name TEXT,
  consented_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT registrations_primary_college_id_unique UNIQUE (primary_college_id),
  CONSTRAINT registrations_whatsapp_number_unique UNIQUE (whatsapp_number)
);

CREATE INDEX IF NOT EXISTS registrations_created_at_idx
  ON registrations (created_at DESC);
