-- DRENCHMATE PostgreSQL / Supabase Schema
-- Seed knowledge graph and user-facing data

-- Seeds and spices catalog
CREATE TABLE IF NOT EXISTS seeds (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('indian_spice', 'global_superfood')),
  soaking_time_min INTEGER NOT NULL,
  soaking_time_max INTEGER NOT NULL,
  soaking_time_unit TEXT NOT NULL CHECK (soaking_time_unit IN ('minutes', 'hours')),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed benefits (many-to-many via junction)
CREATE TABLE IF NOT EXISTS seed_benefits (
  seed_id TEXT REFERENCES seeds(id) ON DELETE CASCADE,
  benefit TEXT NOT NULL,
  PRIMARY KEY (seed_id, benefit)
);

-- Seed pairings (which seeds go well together)
CREATE TABLE IF NOT EXISTS seed_pairings (
  seed_id TEXT REFERENCES seeds(id) ON DELETE CASCADE,
  pairing_seed_id TEXT REFERENCES seeds(id) ON DELETE CASCADE,
  PRIMARY KEY (seed_id, pairing_seed_id)
);

-- Goal-based pairing recipes (e.g. Gut Health → Fenugreek + Cumin + Fennel)
CREATE TABLE IF NOT EXISTS goal_pairings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id TEXT NOT NULL,
  recipe_name TEXT NOT NULL,
  description TEXT,
  seed_ids TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Health goal daily recommendations
CREATE TABLE IF NOT EXISTS health_recommendations (
  goal_id TEXT PRIMARY KEY,
  recipe_name TEXT NOT NULL,
  description TEXT NOT NULL,
  seed_ids TEXT[] NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Optional: user demo / analytics (for investor demo tracking)
CREATE TABLE IF NOT EXISTS demo_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_goal_pairings_goal ON goal_pairings(goal_id);
CREATE INDEX IF NOT EXISTS idx_demo_events_created ON demo_events(created_at);

-- Seed initial data (example rows; full dataset in application seed file)
INSERT INTO seeds (id, name, category, soaking_time_min, soaking_time_max, soaking_time_unit, description) VALUES
  ('almond', 'Almond', 'global_superfood', 8, 8, 'hours', 'Soaking activates enzymes and reduces phytic acid.'),
  ('chia', 'Chia', 'global_superfood', 20, 30, 'minutes', 'Short soak creates gel; enhances omega-3 bioavailability.'),
  ('fenugreek', 'Fenugreek', 'indian_spice', 6, 8, 'hours', 'Longer soaking reduces bitterness and activates enzymes.')
ON CONFLICT (id) DO NOTHING;
