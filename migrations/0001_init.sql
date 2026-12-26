-- Ikio portfolio D1 schema
-- Apply locally:  npm run db:migrate:local
-- Apply remotely: npm run db:migrate:remote

CREATE TABLE IF NOT EXISTS projects (
  slug TEXT PRIMARY KEY,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL,
  summary TEXT NOT NULL,
  stack_json TEXT NOT NULL,
  url TEXT,
  repo_url TEXT,
  detail_path TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL DEFAULT 'general',
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS page_views (
  slug TEXT PRIMARY KEY,
  views INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed the four real portfolio projects
INSERT OR REPLACE INTO projects (
  slug, number, title, subtitle, category, status, summary, stack_json, url, repo_url, detail_path, sort_order
) VALUES
  (
    'hunchfall',
    '01',
    'HUNCHFALL',
    '2026 · AI agent',
    'AI agent',
    'Paper-only',
    'Autonomous Polymarket paper-trading agent. Paper-only — real money never touched.',
    '["Polymarket CLOB","AI agent","Paper-only"]',
    NULL,
    NULL,
    '/projects/hunchfall.html',
    1
  ),
  (
    'kavach',
    '02',
    'KAVACH',
    'SIH 2026 · Python',
    'SIH 2026',
    'In build',
    'Fail-closed AI decision-assist for border document verification: Officers decide; the AI assists.',
    '["Python","FastAPI","RapidOCR","OpenCV","ICAO / MRZ"]',
    NULL,
    'https://github.com/ikio-nen/sih26188-kavach',
    '/projects/kavach.html',
    2
  ),
  (
    'solhustle',
    '03',
    'Solhustle',
    '2026 · Solana',
    'Solana',
    'Live',
    'Solana freelance escrow: post the job, lock the money, ship the work, get paid.',
    '["Solana","Escrow","SOL settlement"]',
    'https://solhustle.xyz',
    'https://github.com/ikio-nen/Solhustle',
    '/projects/solhustle.html',
    3
  ),
  (
    'kaizo',
    '04',
    'Kaizo',
    'Est. 2024 · Studio',
    'Studio',
    'Active',
    'Video editing studio (est. 2024). Showreels, event aftermovies, edits that make demos look expensive.',
    '["Motion graphics","Title design","Event aftermovies"]',
    NULL,
    'https://github.com/ikio-nen/kaizo',
    '/projects/kaizo.html',
    4
  );
