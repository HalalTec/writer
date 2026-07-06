const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const DB_PATH = process.env.REFERRER_DB_PATH || path.join(__dirname, "..", "data", "referrers.sqlite");
const REFERRER_BASE_URL = process.env.REFERRER_BASE_URL || "https://professional-leverage/referrer";

let dbPromise;
let writeQueue = Promise.resolve();

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getNow() {
  return new Date().toISOString();
}

function generateReferrerCode() {
  return crypto.randomBytes(5).toString("base64url").toUpperCase();
}

async function getDatabase() {
  if (!dbPromise) {
    dbPromise = initializeDatabase();
  }

  return dbPromise;
}

async function initializeDatabase() {
  const wasmDir = path.dirname(require.resolve("sql.js/dist/sql-wasm.wasm"));
  const SQL = await initSqlJs({
    locateFile: (file) => path.join(wasmDir, file),
  });

  const existingDatabase = fs.existsSync(DB_PATH) ? fs.readFileSync(DB_PATH) : null;
  const db = existingDatabase ? new SQL.Database(existingDatabase) : new SQL.Database();

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS referrer_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      code TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_referrer_codes_code ON referrer_codes(code);
  `);

  persistDatabase(db);
  return db;
}

function persistDatabase(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, Buffer.from(db.export()));
  fs.renameSync(tempPath, DB_PATH);
}

function getUserByEmail(db, email) {
  const result = db.exec("SELECT id, email FROM users WHERE email = ? LIMIT 1", [email]);
  const row = result[0]?.values?.[0];

  return row ? { id: row[0], email: row[1] } : null;
}

function createUser(db, email) {
  const now = getNow();
  db.run("INSERT INTO users (email, created_at, updated_at) VALUES (?, ?, ?)", [email, now, now]);

  return getUserByEmail(db, email);
}

function getCodeByUserId(db, userId) {
  const result = db.exec("SELECT code FROM referrer_codes WHERE user_id = ? LIMIT 1", [userId]);
  return result[0]?.values?.[0]?.[0] || null;
}

function codeExists(db, code) {
  const result = db.exec("SELECT 1 FROM referrer_codes WHERE code = ? LIMIT 1", [code]);
  return Boolean(result[0]?.values?.length);
}

function createCode(db, userId) {
  const now = getNow();
  let code = generateReferrerCode();

  while (codeExists(db, code)) {
    code = generateReferrerCode();
  }

  db.run("INSERT INTO referrer_codes (user_id, code, created_at, updated_at) VALUES (?, ?, ?, ?)", [
    userId,
    code,
    now,
    now,
  ]);

  return code;
}

function buildReferrerUrl(code) {
  const url = new URL(REFERRER_BASE_URL);
  url.searchParams.set("code", code);
  return url.toString();
}

async function getOrCreateReferrer(email) {
  const db = await getDatabase();

  const operation = writeQueue.then(() => {
    const normalizedEmail = normalizeEmail(email);
    let user = getUserByEmail(db, normalizedEmail);

    if (!user) {
      user = createUser(db, normalizedEmail);
    }

    let code = getCodeByUserId(db, user.id);

    if (!code) {
      code = createCode(db, user.id);
    }

    persistDatabase(db);

    return {
      email: user.email,
      code,
      url: buildReferrerUrl(code),
    };
  });

  writeQueue = operation.catch(() => {});
  return operation;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const email = normalizeEmail(req.body?.email);

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }

  try {
    const referrer = await getOrCreateReferrer(email);
    return res.status(200).json(referrer);
  } catch (error) {
    console.error("Referrer link error:", error);
    return res.status(500).json({ error: "Could not create referrer link." });
  }
};
