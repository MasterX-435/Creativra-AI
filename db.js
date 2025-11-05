import sqlite3 from "sqlite3";
import { open } from "sqlite";

export default await open({
  filename: "./creativra.db",
  driver: sqlite3.Database,
});
// inside server.js (after imports)
await db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT,
  subscription_status TEXT DEFAULT 'trial',
  trial_end DATE
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  caption TEXT,
  scheduled_time TEXT,
  status TEXT DEFAULT 'pending'
);
`);
