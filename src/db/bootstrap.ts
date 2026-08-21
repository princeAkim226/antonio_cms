export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS site_meta (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  version INTEGER NOT NULL,
  seeded INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS site_settings (
  id TEXT PRIMARY KEY NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  offices_json TEXT NOT NULL,
  socials_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS staff (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  office TEXT NOT NULL,
  photo TEXT NOT NULL,
  role_json TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  age INTEGER NOT NULL,
  position_json TEXT NOT NULL,
  nationality_json TEXT NOT NULL,
  bio_json TEXT NOT NULL,
  photo TEXT NOT NULL,
  sport TEXT NOT NULL,
  video_id TEXT,
  academy_group TEXT,
  is_talent INTEGER NOT NULL DEFAULT 0,
  is_contracted INTEGER NOT NULL DEFAULT 0,
  contract_year INTEGER,
  contract_years TEXT,
  salary TEXT,
  market_value TEXT,
  club TEXT,
  free_agent_group TEXT,
  remarks TEXT,
  published INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS partners (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  photo TEXT NOT NULL,
  document TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS gallery (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL,
  topic TEXT NOT NULL,
  title_json TEXT NOT NULL,
  image TEXT NOT NULL,
  video_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS camps (
  id TEXT PRIMARY KEY NOT NULL,
  upcoming INTEGER NOT NULL DEFAULT 0,
  title_json TEXT NOT NULL,
  place_json TEXT NOT NULL,
  dates_json TEXT NOT NULL,
  summary_json TEXT NOT NULL,
  image TEXT NOT NULL,
  video_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title_json TEXT NOT NULL,
  excerpt_json TEXT NOT NULL,
  body_json TEXT NOT NULL,
  cover TEXT NOT NULL,
  author TEXT NOT NULL,
  published INTEGER NOT NULL DEFAULT 0,
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

export const SCHEMA_VERSION = 2;
