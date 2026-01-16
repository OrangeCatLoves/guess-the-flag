-- GuessTheFlag Database Schema
-- Run this file in your PostgreSQL database to create the required tables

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

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_best_solo_score ON users(best_solo_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_blindfold_score ON users(best_blindfold_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_territories_score ON users(best_territories_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_japan_score ON users(best_japan_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_us_states_score ON users(best_us_states_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_european_score ON users(best_european_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_duel_victories ON users(duel_victories DESC);

-- ============================================================================
-- MIGRATION SCRIPT: Run this on your existing production database
-- ============================================================================

-- Rename existing columns to use underscores
ALTER TABLE users RENAME COLUMN duelvictories TO duel_victories;
ALTER TABLE users RENAME COLUMN bestsoloscore TO best_solo_score;
ALTER TABLE users RENAME COLUMN lastbestsoloscore TO last_best_solo_score;
ALTER TABLE users RENAME COLUMN bestblindfoldscore TO best_blindfold_score;
ALTER TABLE users RENAME COLUMN lastbestblindfoldscore TO last_best_blindfold_score;

-- Add new territories columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_territories_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_territories_score FLOAT DEFAULT 0;

-- Add new japan columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_japan_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_japan_score FLOAT DEFAULT 0;

-- Add new us-states columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_us_states_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_us_states_score FLOAT DEFAULT 0;

-- Add new european columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS best_european_score FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_best_european_score FLOAT DEFAULT 0;

-- Drop old indexes and create new ones with updated names
DROP INDEX IF EXISTS idx_users_bestsoloscore;
DROP INDEX IF EXISTS idx_users_bestblindfoldscore;
DROP INDEX IF EXISTS idx_users_duelvictories;

CREATE INDEX IF NOT EXISTS idx_users_best_solo_score ON users(best_solo_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_blindfold_score ON users(best_blindfold_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_territories_score ON users(best_territories_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_japan_score ON users(best_japan_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_us_states_score ON users(best_us_states_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_best_european_score ON users(best_european_score DESC);
CREATE INDEX IF NOT EXISTS idx_users_duel_victories ON users(duel_victories DESC);

-- Add duel_games_played column for win rate calculation in unified leaderboard
ALTER TABLE users ADD COLUMN IF NOT EXISTS duel_games_played INTEGER DEFAULT 0;

-- Set duel_games_played to match current victories for existing players
-- This assumes existing players won all their recorded games (gives them 100% win rate benefit)
UPDATE users SET duel_games_played = duel_victories WHERE duel_games_played = 0 AND duel_victories > 0;
