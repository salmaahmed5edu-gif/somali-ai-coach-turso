-- Somali AI Resume & Interview Coach — Turso (libSQL / SQLite) schema
-- Idempotent: safe to run more than once.

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_login_at TEXT
);

-- One row per user: wizard settings + preferences
CREATE TABLE IF NOT EXISTS user_profiles (
  user_id          INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  goal             TEXT    NOT NULL DEFAULT 'Improve my interview skills overall',
  interview_type   TEXT    NOT NULL DEFAULT 'Standard Interview',
  timeline         TEXT    NOT NULL DEFAULT 'Interview in 2–4 weeks',
  role             TEXT    NOT NULL DEFAULT 'it' CHECK (role IN ('it','dev','fin','custom')),
  lang             TEXT    NOT NULL DEFAULT 'both' CHECK (lang IN ('both','en','so')),
  bilingual        INTEGER NOT NULL DEFAULT 1 CHECK (bilingual IN (0,1)),
  save_progress    INTEGER NOT NULL DEFAULT 1 CHECK (save_progress IN (0,1)),
  wizard_completed INTEGER NOT NULL DEFAULT 0 CHECK (wizard_completed IN (0,1)),
  updated_at       TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- History of CV analyses (latest row is restored on login)
CREATE TABLE IF NOT EXISTS cv_reports (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role        TEXT    NOT NULL CHECK (role IN ('it','dev','fin','custom')),
  custom_role TEXT,
  cv_text     TEXT    NOT NULL,
  score       INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100),
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_cv_reports_user_created ON cv_reports (user_id, id DESC);

-- Practice checklist: item_idx matches the CHECKLIST array index in script.js
CREATE TABLE IF NOT EXISTS checklist_items (
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_idx   INTEGER NOT NULL CHECK (item_idx >= 0),
  checked    INTEGER NOT NULL DEFAULT 0 CHECK (checked IN (0,1)),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, item_idx)
);
