CREATE TABLE IF NOT EXISTS clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  clicked_at TEXT NOT NULL,
  user_agent TEXT,
  country TEXT,
  referer TEXT
);
CREATE INDEX IF NOT EXISTS idx_clicks_code ON clicks(code);
