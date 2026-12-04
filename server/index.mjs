import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'server', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

// Load .env keys cleanly if present
function loadEnvFile() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnvFile();

const PORT = Number(process.env.API_PORT || 4000);
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();
const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_KEY = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim();

const db = new DatabaseSync(path.join(DATA_DIR, 'atoai.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    role TEXT NOT NULL CHECK (role IN ('SCHOOL_STUDENT', 'UNIVERSITY_STUDENT', 'FACULTY')),
    username TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    account_status TEXT NOT NULL DEFAULT 'ACTIVE',
    school_name TEXT DEFAULT '',
    class_grade TEXT DEFAULT '',
    student_roll_no TEXT DEFAULT '',
    preferred_language TEXT DEFAULT 'Telugu',
    university_name TEXT DEFAULT '',
    registration_no TEXT DEFAULT '',
    department TEXT DEFAULT '',
    degree_course TEXT DEFAULT '',
    academic_year TEXT DEFAULT '',
    semester TEXT DEFAULT '',
    faculty_id TEXT DEFAULT '',
    designation TEXT DEFAULT '',
    specialization TEXT DEFAULT '',
    recovery_code_hash TEXT NOT NULL DEFAULT '',
    failed_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    UNIQUE (role, username)
  );

  CREATE TABLE IF NOT EXISTS auth_sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    role TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS coding_submissions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    language TEXT NOT NULL,
    code TEXT NOT NULL,
    output TEXT NOT NULL,
    passed INTEGER NOT NULL DEFAULT 1,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS app_kv (
    k TEXT PRIMARY KEY,
    v TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );
`);

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
  const [salt, hex] = String(stored || '').split(':');
  if (!salt || !hex) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(hex, 'hex');
  if (candidate.length !== original.length) return false;
  return crypto.timingSafeEqual(candidate, original);
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function toSafeUser(row) {
  if (!row) return null;
  return {
    userId: row.id,
    role: row.role,
    username: row.username,
    fullName: row.full_name,
    accountStatus: row.account_status,
    schoolName: row.school_name || '',
    classGrade: row.class_grade || '',
    rollNumber: row.student_roll_no || row.registration_no || row.faculty_id || '',
    preferredLanguage: row.preferred_language || 'Telugu',
    universityName: row.university_name || '',
    registrationNo: row.registration_no || '',
    department: row.department || '',
    degreeCourse: row.degree_course || '',
    academicYear: row.academic_year || '',
    semester: row.semester || '',
    facultyId: row.faculty_id || '',
    designation: row.designation || '',
    specialization: row.specialization || '',
    institution: row.school_name || row.university_name || row.faculty_id || '',
    academicLevel: row.class_grade || row.degree_course || row.department || '',
    createdAtMillis: row.created_at,
  };
}

// Optional non-blocking mirror to Supabase PostgREST when configured in .env
async function syncUserToSupabase(row) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/users`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        id: row.id,
        role: row.role,
        username: row.username,
        password_hash: row.password_hash,
        full_name: row.full_name,
        account_status: row.account_status,
        school_name: row.school_name,
        class_grade: row.class_grade,
        student_roll_no: row.student_roll_no,
        preferred_language: row.preferred_language,
        university_name: row.university_name,
        registration_no: row.registration_no,
        department: row.department,
        degree_course: row.degree_course,
        academic_year: row.academic_year,
        semester: row.semester,
        faculty_id: row.faculty_id,
        designation: row.designation,
        specialization: row.specialization,
        recovery_code_hash: row.recovery_code_hash,
      }),
    });
  } catch {
    // Offline fallback stays active locally
  }
}

