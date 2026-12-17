CREATE TABLE IF NOT EXISTS circuits (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  laps INT NOT NULL CHECK (laps > 0),
  base_lap REAL NOT NULL CHECK (base_lap > 0),
  pit_loss REAL NOT NULL CHECK (pit_loss > 0),
  deg REAL NOT NULL DEFAULT 1 CHECK (deg > 0),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS scenarios (
  id SERIAL PRIMARY KEY,
  owner TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  circuit_id INT REFERENCES circuits(id) ON DELETE SET NULL,
  tags TEXT[] DEFAULT '{}',
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS simulation_runs (
  id SERIAL PRIMARY KEY,
  scenario_id INT REFERENCES scenarios(id) ON DELETE CASCADE,
  result JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_scenarios_name ON scenarios(name);
CREATE INDEX IF NOT EXISTS idx_scenarios_owner ON scenarios(owner);
CREATE INDEX IF NOT EXISTS idx_runs_scenario ON simulation_runs(scenario_id);
CREATE OR REPLACE FUNCTION touch_updated_at() RETURNS trigger AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS scenarios_touch ON scenarios;
CREATE TRIGGER scenarios_touch BEFORE UPDATE ON scenarios FOR EACH ROW EXECUTE FUNCTION touch_updated_at();
DROP TRIGGER IF EXISTS circuits_touch ON circuits;
CREATE TRIGGER circuits_touch BEFORE UPDATE ON circuits FOR EACH ROW EXECUTE FUNCTION touch_updated_at();
