import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';

const dbPath = path.resolve(process.cwd(), 'server', 'data', 'app.db');
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbInstance = new Database(dbPath);
dbInstance.pragma('journal_mode = WAL');

dbInstance.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rollNumber TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    passwordHash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('admin','student')),
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS equipment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    quantity INTEGER NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'available' CHECK(status IN ('available','damaged','unavailable')),
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    equipmentId INTEGER NOT NULL,
    slotDate TEXT NOT NULL,
    startTime TEXT NOT NULL,
    endTime TEXT NOT NULL,
    studentRollNumber TEXT,
    requestStatus TEXT NOT NULL DEFAULT 'open',
    status TEXT NOT NULL DEFAULT 'booked' CHECK(status IN ('booked','cancelled','completed')),
    notes TEXT,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(equipmentId) REFERENCES equipment(id)
  );

  CREATE TABLE IF NOT EXISTS issues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    equipmentId INTEGER NOT NULL,
    reportedByRollNumber TEXT NOT NULL,
    description TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'medium' CHECK(severity IN ('low','medium','high')),
    status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','in-progress','resolved')),
    adminComment TEXT,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    resolvedAt TEXT,
    FOREIGN KEY(equipmentId) REFERENCES equipment(id)
  );

  CREATE TABLE IF NOT EXISTS email_otps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    code TEXT NOT NULL,
    used INTEGER NOT NULL DEFAULT 0,
    expiresAt TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const bookingColumns = dbInstance.prepare('PRAGMA table_info(bookings)').all();
if (!bookingColumns.some((column: any) => column.name === 'requestStatus')) {
  dbInstance.prepare(`ALTER TABLE bookings ADD COLUMN requestStatus TEXT NOT NULL DEFAULT 'open'`).run();
}

const adminSeed = dbInstance.prepare('SELECT id FROM users WHERE rollNumber = ?').get('ADMIN');
if (!adminSeed) {
  const passwordHash = bcrypt.hashSync('admin123', 10);
  dbInstance.prepare(`
    INSERT INTO users (rollNumber, name, email, passwordHash, role)
    VALUES (?, ?, ?, ?, ?)
  `).run('ADMIN', 'System Admin', 'admin@culturals.local', passwordHash, 'admin');
}

export const db = dbInstance;
export default dbInstance;