// Seed default demo users across the 3 independent portals
function seedDefaultUsers() {
  const upsertSeed = db.prepare(`
    INSERT OR IGNORE INTO users (
      id, role, username, password_hash, full_name, account_status,
      school_name, class_grade, student_roll_no, preferred_language,
      university_name, registration_no, department, degree_course, academic_year, semester,
      faculty_id, designation, specialization, recovery_code_hash, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const now = Date.now();
  upsertSeed.run(
    '00000000-0000-4000-8000-000000000001',
    'FACULTY',
    'admin',
    hashPassword('admin123'),
    'Faculty Admin',
    'ACTIVE',
    '', '', '', 'Indian English',
    'A to AI Institute', '', 'AI & Data Science', '', '', '',
    'FAC-ADMIN-01', 'Lead AI Educator', 'AI, ML & Python',
    sha256('REC-ADMIN-2026'),
    now
  );

  upsertSeed.run(
    '00000000-0000-4000-8000-000000000002',
    'SCHOOL_STUDENT',
    'aarav',
    hashPassword('school123'),
    'Aarav Kumar',
    'ACTIVE',
    'ZPHS High School', 'Class 9', 'SCH-101', 'Telugu',
    '', '', '', '', '', '',
    '', '', '',
    sha256('REC-AARAV-2026'),
    now
  );

  upsertSeed.run(
    '00000000-0000-4000-8000-000000000003',
    'UNIVERSITY_STUDENT',
    'diya',
    hashPassword('uni123'),
    'Diya Reddy',
    'ACTIVE',
    '', '', '', 'Indian English',
    'JNTU-GV Vizianagaram', '22VV1A0501', 'Computer Science', 'B.Tech CSE', '3rd Year', '5th Semester',
    '', '', '',
    sha256('REC-DIYA-2026'),
    now
  );
}
seedDefaultUsers();

function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const out = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function getSessionUser(req) {
  const cookies = parseCookies(req);
  const token = cookies.atoai_session;
  if (!token) return null;
  const session = db
    .prepare('SELECT * FROM auth_sessions WHERE token_hash = ? AND expires_at > ?')
    .get(sha256(token), Date.now());
  if (!session) return null;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(session.user_id);
  if (!user || user.account_status !== 'ACTIVE') return null;
  return { user, tokenHash: session.token_hash };
}

function createSessionCookie(res, user) {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  db.prepare(
    'INSERT INTO auth_sessions (token_hash, user_id, role, expires_at, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(sha256(rawToken), user.id, user.role, expiresAt, Date.now());

  res.setHeader(
    'Set-Cookie',
    `atoai_session=${encodeURIComponent(rawToken)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 3600}`
  );
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', 'atoai_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
    if (Buffer.concat(chunks).length > 1_000_000) throw new Error('Payload too large');
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  return text ? JSON.parse(text) : {};
}

// Block unsafe Python modules cleanly before spawning isolated python process
const BLOCKED_PY_PATTERN =
  /\b(import\s+(os|sys|subprocess|socket|http|urllib|shutil|pathlib|ctypes|importlib|multiprocessing)|from\s+(os|sys|subprocess|socket|http|urllib|shutil|pathlib|ctypes|importlib)\b|__import__|exec\s*\(|eval\s*\(|open\s*\()/i;

function runPythonSandbox(code, stdinText) {
  return new Promise((resolve) => {
    if (!code || !code.trim()) {
      resolve({ ok: false, stdout: '', stderr: 'Write some Python code before running.' });
      return;
    }
    if (BLOCKED_PY_PATTERN.test(code)) {
      resolve({
        ok: false,
        stdout: '',
        stderr: 'Security Sandbox: file/system/network imports are disabled in the student playground.',
      });
      return;
    }
    const child = execFile(
      'python',
      ['-I', '-c', code],
      { timeout: 2500, maxBuffer: 64 * 1024 },
      (err, stdout, stderr) => {
        if (err && err.killed) {
          resolve({
            ok: false,
            stdout: String(stdout || ''),
            stderr: 'Execution timed out after 2.5 seconds (check for an infinite loop!).',
          });
          return;
        }
        resolve({
          ok: !err,
          stdout: String(stdout || ''),
          stderr: String(stderr || (err ? err.message : '')),
        });
      }
    );
    if (child.stdin) {
      child.stdin.write(String(stdinText || ''));
      child.stdin.end();
    }
  });
}

// Isolated in-memory SQL sandbox per request (never touches production atoai.db!)
function runSqlSandbox(statementsText) {
  const memDb = new DatabaseSync(':memory:');
  try {
    memDb.exec(`
      CREATE TABLE books (
        book_id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        category TEXT NOT NULL,
        marks_recommended INTEGER DEFAULT 1
      );
      INSERT INTO books VALUES
        (1, 'My AI Journey Book', 'A2AI Team', 'AI Basics', 100),
        (2, 'Python for Young Coders', 'Rao Sir', 'Python', 92),
        (3, 'Data & SQL Adventures', 'Lakshmi Mam', 'SQL', 88),
        (4, 'Machine Learning Stories', 'Kiran Sir', 'ML', 95);

      CREATE TABLE students (
        student_id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        class_grade TEXT NOT NULL,
        marks INTEGER NOT NULL
      );
      INSERT INTO students VALUES
        (101, 'Aarav', 'Class 9', 94),
        (102, 'Sita', 'Class 9', 88),
        (103, 'Kiran', 'Class 8', 76),
        (104, 'Divya', 'Class 10', 97);
    `);

    const chunks = String(statementsText || '')
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);

    if (chunks.length === 0) {
      return { ok: false, error: 'Enter at least one SQL query (terminated cleanly with ;).' };
    }

    const results = [];
    for (const sql of chunks) {
      const upper = sql.toUpperCase();
      if (/^(SELECT|PRAGMA|EXPLAIN|WITH)\b/.test(upper)) {
        const rows = memDb.prepare(sql).all();
        const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
        results.push({ type: 'rows', sql, columns, rows });
      } else {
        const info = memDb.prepare(sql).run();
        results.push({
          type: 'exec',
          sql,
          changes: Number(info.changes || 0),
          message: `Executed cleanly (${info.changes ?? 0} row(s) affected).`,
        });
      }
    }
    return { ok: true, results };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'SQL syntax error.' };
  } finally {
    memDb.close();
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const method = req.method || 'GET';

  try {
    if (method === 'GET' && url.pathname === '/api/health') {
      sendJson(res, 200, {
        ok: true,
        database: SUPABASE_URL && SUPABASE_KEY ? 'supabase+sqlite' : 'sqlite',
        aiConfigured: Boolean(GEMINI_API_KEY),
        aiModel: GEMINI_MODEL,
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/auth/me') {
      const active = getSessionUser(req);
      sendJson(res, 200, { user: active ? toSafeUser(active.user) : null });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/register') {
      const body = await readBody(req);
      const role = String(body.role || '');
      const username = String(body.username || '').trim().toLowerCase();
      const password = String(body.password || '');
      const fullName = String(body.fullName || '').trim();

      if (!['SCHOOL_STUDENT', 'UNIVERSITY_STUDENT', 'FACULTY'].includes(role)) {
        sendJson(res, 400, { error: 'Invalid role selected.' });
        return;
      }
      if (!username || username.length < 3) {
        sendJson(res, 400, { error: 'Username must be at least 3 characters.' });
        return;
      }
      if (!password || password.length < 6) {
        sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
        return;
      }
      if (fullName.length < 2) {
        sendJson(res, 400, { error: 'Full Name is required.' });
        return;
      }

      const existing = db
        .prepare('SELECT id FROM users WHERE role = ? AND username = ?')
        .get(role, username);
      if (existing) {
        sendJson(res, 409, { error: 'That username is already registered in this portal.' });
        return;
      }

      const id = crypto.randomUUID();
      const recoveryCode = `REC-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const accountStatus = role === 'FACULTY' ? 'PENDING' : 'ACTIVE';
      const now = Date.now();

      db.prepare(`
        INSERT INTO users (
          id, role, username, password_hash, full_name, account_status,
          school_name, class_grade, student_roll_no, preferred_language,
          university_name, registration_no, department, degree_course, academic_year, semester,
          faculty_id, designation, specialization, recovery_code_hash, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        role,
        username,
        hashPassword(password),
        fullName,
        accountStatus,
        String(body.schoolName || ''),
        String(body.classGrade || ''),
        String(body.studentRollNo || ''),
        String(body.preferredLanguage || 'Telugu'),
        String(body.universityName || ''),
        String(body.registrationNo || ''),
        String(body.department || ''),
        String(body.degreeCourse || ''),
        String(body.academicYear || ''),
        String(body.semester || ''),
        String(body.facultyId || ''),
        String(body.designation || ''),
        String(body.specialization || ''),
        sha256(recoveryCode),
        now
      );

      const newUser = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
      void syncUserToSupabase(newUser);

      if (accountStatus === 'ACTIVE') {
        createSessionCookie(res, newUser);
      }

      sendJson(res, 201, {
        user: toSafeUser(newUser),
        pendingApproval: accountStatus === 'PENDING',
        recoveryCode,
      });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/login') {
      const body = await readBody(req);
      const role = String(body.role || '');
      const username = String(body.username || '').trim().toLowerCase();
      const password = String(body.password || '');

      const row = db
        .prepare('SELECT * FROM users WHERE role = ? AND username = ?')
        .get(role, username);
      if (!row) {
        sendJson(res, 401, { error: 'Invalid username or password for this role portal.' });
        return;
      }
      if (row.locked_until > Date.now()) {
        const secsLeft = Math.ceil((row.locked_until - Date.now()) / 1000);
        sendJson(res, 429, { error: `Too many failed attempts. Try again in ${secsLeft}s.` });
        return;
      }
      if (!verifyPassword(password, row.password_hash)) {
        const fails = Number(row.failed_attempts || 0) + 1;
        const lockUntil = fails >= 5 ? Date.now() + 60_000 : 0;
        db.prepare('UPDATE users SET failed_attempts = ?, locked_until = ? WHERE id = ?').run(
          fails >= 5 ? 0 : fails,
          lockUntil,
          row.id
        );
        sendJson(res, 401, { error: 'Invalid username or password for this role portal.' });
        return;
      }
      if (row.account_status === 'PENDING') {
        sendJson(res, 403, {
          error: 'Faculty account is pending verification/approval. Sign in with an approved Faculty Admin (e.g. admin) to approve it.',
        });
        return;
      }

      db.prepare('UPDATE users SET failed_attempts = 0, locked_until = 0 WHERE id = ?').run(row.id);
      createSessionCookie(res, row);
      sendJson(res, 200, { user: toSafeUser(row) });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/logout') {
      const cookies = parseCookies(req);
      if (cookies.atoai_session) {
        db.prepare('DELETE FROM auth_sessions WHERE token_hash = ?').run(sha256(cookies.atoai_session));
      }
      clearSessionCookie(res);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/recover') {
      const body = await readBody(req);
      const role = String(body.role || '');
      const username = String(body.username || '').trim().toLowerCase();
      const recoveryCode = String(body.recoveryCode || '').trim().toUpperCase();
      const newPassword = String(body.newPassword || '');

      if (newPassword.length < 6) {
        sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
        return;
      }
      const row = db
        .prepare('SELECT * FROM users WHERE role = ? AND username = ?')
        .get(role, username);
      if (!row || row.recovery_code_hash !== sha256(recoveryCode)) {
        sendJson(res, 403, { error: 'Invalid username, role, or recovery code.' });
        return;
      }
      db.prepare('UPDATE users SET password_hash = ?, failed_attempts = 0, locked_until = 0 WHERE id = ?').run(
        hashPassword(newPassword),
        row.id
      );
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/change-password') {
      const active = getSessionUser(req);
      if (!active) {
        sendJson(res, 401, { error: 'Authentication required.' });
        return;
      }
      const body = await readBody(req);
      if (!verifyPassword(String(body.currentPassword || ''), active.user.password_hash)) {
        sendJson(res, 403, { error: 'Current password is incorrect.' });
        return;
      }
      if (String(body.newPassword || '').length < 6) {
        sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
        return;
      }
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(
        hashPassword(String(body.newPassword)),
        active.user.id
      );
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/faculty/pending') {
      const active = getSessionUser(req);
      if (!active || active.user.role !== 'FACULTY') {
        sendJson(res, 403, { error: 'Faculty access required.' });
        return;
      }
      const pending = db
        .prepare("SELECT * FROM users WHERE role = 'FACULTY' AND account_status = 'PENDING'")
        .all()
        .map(toSafeUser);
      sendJson(res, 200, { pending });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/faculty/approve') {
      const active = getSessionUser(req);
      if (!active || active.user.role !== 'FACULTY') {
        sendJson(res, 403, { error: 'Faculty access required.' });
        return;
      }
      const body = await readBody(req);
      db.prepare("UPDATE users SET account_status = 'ACTIVE' WHERE id = ? AND role = 'FACULTY'").run(
        String(body.userId || '')
      );
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/sandbox/python') {
      const body = await readBody(req);
      const result = await runPythonSandbox(String(body.code || ''), String(body.stdin || ''));
      const active = getSessionUser(req);
      if (active) {
        db.prepare(
          'INSERT INTO coding_submissions (id, user_id, language, code, output, passed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).run(
          crypto.randomUUID(),
          active.user.id,
          'python',
          String(body.code || ''),
          result.ok ? result.stdout : result.stderr,
          result.ok ? 1 : 0,
          Date.now()
        );
      }
      sendJson(res, 200, result);
      return;
    }

    if (method === 'POST' && url.pathname === '/api/sandbox/sql') {
      const body = await readBody(req);
      const result = runSqlSandbox(String(body.sql || ''));
      const active = getSessionUser(req);
      if (active) {
        db.prepare(
          'INSERT INTO coding_submissions (id, user_id, language, code, output, passed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).run(
          crypto.randomUUID(),
          active.user.id,
          'sql',
          String(body.sql || ''),
          JSON.stringify(result).slice(0, 2000),
          result.ok ? 1 : 0,
          Date.now()
        );
      }
      sendJson(res, 200, result);
      return;
    }

    if (method === 'GET' && url.pathname === '/api/state') {
      const row = db.prepare("SELECT v FROM app_kv WHERE k = 'db_blob'").get();
      sendJson(res, 200, { data: row ? JSON.parse(row.v) : null });
      return;
    }

    if (method === 'PUT' && url.pathname === '/api/state') {
      const body = await readBody(req);
      db.prepare('INSERT OR REPLACE INTO app_kv (k, v, updated_at) VALUES (?, ?, ?)').run(
        'db_blob',
        JSON.stringify(body.data || {}),
        Date.now()
      );
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/tts') {
      const text = (url.searchParams.get('text') || '').trim().slice(0, 200);
      const rawLang = (url.searchParams.get('lang') || 'te').trim();
      const tl = rawLang === 'en-IN' ? 'en-IN' : rawLang === 'hi-IN' ? 'hi' : 'te';
      if (!text) {
        res.writeHead(400);
        res.end();
        return;
      }
      const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
        tl
      )}&q=${encodeURIComponent(text)}`;
      const upstream = await fetch(ttsUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          Referer: 'https://translate.google.com/',
        },
      });
      if (!upstream.ok) {
        sendJson(res, 502, { error: 'TTS upstream unavailable' });
        return;
      }
      const audioBuf = Buffer.from(await upstream.arrayBuffer());
      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(audioBuf.length),
        'Cache-Control': 'public, max-age=3600',
      });
      res.end(audioBuf);
      return;
    }

    if (method === 'POST' && url.pathname === '/api/ai/chat') {
      if (!GEMINI_API_KEY) {
        sendJson(res, 503, { error: 'GEMINI_API_KEY is not configured on the backend server.' });
        return;
      }
      const body = await readBody(req);
      const userPrompt = String(body.userPrompt || '').trim();
      const role = String(body.role || 'SCHOOL_STUDENT');
      const courseContext = String(body.courseOrLessonContext || '').trim();
      const documentTitle = String(body.documentTitle || '').trim();
      const documentExcerpts = String(body.documentExcerpts || '').trim();
      const history = Array.isArray(body.history) ? body.history : [];

      if (!userPrompt) {
        sendJson(res, 400, { error: 'Prompt message cannot be empty.' });
        return;
      }

      const roleDirective =
        role === 'SCHOOL_STUDENT'
          ? "You are 'Ask A to AI', a warm, polite, encouraging tutor for an Indian School Student (Classes 6-10). Explain concepts in simple, friendly everyday language with relatable examples, and support English, Telugu, or Hindi if asked."
          : role === 'UNIVERSITY_STUDENT'
            ? "You are 'Ask A to AI', a polite, sharp academic tutor for a University Student. Give clear, rigorous explanations with formulas, complexity notes, and clean code when relevant."
            : "You are 'Ask A to AI', a polite pedagogical assistant for a Faculty Member. Help draft structured lessons, activities, rubrics, and assessments clearly.";

      const conversationRules = [
        roleDirective,
        'CONVERSATION STYLE:',
        '- Always be warm, polite, natural, and respectful.',
        '- If the user greets you or chats casually (e.g., "hi", "hello", "hlo", "hey", "how are you", "thanks", "good morning", "bye"), reply politely and conversationally in 1-3 friendly sentences and ask how you can help today. Never force numbered textbook bullets onto casual greetings.',
        '- For study, coding, AI, math, or general knowledge questions, answer clearly, accurately, and directly in the right level of detail for the user.',
      ];

      if (courseContext) {
        conversationRules.push(`ACTIVE COURSE/LESSON CONTEXT:\n${courseContext}`);
      }
      if (documentTitle && documentExcerpts) {
        conversationRules.push(
          `GROUNDED STUDY DOCUMENT ("${documentTitle}"):\n${documentExcerpts}\nGROUNDING INSTRUCTION: When the user asks a study question while this document is active, ground your factual answer in the excerpts above. If a detail is missing from the document, say so politely. For simple greetings like "hi", still respond warmly and offer to help with "${documentTitle}".`
        );
      }

      const contents = [];
      for (const item of history.slice(-10)) {
        const text = String(item?.text || '').trim();
        if (!text) continue;
        contents.push({
          role: item?.sender === 'USER' ? 'user' : 'model',
          parts: [{ text: text.slice(0, 1500) }],
        });
      }
      contents.push({ role: 'user', parts: [{ text: userPrompt }] });

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(GEMINI_API_KEY)}`;

      const upstream = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: conversationRules.join('\n\n') }] },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1536,
          },
        }),
      });

      if (!upstream.ok || !upstream.body) {
        const errText = await upstream.text().catch(() => '');
        sendJson(res, upstream.status || 502, {
          error: `Gemini API error (${upstream.status}): ${errText.slice(0, 260)}`,
        });
        return;
      }

      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      });

      const reader = upstream.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || '';
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const parsed = JSON.parse(payload);
            const parts = parsed?.candidates?.[0]?.content?.parts || [];
            const delta = parts.map((p) => p?.text || '').join('');
            if (delta) {
              res.write(`data: ${JSON.stringify({ text: delta })}\n\n`);
            }
          } catch {
            // Skip incomplete SSE chunk
          }
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
      return;
    }

    if (method === 'POST' && url.pathname === '/api/ai/exam-draft') {
      if (!GEMINI_API_KEY) {
        sendJson(res, 503, { error: 'GEMINI_API_KEY not configured.' });
        return;
      }
      const body = await readBody(req);
      const topic = String(body.topic || 'AI Fundamentals').trim();
      const courseLevel = String(body.courseLevel || 'School').trim();
      const questionCount = Math.max(1, Math.min(15, Number(body.questionCount || 5)));

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

      const upstream = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Generate exactly ${questionCount} exam questions on "${topic}" for "${courseLevel}" level. Return JSON with { "questions": [{ "prompt": string, "type": "MCQ"|"TRUE_FALSE"|"SHORT_ANSWER"|"DESCRIPTIVE", "options": string[], "correctIndex": number, "expectedText": string, "marks": number }] }.`,
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      });
      if (!upstream.ok) {
        sendJson(res, 502, { error: 'Failed to generate exam questions.' });
        return;
      }
      const data = await upstream.json();
      const raw = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}')
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      sendJson(res, 200, JSON.parse(raw || '{}'));
      return;
    }

    if (method === 'POST' && url.pathname === '/api/ai/lesson-draft') {
      if (!GEMINI_API_KEY) {
        sendJson(res, 503, { error: 'GEMINI_API_KEY not configured.' });
        return;
      }
      const body = await readBody(req);
      const courseTitle = String(body.courseTitle || 'AI Course').trim();
      const lessonTopic = String(body.lessonTopic || 'Introduction').trim();
      const academicLevel = String(body.academicLevel || 'School').trim();

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

      const upstream = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Create a lesson draft for "${courseTitle}" (${academicLevel}) on "${lessonTopic}". Return JSON with { "summary": string, "content": string, "simpleAnalogies": string, "codeSnippet": string, "activityPrompt": string, "quizQuestion": string, "quizOptions": string[], "quizCorrectIndex": number }.`,
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      });
      if (!upstream.ok) {
        sendJson(res, 502, { error: 'Failed to generate lesson draft.' });
        return;
      }
      const data = await upstream.json();
      const raw = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}')
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      sendJson(res, 200, JSON.parse(raw || '{}'));
      return;
    }

    sendJson(res, 404, { error: 'API route not found.' });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal server error' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`A to AI API server listening on http://127.0.0.1:${PORT}`);
});
