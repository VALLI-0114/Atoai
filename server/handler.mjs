import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { SCHOOLS, SCHOOL_STUDENTS, getStudentsForSchool } from './schoolRosterPrivate.mjs';

const ROOT = process.cwd();
const IS_VERCEL = Boolean(process.env.VERCEL);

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
const SESSION_SECRET = (
  process.env.SESSION_SECRET ||
  process.env.SUPABASE_JWT_SECRET ||
  'atoai-dev-session-secret'
).trim();
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();
const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '')
  .trim()
  .replace(/\/+$/, '');
const SUPABASE_KEY = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim();

function assertSupabaseConfigured() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error('Supabase URL and Secret Key are not configured in environment variables.');
  }
}

async function sbFetch(restPath, options = {}) {
  assertSupabaseConfigured();
  const res = await fetch(`${SUPABASE_URL}/rest/v1${restPath}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  return { ok: res.ok, status: res.status, data: json, raw: text };
}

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

const ROLE_USER_TABLES = {
  SCHOOL_STUDENT: 'school_students',
  INTERMEDIATE_STUDENT: 'intermediate_students',
  DEGREE_STUDENT: 'degree_students',
  UNIVERSITY_STUDENT: 'university_students',
  FACULTY: 'faculty_members',
  RESEARCHER: 'researchers',
  ADMIN: 'administrators',
};

function getRoleTable(role) {
  const tbl = ROLE_USER_TABLES[String(role || '')];
  if (!tbl) throw new Error('Unsupported role portal selected.');
  return tbl;
}

function signSessionUser(userId, role, safeProfile = null) {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payloadObj = safeProfile
    ? {
        uid: userId,
        role,
        exp,
        safe: {
          username: safeProfile.username,
          fullName: safeProfile.fullName,
          rollNumber: safeProfile.rollNumber,
          institution: safeProfile.institution,
          academicLevel: safeProfile.academicLevel,
          department: safeProfile.department,
          schoolCode: safeProfile.schoolCode,
        },
      }
    : { uid: userId, role, exp };
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySignedToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed.uid || !parsed.role || !parsed.exp || parsed.exp <= Date.now()) return null;
    return {
      uid: String(parsed.uid),
      role: String(parsed.role),
      safe: parsed.safe || null,
    };
  } catch {
    return null;
  }
}

function toSafeUser(row) {
  if (!row) return null;
  const inst =
    row.school_name || row.college_name || row.university_name || row.institution_name || row.admin_id || row.faculty_id || '';
  const level =
    row.class_grade ||
    row.class_year ||
    row.degree_course ||
    row.research_track ||
    row.department ||
    '';
  const roll =
    row.student_roll_no ||
    row.registration_no ||
    row.admin_id ||
    row.faculty_id ||
    row.researcher_id ||
    '';
  return {
    userId: row.id,
    role: row.role,
    username: row.username,
    fullName: row.full_name,
    accountStatus: row.account_status,
    schoolCode: row.school_code || '',
    schoolName: row.school_name || row.college_name || '',
    classGrade: row.class_grade || row.class_year || '',
    rollNumber: roll,
    preferredLanguage: row.preferred_language || 'Telugu',
    universityName: row.university_name || row.college_name || '',
    registrationNo: row.registration_no || '',
    department: row.department || row.stream_group || row.research_domain || '',
    degreeCourse: row.degree_course || row.stream_group || row.research_track || '',
    academicYear: row.academic_year || row.class_year || '',
    semester: row.semester || '',
    facultyId: row.admin_id || row.faculty_id || row.researcher_id || '',
    designation: row.designation || row.research_track || '',
    specialization: row.specialization || row.research_domain || '',
    institution: inst,
    academicLevel: level,
    createdAtMillis: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
  };
}

function defaultSeedsByRole() {
  const nowIso = new Date().toISOString();
  return {
    ADMIN: {
      id: '00000000-0000-4000-8000-000000000001',
      role: 'ADMIN',
      username: 'admin',
      password_hash: hashPassword('admin123'),
      full_name: 'Platform Administrator',
      account_status: 'ACTIVE',
      institution_name: 'A to AI Institute',
      admin_id: 'ADM-01',
      department: 'Platform Administration',
      designation: 'Lead Administrator',
      specialization: 'Curriculum, Schools & ExamFlow',
      preferred_language: 'Indian English',
      recovery_code_hash: sha256('REC-ADMIN-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
    FACULTY: {
      id: '00000000-0000-4000-8000-000000000007',
      role: 'FACULTY',
      username: 'faculty',
      password_hash: hashPassword('faculty123'),
      full_name: 'Prof. Anitha Rao',
      account_status: 'ACTIVE',
      institution_name: 'SITAM / KGBV FDP Center',
      faculty_id: 'FAC-101',
      department: 'AI & Computer Science',
      designation: 'Assistant Professor',
      specialization: 'Generative AI & Python',
      preferred_language: 'Indian English',
      recovery_code_hash: sha256('REC-FACULTY-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
    INTERMEDIATE_STUDENT: {
      id: '00000000-0000-4000-8000-000000000004',
      role: 'INTERMEDIATE_STUDENT',
      username: 'kiran',
      password_hash: hashPassword('inter123'),
      full_name: 'Kiran Sai',
      account_status: 'ACTIVE',
      college_name: 'AP Model Junior College',
      class_year: '2nd Year (Class 12)',
      stream_group: 'MPC',
      student_roll_no: 'INT-204',
      preferred_language: 'Telugu',
      recovery_code_hash: sha256('REC-KIRAN-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
    DEGREE_STUDENT: {
      id: '00000000-0000-4000-8000-000000000005',
      role: 'DEGREE_STUDENT',
      username: 'sneha',
      password_hash: hashPassword('degree123'),
      full_name: 'Sneha Varma',
      account_status: 'ACTIVE',
      college_name: 'Andhra Loyola Degree College',
      registration_no: 'DEG-24-309',
      department: 'Computer Applications',
      degree_course: 'B.Sc Computer Science',
      academic_year: '2nd Year',
      semester: '4th Semester',
      preferred_language: 'Indian English',
      recovery_code_hash: sha256('REC-SNEHA-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
    UNIVERSITY_STUDENT: {
      id: '00000000-0000-4000-8000-000000000003',
      role: 'UNIVERSITY_STUDENT',
      username: 'diya',
      password_hash: hashPassword('uni123'),
      full_name: 'Diya Reddy',
      account_status: 'ACTIVE',
      university_name: 'JNTU-GV Vizianagaram',
      registration_no: '22VV1A0501',
      department: 'Computer Science',
      degree_course: 'B.Tech CSE',
      academic_year: '3rd Year',
      semester: '5th Semester',
      preferred_language: 'Indian English',
      recovery_code_hash: sha256('REC-DIYA-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
    RESEARCHER: {
      id: '00000000-0000-4000-8000-000000000006',
      role: 'RESEARCHER',
      username: 'meera',
      password_hash: hashPassword('research123'),
      full_name: 'Dr. Meera Nair',
      account_status: 'ACTIVE',
      institution_name: 'IIIT AI Research Lab',
      researcher_id: 'RES-AI-09',
      research_domain: 'RAG & Multilingual LLMs',
      research_track: 'AI Research Scholar',
      preferred_language: 'Indian English',
      recovery_code_hash: sha256('REC-MEERA-2026'),
      failed_attempts: 0,
      locked_until: 0,
      created_at: nowIso,
    },
  };
}

function schoolEntryToDbRow(s, nowIso = new Date().toISOString()) {
  return {
    id: s.id,
    role: 'SCHOOL_STUDENT',
    username: s.username,
    password_hash: hashPassword(s.defaultPassword),
    full_name: s.fullName,
    account_status: 'ACTIVE',
    school_code: s.schoolCode,
    school_name: s.schoolName,
    class_grade: s.classGrade,
    student_roll_no: s.rollNo,
    preferred_language: s.preferredLanguage || 'Telugu',
    recovery_code_hash: sha256(s.recoveryCode),
    failed_attempts: 0,
    locked_until: 0,
    created_at: nowIso,
  };
}

function findPreprovisionedUser({ role, username, id }) {
  if (role === 'SCHOOL_STUDENT') {
    const match = SCHOOL_STUDENTS.find(
      (s) => (username && s.username === username) || (id && s.id === id)
    );
    return match ? schoolEntryToDbRow(match) : null;
  }
  const seeds = defaultSeedsByRole();
  const entry = seeds[role];
  if (!entry) return null;
  if ((username && entry.username === username) || (id && entry.id === id)) {
    return entry;
  }
  return null;
}

let seedEnsured = false;
async function ensureSeedUsers() {
  if (seedEnsured) return true;
  const check = await sbFetch('/school_students?select=username&limit=500');
  if (!check.ok) {
    return false;
  }
  const existingUsernames = new Set(
    Array.isArray(check.data) ? check.data.map((r) => String(r.username || '')) : []
  );
  const seeds = defaultSeedsByRole();
  const missingSchoolStudents = SCHOOL_STUDENTS.filter((s) => !existingUsernames.has(s.username));
  const nowIso = new Date().toISOString();

  const tasks = [
    sbFetch('/schools?on_conflict=school_code', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates' },
      body: JSON.stringify(
        SCHOOLS.map((sc) => ({
          school_code: sc.schoolCode,
          school_name: sc.schoolName,
          short_prefix: sc.shortPrefix,
          principal_name: sc.principalName || '',
          mapped_college: sc.mappedCollege || '',
          student_count: sc.studentCount,
        }))
      ),
    }),
    ...Object.entries(seeds).map(([role, row]) =>
      sbFetch(`/${ROLE_USER_TABLES[role]}?on_conflict=username`, {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates' },
        body: JSON.stringify([row]),
      })
    ),
  ];

  // Upsert only missing KGBV school students in batches of 80
  for (let i = 0; i < missingSchoolStudents.length; i += 80) {
    const batch = missingSchoolStudents.slice(i, i + 80).map((s) => schoolEntryToDbRow(s, nowIso));
    tasks.push(
      sbFetch('/school_students?on_conflict=username', {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates' },
        body: JSON.stringify(batch),
      })
    );
  }

  await Promise.allSettled(tasks);
  seedEnsured = true;
  return true;
}

const pendingMemoryUsersByKey = new Map();
const pendingMemoryUsersById = new Map();

const supabaseStore = {
  async findUserById(id, role) {
    const tbl = ROLE_USER_TABLES[role];
    if (!tbl) return null;
    const r = await sbFetch(`/${tbl}?id=eq.${encodeURIComponent(id)}&select=*&limit=1`);
    if (!r.ok) {
      if (r.data?.code === 'PGRST205') {
        return pendingMemoryUsersById.get(`${role}:${id}`) || findPreprovisionedUser({ role, id });
      }
      return null;
    }
    return Array.isArray(r.data) ? r.data[0] || null : null;
  },
  async findUserByRoleUsername(role, username) {
    const tbl = getRoleTable(role);
    await ensureSeedUsers();
    const r = await sbFetch(`/${tbl}?username=eq.${encodeURIComponent(username)}&select=*&limit=1`);
    if (!r.ok) {
      if (r.data?.code === 'PGRST205') {
        return pendingMemoryUsersByKey.get(`${role}:${username}`) || findPreprovisionedUser({ role, username });
      }
      throw new Error(r.data?.message || 'Database query failed.');
    }
    return Array.isArray(r.data) ? r.data[0] || null : null;
  },
  async insertUser(role, u) {
    const tbl = getRoleTable(role);
    const r = await sbFetch(`/${tbl}`, {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify(u),
    });
    if (!r.ok) {
      if (r.data?.code === 'PGRST205') {
        pendingMemoryUsersByKey.set(`${role}:${u.username}`, u);
        pendingMemoryUsersById.set(`${role}:${u.id}`, u);
        return u;
      }
      throw new Error(r.data?.message || 'Failed to create user in Supabase.');
    }
    return Array.isArray(r.data) ? r.data[0] : u;
  },
  async updateUserFields(role, id, patch) {
    const tbl = getRoleTable(role);
    await sbFetch(`/${tbl}?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
  },
  async listPendingFaculty() {
    const r = await sbFetch("/administrators?account_status=eq.PENDING&select=*");
    return r.ok && Array.isArray(r.data) ? r.data : [];
  },
  async approveFaculty(id) {
    await sbFetch(`/administrators?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ account_status: 'ACTIVE' }),
    });
  },
  async saveAuthSession(tokenHash, user) {
    await sbFetch('/auth_sessions', {
      method: 'POST',
      body: JSON.stringify({
        id: crypto.randomUUID(),
        token_hash: tokenHash,
        user_id: user.id,
        role: user.role,
        expires_at: Date.now() + 7 * 24 * 60 * 60 * 1000,
      }),
    });
  },
  async deleteAuthSession(tokenHash) {
    await sbFetch(`/auth_sessions?token_hash=eq.${encodeURIComponent(tokenHash)}`, {
      method: 'DELETE',
    });
  },
  async getKv(k) {
    const r = await sbFetch(`/app_kv?k=eq.${encodeURIComponent(k)}&select=v&limit=1`);
    if (!r.ok || !Array.isArray(r.data) || r.data.length === 0) return null;
    return r.data[0].v;
  },
  async setKv(k, v) {
    await sbFetch('/app_kv?on_conflict=k', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ k, v, updated_at: Date.now() }),
    });
  },
  async upsertTable(table, onConflict, rows) {
    if (!Array.isArray(rows) || rows.length === 0) return;
    await sbFetch(`/${table}?on_conflict=${encodeURIComponent(onConflict)}`, {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify(rows),
    });
  },
  async syncAllPlatformTables(data) {
    if (!data || typeof data !== 'object') return;
    const tasks = [];

    if (Array.isArray(data.courses) && data.courses.length > 0) {
      tasks.push(
        this.upsertTable(
          'courses',
          'id',
          data.courses.map((c) => ({
            id: String(c.id),
            class_code: String(c.classCode || ''),
            title: String(c.title || ''),
            description: String(c.description || ''),
            subject: String(c.subject || ''),
            academic_level: String(c.academicLevel || 'SCHOOL'),
            faculty_id: String(c.facultyId || 'faculty_admin'),
            faculty_name: String(c.facultyName || 'Faculty Admin'),
            published: c.published !== false,
            require_all_lessons: c.requireAllLessons !== false,
            require_assignments: Boolean(c.requireAssignments),
            min_quiz_score: Number(c.minQuizScore || 60),
            require_final_exam: Boolean(c.requireFinalExam),
            unit_count: Number(c.unitCount || 0),
            lesson_count: Number(c.lessonCount || 0),
            enrolled_count: Number(c.enrolledCount || 0),
            created_at: Number(c.createdAt?.seconds || 0),
          }))
        )
      );
    }

    if (Array.isArray(data.units) && data.units.length > 0) {
      tasks.push(
        this.upsertTable(
          'course_units',
          'id',
          data.units.map((u) => ({
            id: String(u.id),
            course_id: String(u.courseId || ''),
            faculty_id: String(u.facultyId || 'faculty_admin'),
            published: u.published !== false,
            title: String(u.title || ''),
            description: String(u.description || ''),
            order_index: Number(u.orderIndex || 0),
          }))
        )
      );
    }

    if (Array.isArray(data.lessons) && data.lessons.length > 0) {
      tasks.push(
        this.upsertTable(
          'lessons',
          'id',
          data.lessons.map((l) => ({
            id: String(l.id),
            course_id: String(l.courseId || ''),
            unit_id: String(l.unitId || ''),
            faculty_id: String(l.facultyId || 'faculty_admin'),
            published: l.published !== false,
            title: String(l.title || ''),
            summary: String(l.summary || ''),
            content: String(l.content || ''),
            simple_analogies: String(l.simpleAnalogies || ''),
            code_snippet: String(l.codeSnippet || ''),
            activity_prompt: String(l.activityPrompt || ''),
            quiz_question: String(l.quizQuestion || ''),
            quiz_options: Array.isArray(l.quizOptions) ? l.quizOptions : [],
            quiz_correct_index: Number(l.quizCorrectIndex || 0),
            duration_minutes: Number(l.durationMinutes || 40),
            order_index: Number(l.orderIndex || 0),
          }))
        )
      );
    }

    if (Array.isArray(data.enrollments) && data.enrollments.length > 0) {
      tasks.push(
        this.upsertTable(
          'enrollments',
          'id',
          data.enrollments.map((e) => ({
            id: String(e.id),
            course_id: String(e.courseId || ''),
            course_title: String(e.courseTitle || ''),
            course_subject: String(e.courseSubject || ''),
            academic_level: String(e.academicLevel || 'SCHOOL'),
            faculty_id: String(e.facultyId || 'faculty_admin'),
            faculty_name: String(e.facultyName || 'Faculty Admin'),
            student_id: String(e.studentId || ''),
            student_name: String(e.studentName || ''),
            progress_percent: Number(e.progressPercent || 0),
            average_quiz_score: Number(e.averageQuizScore || 0),
            completed_lesson_ids: Array.isArray(e.completedLessonIds) ? e.completedLessonIds : [],
            completed_activity_ids: Array.isArray(e.completedActivityIds) ? e.completedActivityIds : [],
            quiz_scores: e.quizScores || {},
            course_completed: Boolean(e.courseCompleted),
            updated_at: new Date().toISOString(),
          }))
        )
      );
    }

    if (Array.isArray(data.assignments) && data.assignments.length > 0) {
      tasks.push(
        this.upsertTable(
          'assignments',
          'id',
          data.assignments.map((a) => ({
            id: String(a.id),
            course_id: String(a.courseId || ''),
            course_title: String(a.courseTitle || ''),
            faculty_id: String(a.facultyId || 'faculty_admin'),
            published: a.published !== false,
            title: String(a.title || ''),
            description: String(a.description || ''),
            instructions: String(a.instructions || ''),
            due_date_millis: Number(a.dueDateMillis || 0),
            max_marks: Number(a.maxMarks || 100),
            allowed_file_types: String(a.allowedFileTypes || 'PDF, TXT, PY'),
          }))
        )
      );
    }

    if (Array.isArray(data.submissions) && data.submissions.length > 0) {
      tasks.push(
        this.upsertTable(
          'assignment_submissions',
          'id',
          data.submissions.map((s) => ({
            id: String(s.id),
            assignment_id: String(s.assignmentId || ''),
            assignment_title: String(s.assignmentTitle || ''),
            course_id: String(s.courseId || ''),
            faculty_id: String(s.facultyId || 'faculty_admin'),
            student_id: String(s.studentId || ''),
            student_name: String(s.studentName || ''),
            answer_text: String(s.answerText || ''),
            attachment_name: String(s.attachmentName || ''),
            marks: Number(s.marks || 0),
            max_marks: Number(s.maxMarks || 100),
            feedback: String(s.feedback || ''),
            status: String(s.status || 'SUBMITTED'),
            submitted_at: new Date().toISOString(),
          }))
        )
      );
    }

    if (Array.isArray(data.exams) && data.exams.length > 0) {
      tasks.push(
        this.upsertTable(
          'exams',
          'id',
          data.exams.map((ex) => ({
            id: String(ex.id),
            course_id: String(ex.courseId || ''),
            course_title: String(ex.courseTitle || ''),
            target_level: String(ex.targetLevel || 'ALL'),
            faculty_id: String(ex.facultyId || 'faculty_admin'),
            faculty_name: String(ex.facultyName || 'Faculty Admin'),
            title: String(ex.title || ''),
            description: String(ex.description || ''),
            instructions: String(ex.instructions || ''),
            access_token: String(ex.accessToken || ''),
            status: String(ex.status || 'LIVE'),
            start_time_millis: Number(ex.startTimeMillis || 0),
            end_time_millis: Number(ex.endTimeMillis || 0),
            duration_minutes: Number(ex.durationMinutes || 15),
            total_marks: Number(ex.totalMarks || 15),
            passing_marks: Number(ex.passingMarks || 9),
            max_attempts: Number(ex.maxAttempts || 3),
            results_published: ex.resultsPublished !== false,
            questions: Array.isArray(ex.questions) ? ex.questions : [],
          }))
        )
      );
    }

    if (data.answerKeys && typeof data.answerKeys === 'object') {
      const keyRows = Object.values(data.answerKeys).map((ak) => ({
        id: String(ak.id || ak.examId),
        exam_id: String(ak.examId || ak.id),
        faculty_id: String(ak.facultyId || 'faculty_admin'),
        answers: ak.answers || {},
      }));
      if (keyRows.length > 0) tasks.push(this.upsertTable('exam_answer_keys', 'id', keyRows));
    }

    if (Array.isArray(data.attempts) && data.attempts.length > 0) {
      tasks.push(
        this.upsertTable(
          'exam_attempts',
          'id',
          data.attempts.map((at) => ({
            id: String(at.id),
            exam_id: String(at.examId || ''),
            exam_title: String(at.examTitle || ''),
            course_id: String(at.courseId || ''),
            student_id: String(at.studentId || ''),
            student_name: String(at.studentName || ''),
            attempt_number: Number(at.attemptNumber || 1),
            status: String(at.status || 'IN_PROGRESS'),
            started_at_millis: Number(at.startedAtMillis || 0),
            expires_at_millis: Number(at.expiresAtMillis || 0),
            submitted_at_millis: Number(at.submittedAtMillis || 0),
            answers: at.answers || {},
            question_scores: at.questionScores || {},
            score: Number(at.score || 0),
            total_marks: Number(at.totalMarks || 0),
            passed: Boolean(at.passed),
          }))
        )
      );
    }

    if (Array.isArray(data.announcements) && data.announcements.length > 0) {
      tasks.push(
        this.upsertTable(
          'announcements',
          'id',
          data.announcements.map((an) => ({
            id: String(an.id),
            course_id: String(an.courseId || ''),
            course_title: String(an.courseTitle || ''),
            target_level: String(an.targetLevel || 'ALL'),
            faculty_id: String(an.facultyId || 'faculty_admin'),
            faculty_name: String(an.facultyName || 'Faculty Admin'),
            published: an.published !== false,
            title: String(an.title || ''),
            body: String(an.body || ''),
            created_at: new Date().toISOString(),
          }))
        )
      );
    }

    if (Array.isArray(data.certificates) && data.certificates.length > 0) {
      tasks.push(
        this.upsertTable(
          'certificates',
          'id',
          data.certificates.map((cert) => ({
            id: String(cert.id),
            course_id: String(cert.courseId || ''),
            course_title: String(cert.courseTitle || ''),
            student_id: String(cert.studentId || ''),
            student_name: String(cert.studentName || ''),
            faculty_name: String(cert.facultyName || 'Faculty Admin'),
            academic_level: String(cert.academicLevel || 'SCHOOL'),
            verification_token: String(cert.verificationToken || ''),
            status: String(cert.status || 'ISSUED'),
            issued_at_millis: Number(cert.issuedAtMillis || 0),
          }))
        )
      );
    }

    if (Array.isArray(data.notifications) && data.notifications.length > 0) {
      tasks.push(
        this.upsertTable(
          'notifications',
          'id',
          data.notifications.map((n) => ({
            id: String(n.id),
            user_id: String(n.userId || ''),
            title: String(n.title || ''),
            body: String(n.body || ''),
            type: String(n.type || 'INFO'),
            read: Boolean(n.read),
            created_at: new Date().toISOString(),
          }))
        )
      );
    }

    if (Array.isArray(data.documents) && data.documents.length > 0) {
      tasks.push(
        this.upsertTable(
          'user_documents',
          'id',
          data.documents.map((doc) => ({
            id: String(doc.id),
            user_id: String(doc.userId || ''),
            title: String(doc.title || ''),
            file_type: String(doc.fileType || 'txt'),
            text_preview: String(doc.textPreview || ''),
            chunks: Array.isArray(doc.chunks) ? doc.chunks : [],
          }))
        )
      );
    }

    if (Array.isArray(data.conversations) && data.conversations.length > 0) {
      const msgMap = data.messages || {};
      tasks.push(
        this.upsertTable(
          'ai_conversations',
          'id',
          data.conversations.map((conv) => ({
            id: String(conv.id),
            user_id: String(conv.userId || ''),
            title: String(conv.title || ''),
            role: String(conv.role || 'SCHOOL_STUDENT'),
            document_id: conv.documentId ? String(conv.documentId) : null,
            messages: Array.isArray(msgMap[conv.id]) ? msgMap[conv.id] : [],
          }))
        )
      );
    }

    await Promise.allSettled(tasks);
  },
  async saveSubmission(sub) {
    await sbFetch('/coding_submissions', {
      method: 'POST',
      body: JSON.stringify(sub),
    });
  },
};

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

async function getSessionUser(req) {
  const cookies = parseCookies(req);
  const token = cookies.atoai_session;
  if (!token) return null;
  const parsed = verifySignedToken(token);
  if (!parsed) return null;
  let user = await supabaseStore.findUserById(parsed.uid, parsed.role);
  if (!user && parsed.safe) {
    user = {
      id: parsed.uid,
      role: parsed.role,
      username: parsed.safe.username || parsed.uid,
      full_name: parsed.safe.fullName || 'Learner',
      account_status: 'ACTIVE',
      school_code: parsed.safe.schoolCode || '',
      school_name: parsed.safe.institution || '',
      university_name: parsed.safe.institution || '',
      institution_name: parsed.safe.institution || '',
      class_grade: parsed.safe.academicLevel || '',
      department: parsed.safe.department || '',
      registration_no: parsed.safe.rollNumber || '',
      student_roll_no: parsed.safe.rollNumber || '',
    };
  }
  if (!user || user.account_status !== 'ACTIVE') return null;
  return { user, tokenHash: sha256(token) };
}

function createSessionCookie(res, user) {
  const token = signSessionUser(user.id, user.role, toSafeUser(user));
  const secureFlag = IS_VERCEL ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `atoai_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax${secureFlag}; Max-Age=${7 * 24 * 3600}`
  );
  return sha256(token);
}

function clearSessionCookie(res) {
  const secureFlag = IS_VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', `atoai_session=; Path=/; HttpOnly; SameSite=Lax${secureFlag}; Max-Age=0`);
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') return req.body.trim() ? JSON.parse(req.body) : {};
    if (Buffer.isBuffer(req.body)) {
      const s = req.body.toString('utf8').trim();
      return s ? JSON.parse(s) : {};
    }
    return req.body || {};
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
    if (Buffer.concat(chunks).length > 4_000_000) throw new Error('Payload too large');
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  return text ? JSON.parse(text) : {};
}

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
        if (err && err.code === 'ENOENT') {
          resolve({
            ok: false,
            stdout: '',
            stderr: 'Python CLI is not available on this serverless runtime; run locally with `npm run server` for full Python execution.',
          });
          return;
        }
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

// Pure in-memory JS SQL sandbox (Zero SQLite dependency)
function parseSqlValuesList(rawList) {
  const items = [];
  let cur = '';
  let inQuote = false;
  let quoteChar = '';
  for (let i = 0; i < rawList.length; i++) {
    const ch = rawList[i];
    if (inQuote) {
      if (ch === quoteChar && rawList[i + 1] === quoteChar) {
        cur += ch;
        i++;
      } else if (ch === quoteChar) {
        inQuote = false;
      } else {
        cur += ch;
      }
    } else if (ch === "'" || ch === '"') {
      inQuote = true;
      quoteChar = ch;
    } else if (ch === ',') {
      items.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) items.push(cur.trim());
  return items.map((tok) => {
    if (/^NULL$/i.test(tok)) return null;
    if (/^TRUE$/i.test(tok)) return true;
    if (/^FALSE$/i.test(tok)) return false;
    if (/^-?\d+(\.\d+)?$/.test(tok)) return Number(tok);
    return tok.replace(/^['"]|['"]$/g, '');
  });
}

function evalWhereClause(row, whereClause) {
  if (!whereClause) return true;
  const orParts = whereClause.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+AND\s+/i);
    return andParts.every((cond) => {
      const m = cond.trim().match(/^([a-zA-Z_][\w]*)\s*(>=|<=|!=|<>|=|>|<|LIKE)\s*(.+)$/i);
      if (!m) return true;
      const [, col, opRaw, rawVal] = m;
      const val = row[col];
      const op = opRaw.toUpperCase();
      const rhs = parseSqlValuesList(rawVal)[0];
      if (op === 'LIKE') {
        const pattern = String(rhs).replace(/%/g, '.*').replace(/_/g, '.');
        return new RegExp(`^${pattern}$`, 'i').test(String(val ?? ''));
      }
      if (op === '=') return val == rhs;
      if (op === '!=' || op === '<>') return val != rhs;
      if (op === '>') return Number(val) > Number(rhs);
      if (op === '>=') return Number(val) >= Number(rhs);
      if (op === '<') return Number(val) < Number(rhs);
      if (op === '<=') return Number(val) <= Number(rhs);
      return true;
    });
  });
}

function computeSqlAgg(expr, rows) {
  const clean = expr.trim();
  const roundMatch = clean.match(/^ROUND\((.+),\s*(\d+)\)$/i);
  if (roundMatch) {
    const inner = computeSqlAgg(roundMatch[1], rows);
    const digits = Number(roundMatch[2]);
    return typeof inner === 'number' ? Number(inner.toFixed(digits)) : inner;
  }
  if (/^COUNT\(\*\)$/i.test(clean)) return rows.length;
  const fnMatch = clean.match(/^(COUNT|SUM|AVG|MIN|MAX)\(([a-zA-Z_][\w]*)\)$/i);
  if (fnMatch) {
    const fn = fnMatch[1].toUpperCase();
    const col = fnMatch[2];
    const nums = rows.map((r) => r[col]).filter((v) => v !== null && v !== undefined);
    if (fn === 'COUNT') return nums.length;
    const numeric = nums.map(Number).filter((n) => !Number.isNaN(n));
    if (numeric.length === 0) return null;
    if (fn === 'SUM') return numeric.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') return numeric.reduce((a, b) => a + b, 0) / numeric.length;
    if (fn === 'MIN') return Math.min(...numeric);
    if (fn === 'MAX') return Math.max(...numeric);
  }
  return rows[0]?.[clean] ?? null;
}

function runSqlSandbox(statementsText) {
  const tables = {
    books: {
      columns: ['book_id', 'title', 'author', 'category', 'marks_recommended'],
      rows: [
        { book_id: 1, title: 'My AI Journey Book', author: 'A2AI Team', category: 'AI Basics', marks_recommended: 100 },
        { book_id: 2, title: 'Python for Young Coders', author: 'Rao Sir', category: 'Python', marks_recommended: 92 },
        { book_id: 3, title: 'Data & SQL Adventures', author: 'Lakshmi Mam', category: 'SQL', marks_recommended: 88 },
        { book_id: 4, title: 'Machine Learning Stories', author: 'Kiran Sir', category: 'ML', marks_recommended: 95 },
      ],
    },
    students: {
      columns: ['student_id', 'name', 'class_grade', 'marks'],
      rows: [
        { student_id: 101, name: 'Aarav', class_grade: 'Class 9', marks: 94 },
        { student_id: 102, name: 'Sita', class_grade: 'Class 9', marks: 88 },
        { student_id: 103, name: 'Kiran', class_grade: 'Class 8', marks: 76 },
        { student_id: 104, name: 'Divya', class_grade: 'Class 10', marks: 97 },
      ],
    },
  };

  try {
    const chunks = String(statementsText || '')
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);

    if (chunks.length === 0) {
      return { ok: false, error: 'Enter at least one SQL query (terminated cleanly with ;).' };
    }

    const results = [];
    for (const sql of chunks) {
      const normalized = sql.replace(/\s+/g, ' ').trim();
      const createMatch = normalized.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z_][\w]*)\s*\((.+)\)$/i);
      if (createMatch) {
        const tableName = createMatch[1].toLowerCase();
        const colDefs = createMatch[2].split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean);
        tables[tableName] = { columns: colDefs, rows: [] };
        results.push({ type: 'exec', sql, changes: 0, message: `Table '${tableName}' created.` });
        continue;
      }

      const insertMatch = normalized.match(/^INSERT\s+INTO\s+([a-zA-Z_][\w]*)\s*(?:\(([^)]+)\))?\s*VALUES\s*\((.+)\)$/i);
      if (insertMatch) {
        const tableName = insertMatch[1].toLowerCase();
        const tbl = tables[tableName];
        if (!tbl) return { ok: false, error: `No such table: ${tableName}` };
        const cols = insertMatch[2]
          ? insertMatch[2].split(',').map((c) => c.trim())
          : tbl.columns;
        const vals = parseSqlValuesList(insertMatch[3]);
        const row = {};
        tbl.columns.forEach((c) => { row[c] = null; });
        cols.forEach((c, idx) => { row[c] = vals[idx] ?? null; });
        tbl.rows.push(row);
        results.push({ type: 'exec', sql, changes: 1, message: 'Executed cleanly (1 row inserted).' });
        continue;
      }

      const updateMatch = normalized.match(/^UPDATE\s+([a-zA-Z_][\w]*)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i);
      if (updateMatch) {
        const tbl = tables[updateMatch[1].toLowerCase()];
        if (!tbl) return { ok: false, error: `No such table: ${updateMatch[1]}` };
        const sets = updateMatch[2].split(',').map((s) => s.split('=').map((p) => p.trim()));
        let count = 0;
        for (const r of tbl.rows) {
          if (evalWhereClause(r, updateMatch[3])) {
            for (const [k, rawV] of sets) {
              r[k] = parseSqlValuesList(rawV)[0];
            }
            count++;
          }
        }
        results.push({ type: 'exec', sql, changes: count, message: `Executed cleanly (${count} row(s) updated).` });
        continue;
      }

      const deleteMatch = normalized.match(/^DELETE\s+FROM\s+([a-zA-Z_][\w]*)(?:\s+WHERE\s+(.+))?$/i);
      if (deleteMatch) {
        const tbl = tables[deleteMatch[1].toLowerCase()];
        if (!tbl) return { ok: false, error: `No such table: ${deleteMatch[1]}` };
        const before = tbl.rows.length;
        tbl.rows = tbl.rows.filter((r) => !evalWhereClause(r, deleteMatch[2]));
        const count = before - tbl.rows.length;
        results.push({ type: 'exec', sql, changes: count, message: `Executed cleanly (${count} row(s) deleted).` });
        continue;
      }

      const selectMatch = normalized.match(
        /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z_][\w]*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([a-zA-Z_][\w]*))?(?:\s+ORDER\s+BY\s+([a-zA-Z_][\w]*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
      );
      if (selectMatch) {
        const [, fieldsRaw, tableRaw, whereClause, groupCol, orderCol, orderDir, limitRaw] = selectMatch;
        const tbl = tables[tableRaw.toLowerCase()];
        if (!tbl) return { ok: false, error: `No such table: ${tableRaw}` };

        let filtered = tbl.rows.filter((r) => evalWhereClause(r, whereClause));
        const selectSpecs =
          fieldsRaw.trim() === '*'
            ? tbl.columns.map((c) => ({ expr: c, alias: c }))
            : parseSqlSelectFields(fieldsRaw);

        const hasAgg = selectSpecs.some((s) => /\b(COUNT|SUM|AVG|MIN|MAX|ROUND)\(/i.test(s.expr));
        let outRows = [];

        if (groupCol) {
          const buckets = new Map();
          for (const r of filtered) {
            const key = r[groupCol];
            if (!buckets.has(key)) buckets.set(key, []);
            buckets.get(key).push(r);
          }
          for (const groupRows of buckets.values()) {
            const rec = {};
            for (const sp of selectSpecs) {
              rec[sp.alias] = computeSqlAgg(sp.expr, groupRows);
            }
            outRows.push(rec);
          }
        } else if (hasAgg) {
          const rec = {};
          for (const sp of selectSpecs) {
            rec[sp.alias] = computeSqlAgg(sp.expr, filtered);
          }
          outRows.push(rec);
        } else {
          outRows = filtered.map((r) => {
            const rec = {};
            for (const sp of selectSpecs) {
              rec[sp.alias] = r[sp.expr] ?? null;
            }
            return rec;
          });
        }

        if (orderCol) {
          const desc = String(orderDir || 'ASC').toUpperCase() === 'DESC';
          outRows.sort((a, b) => {
            const av = a[orderCol];
            const bv = b[orderCol];
            if (av === bv) return 0;
            return (av > bv ? 1 : -1) * (desc ? -1 : 1);
          });
        }
        if (limitRaw) outRows = outRows.slice(0, Number(limitRaw));

        results.push({
          type: 'rows',
          sql,
          columns: selectSpecs.map((s) => s.alias),
          rows: outRows,
        });
        continue;
      }

      return { ok: false, error: `Unsupported or invalid SQL syntax near: ${sql.slice(0, 60)}` };
    }

    return { ok: true, results };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'SQL syntax error.' };
  }
}

function parseSqlSelectFields(fieldsRaw) {
  const parts = [];
  let cur = '';
  let depth = 0;
  for (const ch of fieldsRaw) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());

  return parts.map((p) => {
    const asMatch = p.match(/^(.+?)\s+AS\s+([a-zA-Z_][\w]*)$/i);
    if (asMatch) return { expr: asMatch[1].trim(), alias: asMatch[2].trim() };
    return { expr: p, alias: p };
  });
}

export async function handleRequest(req, res) {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const method = req.method || 'GET';

  try {
    if (method === 'GET' && url.pathname === '/api/health') {
      const ready = await ensureSeedUsers().catch(() => false);
      sendJson(res, 200, {
        ok: true,
        database: 'supabase',
        tablesReady: ready,
        schoolsCount: SCHOOLS.length,
        schoolStudentsSeeded: SCHOOL_STUDENTS.length,
        aiConfigured: Boolean(GEMINI_API_KEY),
        aiModel: GEMINI_MODEL,
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/schools') {
      sendJson(res, 200, {
        schools: SCHOOLS,
        totalStudents: SCHOOL_STUDENTS.length,
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/auth/me') {
      const active = await getSessionUser(req);
      sendJson(res, 200, { user: active ? toSafeUser(active.user) : null });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/register') {
      const body = await readBody(req);
      const role = String(body.role || '');
      const explicitUsername = String(body.username || '').trim().toLowerCase();
      const rawIdCandidate = String(
        body.registrationNo ||
          body.studentRollNo ||
          body.facultyId ||
          body.adminId ||
          body.researcherId ||
          ''
      )
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, '');
      const password = String(body.password || '');
      const fullName = String(body.fullName || '').trim();

      if (!ROLE_USER_TABLES[role]) {
        sendJson(res, 400, { error: 'Invalid role selected.' });
        return;
      }
      if (role === 'SCHOOL_STUDENT') {
        sendJson(res, 403, {
          error: 'Account creation is disabled for School Students. Select your school from the dropdown and sign in with your assigned credentials.',
        });
        return;
      }
      if (role === 'ADMIN') {
        sendJson(res, 403, {
          error: 'Account creation is disabled for the Administrator portal. Only the single authorized Administrator account can sign in.',
        });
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

      let username = explicitUsername || rawIdCandidate;
      if (!username || username.length < 3) {
        const nameSlug = fullName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '')
          .slice(0, 10) || 'user';
        username = `${nameSlug}${crypto.randomBytes(2).toString('hex')}`;
      }

      if (await supabaseStore.findUserByRoleUsername(role, username)) {
        if (explicitUsername || rawIdCandidate) {
          sendJson(res, 409, {
            error: 'That Registration Number / ID is already registered in this portal.',
          });
          return;
        }
        username = `${username}_${crypto.randomBytes(2).toString('hex')}`;
      }

      const id = crypto.randomUUID();
      const recoveryCode = `REC-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const accountStatus = role === 'ADMIN' ? 'PENDING' : 'ACTIVE';
      const baseFields = {
        id,
        role,
        username,
        password_hash: hashPassword(password),
        full_name: fullName,
        account_status: accountStatus,
        preferred_language: String(body.preferredLanguage || 'Indian English'),
        recovery_code_hash: sha256(recoveryCode),
        failed_attempts: 0,
        locked_until: 0,
        created_at: new Date().toISOString(),
      };

      const roleFields =
        role === 'SCHOOL_STUDENT'
          ? {
              school_name: String(body.schoolName || ''),
              class_grade: String(body.classGrade || 'Class 9'),
              student_roll_no: String(body.studentRollNo || ''),
              preferred_language: String(body.preferredLanguage || 'Telugu'),
            }
          : role === 'INTERMEDIATE_STUDENT'
            ? {
                college_name: String(body.collegeName || body.schoolName || ''),
                class_year: String(body.classYear || body.classGrade || '1st Year (Class 11)'),
                stream_group: String(body.streamGroup || 'MPC'),
                student_roll_no: String(body.studentRollNo || ''),
                preferred_language: String(body.preferredLanguage || 'Telugu'),
              }
            : role === 'DEGREE_STUDENT'
              ? {
                  college_name: String(body.collegeName || body.universityName || ''),
                  registration_no: String(body.registrationNo || ''),
                  department: String(body.department || 'Computer Applications'),
                  degree_course: String(body.degreeCourse || 'B.Sc Computer Science'),
                  academic_year: String(body.academicYear || '2nd Year'),
                  semester: String(body.semester || '3rd Semester'),
                }
              : role === 'UNIVERSITY_STUDENT'
                ? {
                    university_name: String(body.universityName || ''),
                    registration_no: String(body.registrationNo || ''),
                    department: String(body.department || 'Computer Science'),
                    degree_course: String(body.degreeCourse || 'B.Tech CSE'),
                    academic_year: String(body.academicYear || '3rd Year'),
                    semester: String(body.semester || '5th Semester'),
                  }
                : role === 'RESEARCHER'
                  ? {
                      institution_name: String(body.institutionName || ''),
                      researcher_id: String(body.researcherId || ''),
                      research_domain: String(body.researchDomain || 'AI & Machine Learning'),
                      research_track: String(body.researchTrack || 'AI Research Scholar'),
                    }
                  : role === 'ADMIN'
                    ? {
                        institution_name: String(body.institutionName || ''),
                        admin_id: String(body.adminId || body.facultyId || ''),
                        department: String(body.department || 'Platform Administration'),
                        designation: String(body.designation || 'Administrator'),
                        specialization: String(body.specialization || 'Curriculum & Operations'),
                      }
                    : {
                        institution_name: String(body.institutionName || ''),
                        faculty_id: String(body.facultyId || ''),
                        department: String(body.department || 'AI & Data Science'),
                        designation: String(body.designation || 'Assistant Professor'),
                        specialization: String(body.specialization || 'Artificial Intelligence'),
                      };

      const saved = await supabaseStore.insertUser(role, { ...baseFields, ...roleFields });
      if (accountStatus === 'ACTIVE') {
        const tokenHash = createSessionCookie(res, saved);
        void supabaseStore.saveAuthSession(tokenHash, saved);
      }

      sendJson(res, 201, {
        user: toSafeUser(saved),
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
      const requestedSchoolCode = String(body.schoolCode || '').trim().toUpperCase();

      const row = await supabaseStore.findUserByRoleUsername(role, username);
      if (!row) {
        sendJson(res, 401, { error: 'Invalid username or password for this role portal.' });
        return;
      }
      if (
        role === 'SCHOOL_STUDENT' &&
        requestedSchoolCode &&
        row.school_code &&
        row.school_code.toUpperCase() !== requestedSchoolCode
      ) {
        sendJson(res, 401, {
          error: `Username "${username}" belongs to ${row.school_name || row.school_code} (${row.school_code}), not ${requestedSchoolCode}. Please choose the matching school.`,
        });
        return;
      }
      if (Number(row.locked_until || 0) > Date.now()) {
        const secsLeft = Math.ceil((Number(row.locked_until) - Date.now()) / 1000);
        sendJson(res, 429, { error: `Too many failed attempts. Try again in ${secsLeft}s.` });
        return;
      }
      if (!verifyPassword(password, row.password_hash)) {
        const fails = Number(row.failed_attempts || 0) + 1;
        const lockUntil = fails >= 5 ? Date.now() + 60_000 : 0;
        await supabaseStore.updateUserFields(role, row.id, {
          failed_attempts: fails >= 5 ? 0 : fails,
          locked_until: lockUntil,
        });
        sendJson(res, 401, { error: 'Invalid username or password for this role portal.' });
        return;
      }
      if (row.account_status === 'PENDING') {
        sendJson(res, 403, {
          error: 'Administrator account is pending verification/approval. Sign in with an approved Administrator (e.g. admin) to approve it.',
        });
        return;
      }

      await supabaseStore.updateUserFields(role, row.id, { failed_attempts: 0, locked_until: 0 });
      const authoritativeSchool =
        role === 'SCHOOL_STUDENT'
          ? SCHOOL_STUDENTS.find((s) => s.username === username)
          : null;
      const syncedRow = authoritativeSchool
        ? {
            ...row,
            full_name: authoritativeSchool.fullName,
            school_code: authoritativeSchool.schoolCode,
            school_name: authoritativeSchool.schoolName,
            class_grade: authoritativeSchool.classGrade,
            student_roll_no: authoritativeSchool.rollNo,
          }
        : row;
      const tokenHash = createSessionCookie(res, syncedRow);
      void supabaseStore.saveAuthSession(tokenHash, syncedRow);
      sendJson(res, 200, { user: toSafeUser(syncedRow) });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/logout') {
      const cookies = parseCookies(req);
      if (cookies.atoai_session) {
        void supabaseStore.deleteAuthSession(sha256(cookies.atoai_session));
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
      const row = await supabaseStore.findUserByRoleUsername(role, username);
      if (!row || row.recovery_code_hash !== sha256(recoveryCode)) {
        sendJson(res, 403, { error: 'Invalid username, role, or recovery code.' });
        return;
      }
      await supabaseStore.updateUserFields(role, row.id, {
        password_hash: hashPassword(newPassword),
        failed_attempts: 0,
        locked_until: 0,
      });
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/change-password') {
      const active = await getSessionUser(req);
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
      await supabaseStore.updateUserFields(active.user.role, active.user.id, {
        password_hash: hashPassword(String(body.newPassword)),
      });
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/faculty/pending') {
      const active = await getSessionUser(req);
      if (!active || active.user.role !== 'ADMIN') {
        sendJson(res, 403, { error: 'Administrator access required.' });
        return;
      }
      const pending = (await supabaseStore.listPendingFaculty()).map(toSafeUser);
      sendJson(res, 200, { pending });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/faculty/school-roster') {
      const active = await getSessionUser(req);
      if (!active || active.user.role !== 'ADMIN') {
        sendJson(res, 403, { error: 'Administrator access required to view school rosters and credentials.' });
        return;
      }
      const filterCode = String(url.searchParams.get('schoolCode') || '').trim().toUpperCase();
      const students = filterCode && filterCode !== 'ALL' ? getStudentsForSchool(filterCode) : SCHOOL_STUDENTS;
      sendJson(res, 200, {
        schools: SCHOOLS,
        students,
        totalStudents: SCHOOL_STUDENTS.length,
      });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/faculty/approve') {
      const active = await getSessionUser(req);
      if (!active || active.user.role !== 'ADMIN') {
        sendJson(res, 403, { error: 'Administrator access required.' });
        return;
      }
      const body = await readBody(req);
      await supabaseStore.approveFaculty(String(body.userId || ''));
      sendJson(res, 200, { ok: true });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/sandbox/python') {
      const body = await readBody(req);
      const result = await runPythonSandbox(String(body.code || ''), String(body.stdin || ''));
      const active = await getSessionUser(req);
      if (active) {
        void supabaseStore.saveSubmission({
          id: crypto.randomUUID(),
          user_id: active.user.id,
          language: 'python',
          code: String(body.code || ''),
          output: result.ok ? result.stdout : result.stderr,
          passed: result.ok,
        });
      }
      sendJson(res, 200, result);
      return;
    }

    if (method === 'POST' && url.pathname === '/api/sandbox/sql') {
      const body = await readBody(req);
      const result = runSqlSandbox(String(body.sql || ''));
      const active = await getSessionUser(req);
      if (active) {
        void supabaseStore.saveSubmission({
          id: crypto.randomUUID(),
          user_id: active.user.id,
          language: 'sql',
          code: String(body.sql || ''),
          output: JSON.stringify(result).slice(0, 2000),
          passed: result.ok,
        });
      }
      sendJson(res, 200, result);
      return;
    }

    if (method === 'GET' && url.pathname === '/api/state') {
      const blob = await supabaseStore.getKv('db_blob').catch(() => null);
      sendJson(res, 200, { data: blob });
      return;
    }

    if (method === 'PUT' && url.pathname === '/api/state') {
      const body = await readBody(req);
      const data = body.data || {};
      await Promise.allSettled([
        supabaseStore.setKv('db_blob', data),
        supabaseStore.syncAllPlatformTables(data),
      ]);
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
          : role === 'INTERMEDIATE_STUDENT'
            ? "You are 'Ask A to AI', a friendly and clear mentor for an Intermediate (Higher Secondary Classes 11-12) student. Bridge intuitive examples with intermediate math, logic, Python, and SQL clearly."
            : role === 'DEGREE_STUDENT'
              ? "You are 'Ask A to AI', an academic tutor for a Degree (B.Sc/BCA/BBA/B.Com/B.A) student. Explain data science, Python, statistics, and relational SQL with clear worked examples."
              : role === 'UNIVERSITY_STUDENT'
                ? "You are 'Ask A to AI', a polite, sharp academic tutor for a B.Tech / University Student. Give clear, rigorous explanations with formulas, complexity notes, and clean code when relevant."
                : role === 'FACULTY'
                  ? "You are 'Ask A to AI', an AI Upskilling & Faculty Development Mentor for a Faculty Learner. Explain AI concepts, Generative AI classroom workflows, Python/SQL code examples, and pedagogy clearly."
                  : role === 'RESEARCHER'
                    ? "You are 'Ask A to AI', a scholarly AI Research Assistant for Researchers. Discuss literature methodologies, model architectures, ablations, evaluation benchmarks, reproducible Python/math, and formal citations accurately."
                    : "You are 'Ask A to AI', a helpful assistant for an A to AI Administrator. Help draft structured courses, lessons, rubrics, announcements, and assessments clearly.";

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
}
