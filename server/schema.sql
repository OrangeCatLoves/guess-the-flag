-- GuessTheFlag Database Schema
-- Safe to run on a brand-new database AND on an existing one: every statement is idempotent.
--   psql "$DATABASE_URL" -f schema.sql
-- (or let scripts/copy-db.js run it for you when moving to a new database)

-- Users table: stores registered user accounts
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    duel_victories INTEGER DEFAULT 0,
    duel_games_played INTEGER DEFAULT 0,
    best_solo_score FLOAT DEFAULT 0,
    last_best_solo_score FLOAT DEFAULT 0,
    best_blindfold_score FLOAT DEFAULT 0,
    last_best_blindfold_score FLOAT DEFAULT 0,
    best_territories_score FLOAT DEFAULT 0,
    last_best_territories_score FLOAT DEFAULT 0,
    best_japan_score FLOAT DEFAULT 0,
    last_best_japan_score FLOAT DEFAULT 0,
    best_us_states_score FLOAT DEFAULT 0,
    last_best_us_states_score FLOAT DEFAULT 0,
    best_european_score FLOAT DEFAULT 0,
    last_best_european_score FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Sessions table: stores game session data (primarily for duel mode)
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY,
    flag_code VARCHAR(100),
    flag_codes JSONB,
    started_at TIMESTAMP DEFAULT NOW(),
    ended_at TIMESTAMP,
    hints_used INTEGER DEFAULT 0,
    correct BOOLEAN,
    score FLOAT
);

-- ============================================================================
-- Upgrade steps for databases created before the current column names.
-- These do nothing on a new database.
-- ============================================================================

-- Rename the old column names, but only where the old name still exists
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN SELECT * FROM (VALUES
      ('duelvictories', 'duel_victories'),
      ('bestsoloscore', 'best_solo_score'),
      ('lastbestsoloscore', 'last_best_solo_score'),
      ('bestblindfoldscore', 'best_blindfold_score'),
      ('lastbestblindfoldscore', 'last_best_blindfold_score')
    ) AS t(old_name, new_name)
  LOOP
    IF EXISTS (SELECT 1 FROM information_schema.columns
                WHERE table_schema = current_schema() AND table_name = 'users' AND column_name = r.old_name)
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns
                WHERE table_schema = current_schema() AND table_name = 'users' AND column_name = r.new_name) THEN
      EXECUTE format('ALTER TABLE users RENAME COLUMN %I TO %I', r.old_name, r.new_name);
    END IF;
  END LOOP;
END $$;

-- Columns added after the first release
ALTER TABLE users ADD COLUMN IF NOT EXISTS duel_games_played INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_territories_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_territories_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_japan_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_japan_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_us_states_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_us_states_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_european_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_european_score FLOAT DEFAULT 0;

-- Drop the old index names (created before the columns were renamed)
DROP INDEX IF EXISTS idx_users_bestsoloscore;
DROP INDEX IF EXISTS idx_users_bestblindfoldscore;
DROP INDEX IF EXISTS idx_users_duelvictories;

-- Indexes for better query performance (created last, after any renames above)
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_best_solo_score ON users(best_solo_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_blindfold_score ON users(best_blindfold_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_territories_score ON users(best_territories_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_japan_score ON users(best_japan_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_us_states_score ON users(best_us_states_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_european_score ON users(best_european_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_duel_victories ON users(duel_victories DESC);

-- One-time backfill for the win-rate column: assume existing players won all their recorded games.
-- Harmless on later runs, because games_played is incremented together with victories.
UPDATE users SET duel_games_played = duel_victories WHERE duel_games_played = 0 AND duel_victories > 0;
