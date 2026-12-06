CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_code TEXT NOT NULL UNIQUE,
  team_name TEXT NOT NULL,
  track_id TEXT NOT NULL CHECK (track_id IN ('game-dev', 'ai-in-games', 'web3-gaming', 'open-innovation')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  primary_college_id TEXT NOT NULL,
  college_name TEXT NOT NULL,
  branch TEXT NOT NULL,
  year_of_study SMALLINT NOT NULL CHECK (year_of_study BETWEEN 1 AND 8),
  whatsapp_number TEXT NOT NULL,
  email TEXT NOT NULL,
  is_lead BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT participants_college_id_unique UNIQUE (primary_college_id),
  CONSTRAINT participants_whatsapp_unique UNIQUE (whatsapp_number)
);

CREATE UNIQUE INDEX IF NOT EXISTS one_lead_per_team_idx
  ON participants (team_id) WHERE is_lead;

CREATE INDEX IF NOT EXISTS teams_created_at_idx ON teams (created_at DESC);
CREATE INDEX IF NOT EXISTS participants_team_id_idx ON participants (team_id);
