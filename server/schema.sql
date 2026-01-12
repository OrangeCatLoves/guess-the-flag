-- GuessTheFlag Database Schema
-- Run this file in your PostgreSQL database to create the required tables

-- Users table: stores registered user accounts
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    duelvictories INTEGER DEFAULT 0,
    bestsoloscore FLOAT DEFAULT 0,
    lastbestsoloscore FLOAT DEFAULT 0,
    bestblindfoldscore FLOAT DEFAULT 0,
    lastbestblindfoldscore FLOAT DEFAULT 0,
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
CREATE INDEX IF NOT EXISTS idx_users_bestsoloscore ON users(bestsoloscore DESC);
CREATE INDEX IF NOT EXISTS idx_users_bestblindfoldscore ON users(bestblindfoldscore DESC);
CREATE INDEX IF NOT EXISTS idx_users_duelvictories ON users(duelvictories DESC);

-- Migration: Add blindfold columns to existing users table (run if table already exists)
ALTER TABLE users ADD COLUMN IF NOT EXISTS bestblindfoldscore FLOAT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS lastbestblindfoldscore FLOAT DEFAULT 0;