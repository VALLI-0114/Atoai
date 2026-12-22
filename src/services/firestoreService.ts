import {
  ALL_CURATED_SEEDS,
  seedToPreviewCourse,
  seedToPreviewDetails,
  type CuratedCourseSeed,
} from '../data/curriculumCatalog';
import type { ExtractedDocument } from '../lib/docExtractor';
import { ACADEMIC_LEVEL_LABELS } from '../types/models';
import type {
  AcademicLevel,
  AiConversation,
  AiMessage,
  Announcement,
  AppNotification,
  Assignment,
  AssignmentSubmission,
  CertificateVerification,
  Course,
  CourseCertificate,
  CourseUnit,
  Enrollment,
  Exam,
  ExamAnswerKey,
  ExamAttempt,
  ExamDraftQuestion,
  ExamStatus,
  Lesson,
  StudentQuestionAnswer,
  UserDocument,
  UserProfile,
  UserRole,
} from '../types/models';

export const FACULTY_VERIFICATION_CODE = 'ATOAI-FACULTY-2026';
export const FACULTY_ADMIN_ID = 'admin';
export const FACULTY_ADMIN_PASSWORD = 'admin123';

const STORAGE_KEY = 'atoai_platform_db_v1';
const SESSION_KEY = 'atoai_active_session_v1';

interface PlatformDb {
  users: Record<string, UserProfile>;
  courses: Course[];
  units: CourseUnit[];
  lessons: Lesson[];
  announcements: Announcement[];
  enrollments: Enrollment[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  exams: Exam[];
  answerKeys: Record<string, ExamAnswerKey>;
  attempts: ExamAttempt[];
  certificates: CourseCertificate[];
  verifications: Record<string, CertificateVerification>;
  notifications: AppNotification[];
  documents: UserDocument[];
  conversations: AiConversation[];
  messages: Record<string, AiMessage[]>;
}

type Listener = () => void;
const listeners = new Set<Listener>();
const sessionListeners = new Set<(profile: UserProfile | null) => void>();

function notifyAll() {
  listeners.forEach((fn) => fn());
}

function shortId(prefix: string, len = 10): string {
  const raw = crypto.randomUUID().replace(/-/g, '');
  return `${prefix}_${raw.slice(0, len)}`;
}

const DUMMY_ASSIGNMENT_IDS = new Set(['asg_school_1', 'asg_uni_1']);
const DUMMY_EXAM_IDS = new Set(['exm_school_ai_1', 'exm_uni_ml_1']);

function stripDummySeeds(db: PlatformDb): { cleaned: PlatformDb; changed: boolean } {
  const prevAsgLen = (db.assignments || []).length;
  const prevSubLen = (db.submissions || []).length;
  const prevExmLen = (db.exams || []).length;
  const prevAttLen = (db.attempts || []).length;

  const assignments = (db.assignments || []).filter((a) => !DUMMY_ASSIGNMENT_IDS.has(a.id));
  const submissions = (db.submissions || []).filter((s) => !DUMMY_ASSIGNMENT_IDS.has(s.assignmentId));
  const exams = (db.exams || []).filter((e) => !DUMMY_EXAM_IDS.has(e.id));
  const attempts = (db.attempts || []).filter((t) => !DUMMY_EXAM_IDS.has(t.examId));
  const answerKeys = { ...(db.answerKeys || {}) };
  let keyRemoved = false;
  for (const id of DUMMY_EXAM_IDS) {
    if (id in answerKeys) {
      delete answerKeys[id];
      keyRemoved = true;
    }
  }

  const changed =
    keyRemoved ||
    assignments.length !== prevAsgLen ||
    submissions.length !== prevSubLen ||
    exams.length !== prevExmLen ||
    attempts.length !== prevAttLen;

  return {
    cleaned: { ...db, assignments, submissions, exams, answerKeys, attempts },
    changed,
  };
}

function buildInitialDb(): PlatformDb {
  const now = Date.now();
  const courses: Course[] = [];
  const units: CourseUnit[] = [];
  const lessons: Lesson[] = [];

  for (const seed of ALL_CURATED_SEEDS) {
    const c = seedToPreviewCourse(seed);
    c.facultyId = 'faculty_admin';
    c.facultyName = 'Faculty Admin';
    c.createdAt = { seconds: Math.floor(now / 1000) };
    c.updatedAt = { seconds: Math.floor(now / 1000) };
    const { units: uList, lessons: lList } = seedToPreviewDetails(seed);
    uList.forEach((u) => {
      u.facultyId = 'faculty_admin';
      units.push(u);
    });
    lList.forEach((l) => {
      l.facultyId = 'faculty_admin';
      lessons.push(l);
    });
    courses.push(c);
  }

  return {
    users: {},
    courses,
    units,
    lessons,
    announcements: [],
    enrollments: [],
    assignments: [],
    submissions: [],
    exams: [],
    answerKeys: {},
    attempts: [],
    certificates: [],
    verifications: {},
    notifications: [],
    documents: [],
    conversations: [],
    messages: {},
  };
}

function readDb(): PlatformDb {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PlatformDb;
      const { cleaned, changed } = stripDummySeeds(parsed);
      if (changed) writeDb(cleaned, false);
      return cleaned;
    }
  } catch {
    // ignore corrupt storage
  }
  const initial = buildInitialDb();
  writeDb(initial, false);
  return initial;
}

let stateSyncTimer: number | null = null;
let backendHydrated = false;

function scheduleBackendSync(db: PlatformDb) {
  if (typeof window === 'undefined') return;
  if (stateSyncTimer) window.clearTimeout(stateSyncTimer);
  stateSyncTimer = window.setTimeout(() => {
    void fetch('/api/state', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: db }),
    }).catch(() => {});
  }, 400);
}

function writeDb(db: PlatformDb, emit = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  scheduleBackendSync(db);
  if (emit) notifyAll();
}

export async function hydrateFromBackend(): Promise<void> {
  if (backendHydrated || typeof window === 'undefined') return;
  backendHydrated = true;
  try {
    const [stateRes, meRes] = await Promise.all([
      fetch('/api/state', { credentials: 'include' }),
      fetch('/api/auth/me', { credentials: 'include' }),
    ]);
    if (stateRes.ok) {
      const payload = (await stateRes.json()) as { data?: PlatformDb | null };
      if (payload.data && Array.isArray(payload.data.courses)) {
        const { cleaned, changed } = stripDummySeeds(payload.data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
        if (changed) scheduleBackendSync(cleaned);
        notifyAll();
      } else {
        scheduleBackendSync(readDb());
      }
    }
    if (meRes.ok) {
      const mePayload = (await meRes.json()) as { user?: Record<string, unknown> | null };
      if (mePayload.user) {
        const mapped = backendUserToProfile(mePayload.user);
        localStorage.setItem(SESSION_KEY, JSON.stringify(mapped));
        sessionListeners.forEach((fn) => fn(mapped));
      }
    }
  } catch {
    // Offline fallback stays active cleanly
  }
}

function subscribeStore(cb: () => void): () => void {
  listeners.add(cb);
  cb();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

// --- Role-Based Session Management (No Email Verification Required) ---

export function getActiveSessionProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function backendUserToProfile(raw: Record<string, unknown>): UserProfile {
  const role = String(raw.role || 'SCHOOL_STUDENT') as UserRole;
  const userId = String(raw.userId || '');
  return {
    id: userId,
    userId,
    username: String(raw.username || ''),
    fullName: String(raw.fullName || 'Student'),
    rollNumber: String(raw.rollNumber || raw.studentRollNo || raw.registrationNo || raw.facultyId || ''),
    email: `${String(raw.username || userId)}@atoai.local`,
    role,
    institution: String(raw.institution || raw.schoolName || raw.universityName || ''),
    schoolCode: String(raw.schoolCode || ''),
    academicLevel: String(raw.academicLevel || raw.classGrade || raw.degreeCourse || ''),
    department: String(raw.department || 'General'),
    facultyVerified: role === 'ADMIN' && raw.accountStatus === 'ACTIVE',
    bio: '',
  };
}

export async function loginWithBackend(input: {
  role: UserRole;
  username: string;
  password: string;
  schoolCode?: string;
}): Promise<UserProfile> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = (await res.json()) as { user?: Record<string, unknown>; error?: string };
  if (!res.ok || !data.user) {
    throw new Error(data.error || 'Login failed. Check your username and password.');
  }
  const profile = backendUserToProfile(data.user);
  const db = readDb();
  db.users[profile.userId] = profile;
  writeDb(db);
  localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
  sessionListeners.forEach((fn) => fn(profile));
  return profile;
}

export async function registerWithBackend(input: Record<string, unknown>): Promise<{
  user: UserProfile;
  pendingApproval: boolean;
  recoveryCode: string;
}> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = (await res.json()) as {
    user?: Record<string, unknown>;
    pendingApproval?: boolean;
    recoveryCode?: string;
    error?: string;
  };
  if (!res.ok || !data.user) {
    throw new Error(data.error || 'Registration failed.');
  }
  const profile = backendUserToProfile(data.user);
  if (!data.pendingApproval) {
    const db = readDb();
    db.users[profile.userId] = profile;
    writeDb(db);
    localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    sessionListeners.forEach((fn) => fn(profile));
  }
  return {
    user: profile,
    pendingApproval: Boolean(data.pendingApproval),
    recoveryCode: String(data.recoveryCode || ''),
  };
}

export async function recoverAccountWithBackend(input: {
  role: UserRole;
  username: string;
  recoveryCode: string;
  newPassword: string;
}): Promise<void> {
  const res = await fetch('/api/auth/recover', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Unable to reset password.');
  }
}

export function subscribeActiveSession(
  cb: (profile: UserProfile | null) => void
): () => void {
  sessionListeners.add(cb);
  cb(getActiveSessionProfile());
  void hydrateFromBackend();
  return () => {
    sessionListeners.delete(cb);
  };
}

export function signInWithRole(input: {
  fullName: string;
  role: UserRole;
  rollNumber?: string;
  institution?: string;
  academicLevel?: string;
  department?: string;
  adminId?: string;
  adminPassword?: string;
}): UserProfile {
  const db = readDb();

  if (input.role === 'ADMIN') {
    const enteredId = (input.adminId || '').trim().toLowerCase();
    const enteredPass = input.adminPassword || '';
    if (enteredId !== FACULTY_ADMIN_ID || enteredPass !== FACULTY_ADMIN_PASSWORD) {
      throw new Error('Invalid Administrator credentials. Please check Admin ID and Password.');
    }
    const cleanName = input.fullName.trim() || 'Platform Administrator';
    const userId = 'faculty_admin';
    const existing = db.users[userId];
    const profile: UserProfile = {
      id: userId,
      userId,
      fullName: cleanName,
      rollNumber: 'ADMIN',
      email: 'admin@atoai.local',
      role: 'ADMIN',
      institution: input.institution?.trim() || existing?.institution || 'A to AI Administration',
      academicLevel: 'Administrator',
      department: input.department?.trim() || existing?.department || 'Administration',
      facultyVerified: true,
      bio: existing?.bio || '',
    };
    db.users[userId] = profile;
    writeDb(db);
    localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    sessionListeners.forEach((fn) => fn(profile));
    return profile;
  }

  const cleanName = input.fullName.trim();
  const cleanRoll = (input.rollNumber || '').trim().toUpperCase();
  const cleanInstitution = (input.institution || '').trim();

  if (cleanName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!cleanRoll) {
    throw new Error('Please enter your Roll Number.');
  }
  if (cleanInstitution.length < 2) {
    throw new Error(
      input.role === 'SCHOOL_STUDENT'
        ? 'Please enter your School Name.'
        : 'Please enter your University / College Name.'
    );
  }

  const rollSlug = cleanRoll.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const instSlug = cleanInstitution.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 16);
  const prefix = input.role === 'SCHOOL_STUDENT' ? 'school' : 'uni';
  const userId = `${prefix}_${rollSlug}_${instSlug}`;
  const existing = db.users[userId];

  const profile: UserProfile = existing
    ? {
        ...existing,
        fullName: cleanName,
        rollNumber: cleanRoll,
        institution: cleanInstitution,
        academicLevel:
          input.academicLevel?.trim() ||
          existing.academicLevel ||
          (input.role === 'SCHOOL_STUDENT' ? 'Class 9' : 'B.Tech CSE'),
      }
    : {
        id: userId,
        userId,
        fullName: cleanName,
        rollNumber: cleanRoll,
        email: `${rollSlug}@atoai.local`,
        role: input.role,
        institution: cleanInstitution,
        academicLevel:
          input.academicLevel?.trim() ||
          (input.role === 'SCHOOL_STUDENT' ? 'Class 9' : 'B.Tech CSE'),
        department: input.department?.trim() || 'General',
        facultyVerified: false,
        bio: '',
      };

  db.users[userId] = profile;
  writeDb(db);
  localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
  sessionListeners.forEach((fn) => fn(profile));
  return profile;
}

export function signOutRoleSession(): void {
  localStorage.removeItem(SESSION_KEY);
  sessionListeners.forEach((fn) => fn(null));
  void fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {});
}

function getCurrentUserOrThrow(): UserProfile {
  const session = getActiveSessionProfile();
  if (!session) throw new Error('Please sign in with a role first.');
  return session;
}

// --- Profile & Notifications ---

export function subscribeProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void,
  _onError: (err: Error) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.users[uid] || getActiveSessionProfile());
  });
}

export async function createUserProfile(input: {
  fullName: string;
  email: string;
  role: UserRole;
  institution: string;
  academicLevel: string;
  department: string;
  bio: string;
}): Promise<void> {
  signInWithRole(input);
}

export async function verifyFacultyAccount(): Promise<void> {
  // No verification gate required
}

export async function updateUserProfile(input: {
  fullName: string;
  institution: string;
  academicLevel: string;
  department: string;
  bio: string;
}): Promise<void> {
  const cur = getCurrentUserOrThrow();
  const db = readDb();
  const updated: UserProfile = {
    ...cur,
    fullName: input.fullName.trim().slice(0, 100) || cur.fullName,
    institution: input.institution.trim().slice(0, 140),
    academicLevel: input.academicLevel.trim().slice(0, 80),
    department: input.department.trim().slice(0, 100),
    bio: input.bio.trim().slice(0, 400),
  };
  db.users[cur.userId] = updated;
  writeDb(db);
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  sessionListeners.forEach((fn) => fn(updated));
}

export function subscribeNotifications(
  uid: string,
  onData: (items: AppNotification[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.notifications.filter((n) => n.userId === uid));
  });
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  const db = readDb();
  db.notifications = db.notifications.map((n) =>
    n.id === notificationId ? { ...n, read: true } : n
  );
  writeDb(db);
}

// --- Courses, Units, Lessons, Announcements, Enrollments ---

export function subscribePublishedCourses(onData: (items: Course[]) => void): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.courses.filter((c) => c.published));
  });
}

export function subscribeFacultyCourses(
  _facultyId: string,
  onData: (items: Course[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.courses);
  });
}

export function subscribeCourseDetails(
  courseId: string,
  _facultyOwnerId: string | null,
  callbacks: {
    onUnits: (items: CourseUnit[]) => void;
    onLessons: (items: Lesson[]) => void;
    onAnnouncements: (items: Announcement[]) => void;
  }
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    callbacks.onUnits(
      db.units.filter((u) => u.courseId === courseId).sort((a, b) => a.orderIndex - b.orderIndex)
    );
    callbacks.onLessons(
      db.lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.orderIndex - b.orderIndex)
    );
    callbacks.onAnnouncements(db.announcements.filter((a) => a.courseId === courseId));
  });
}

export function subscribeAllAnnouncements(
  onData: (items: Announcement[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.announcements.filter((a) => a.published !== false));
  });
}

export function subscribeEnrollments(
  userId: string,
  isFaculty: boolean,
  onData: (items: Enrollment[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(isFaculty ? db.enrollments : db.enrollments.filter((e) => e.studentId === userId));
  });
}

export async function createCourse(input: {
  faculty: UserProfile;
  title: string;
  description: string;
  subject: string;
  academicLevel: AcademicLevel;
  requireAllLessons: boolean;
  requireAssignments: boolean;
  minQuizScore: number;
  requireFinalExam: boolean;
  classCode?: string;
}): Promise<string> {
  const db = readDb();
  const title = input.title.trim();
  const description = input.description.trim();
  const subject = input.subject.trim();
  if (title.length < 3) throw new Error('Course title must be at least 3 characters.');
  if (description.length < 5) throw new Error('Description must be at least 5 characters.');
  if (subject.length < 2) throw new Error('Subject is required.');

  const courseId = shortId('crs', 10);
  const classCode = (
    input.classCode?.trim() || crypto.randomUUID().replace(/-/g, '').slice(0, 6)
  )
    .toUpperCase()
    .slice(0, 20);

  db.courses.unshift({
    id: courseId,
    facultyId: input.faculty.userId,
    facultyName: input.faculty.fullName || 'Faculty Admin',
    title,
    description,
    subject,
    academicLevel: input.academicLevel,
    classCode,
    published: true,
    requireAllLessons: input.requireAllLessons,
    requireAssignments: input.requireAssignments,
    minQuizScore: Math.max(0, Math.min(100, Math.round(input.minQuizScore))),
    requireFinalExam: input.requireFinalExam,
    unitCount: 0,
    lessonCount: 0,
    enrolledCount: 0,
    createdAt: { seconds: Math.floor(Date.now() / 1000) },
  });
  writeDb(db);
  return courseId;
}

export async function addCourseUnit(
  course: Course,
  title: string,
  description: string,
  orderIndex: number
): Promise<string> {
  const cur = getCurrentUserOrThrow();
  if (title.trim().length < 2) throw new Error('Unit title must be at least 2 characters.');
  const db = readDb();
  const unitId = shortId('unit', 10);
  db.units.push({
    id: unitId,
    courseId: course.id,
    facultyId: cur.userId,
    published: true,
    title: title.trim(),
    description: description.trim(),
    orderIndex,
  });
  db.courses = db.courses.map((c) =>
    c.id === course.id ? { ...c, unitCount: c.unitCount + 1 } : c
  );
  writeDb(db);
  return unitId;
}

export async function addCourseLesson(
  course: Course,
  input: {
    unitId: string;
    title: string;
    summary: string;
    content: string;
    simpleAnalogies: string;
    codeSnippet: string;
    resourceUrl: string;
    activityPrompt: string;
    quizQuestion: string;
    quizOptions: string[];
    quizCorrectIndex: number;
    orderIndex: number;
    durationMinutes: number;
  }
): Promise<string> {
  const cur = getCurrentUserOrThrow();
  if (input.title.trim().length < 2) throw new Error('Lesson title is required.');
  if (input.content.trim().length < 5) throw new Error('Lesson content must be at least 5 characters.');
  const db = readDb();
  const lessonId = shortId('les', 10);
  const safeOptions = input.quizOptions.map((o) => o.trim()).filter(Boolean).slice(0, 6);
  const safeCorrectIdx =
    safeOptions.length === 0
      ? 0
      : Math.max(0, Math.min(safeOptions.length - 1, Math.round(input.quizCorrectIndex)));

  db.lessons.push({
    id: lessonId,
    courseId: course.id,
    unitId: input.unitId,
    facultyId: cur.userId,
    published: true,
    title: input.title.trim(),
    summary: input.summary.trim(),
    content: input.content.trim(),
    simpleAnalogies: input.simpleAnalogies.trim(),
    codeSnippet: input.codeSnippet.trim(),
    resourceUrl: input.resourceUrl.trim(),
    activityPrompt: input.activityPrompt.trim(),
    quizQuestion: input.quizQuestion.trim(),
    quizOptions: safeOptions,
    quizCorrectIndex: safeCorrectIdx,
    orderIndex: input.orderIndex,
    durationMinutes: Math.max(1, Math.min(600, Math.round(input.durationMinutes))),
  });
  db.courses = db.courses.map((c) =>
    c.id === course.id ? { ...c, lessonCount: c.lessonCount + 1 } : c
  );
  writeDb(db);
  return lessonId;
}

export async function postCourseAnnouncement(
  course: Course,
  facultyName: string,
  title: string,
  body: string
): Promise<void> {
  const cur = getCurrentUserOrThrow();
  if (title.trim().length < 2 || body.trim().length < 2) {
    throw new Error('Announcement title and message are required.');
  }
  const db = readDb();
  db.announcements.unshift({
    id: shortId('ann', 10),
    courseId: course.id,
    courseTitle: course.title,
    targetLevel: course.academicLevel,
    facultyId: cur.userId,
    facultyName,
    published: true,
    title: title.trim(),
    body: body.trim(),
  });
  writeDb(db);
}

export async function postPortalAnnouncement(
  facultyName: string,
  title: string,
  body: string,
  targetLevel: AcademicLevel
): Promise<void> {
  const cur = getCurrentUserOrThrow();
  if (title.trim().length < 2 || body.trim().length < 2) {
    throw new Error('Announcement title and message are required.');
  }
  const db = readDb();
  db.announcements.unshift({
    id: shortId('ann', 10),
    courseId: 'portal_broadcast',
    courseTitle: ACADEMIC_LEVEL_LABELS[targetLevel] || 'All Portals',
    targetLevel,
    facultyId: cur.userId,
    facultyName,
    published: true,
    title: title.trim(),
    body: body.trim(),
  });
  writeDb(db);
}

export async function enrollInCourse(course: Course, student: UserProfile): Promise<void> {
  const db = readDb();
  const enrollmentId = `${course.id}_${student.userId}`;
  if (db.enrollments.some((e) => e.id === enrollmentId)) return;

  db.enrollments.unshift({
    id: enrollmentId,
    courseId: course.id,
    courseTitle: course.title,
    courseSubject: course.subject,
    academicLevel: course.academicLevel,
    facultyId: course.facultyId,
    facultyName: course.facultyName,
    studentId: student.userId,
    studentName: student.fullName,
    completedLessonIds: [],
    completedActivityIds: [],
    quizScores: {},
    averageQuizScore: 0,
    progressPercent: 0,
    courseCompleted: false,
  });
  db.courses = db.courses.map((c) =>
    c.id === course.id ? { ...c, enrolledCount: c.enrolledCount + 1 } : c
  );
  db.notifications.unshift({
    id: shortId('notif', 12),
    userId: student.userId,
    title: `Enrolled in ${course.title}`,
    body: `You joined ${course.title} (${course.classCode}).`,
    category: 'ENROLLMENT',
    read: false,
    referenceId: course.id,
  });
  writeDb(db);
}

export async function enrollByClassCode(classCode: string, student: UserProfile): Promise<Course> {
  const normalized = classCode.trim().toUpperCase();
  if (normalized.length < 4) throw new Error('Enter a valid class code.');
  const db = readDb();
  const course = db.courses.find(
    (c) => c.published && c.classCode.toUpperCase() === normalized
  );
  if (!course) throw new Error(`No published course found for code ${normalized}.`);
  await enrollInCourse(course, student);
  return course;
}

export async function recordLessonProgress(input: {
  course: Course;
  enrollment: Enrollment;
  lessonsInCourse: Lesson[];
  lessonId: string;
  markLessonComplete: boolean;
  markActivityComplete: boolean;
  quizScorePercent: number | null;
  student: UserProfile;
  assignmentsCompleted: boolean;
  finalExamPassed: boolean;
}): Promise<boolean> {
  const db = readDb();
  const enrollmentId = `${input.course.id}_${input.student.userId}`;

  const newLessons = Array.from(
    new Set([
      ...input.enrollment.completedLessonIds,
      ...(input.markLessonComplete ? [input.lessonId] : []),
    ])
  );
  const newActivities = Array.from(
    new Set([
      ...input.enrollment.completedActivityIds,
      ...(input.markActivityComplete ? [input.lessonId] : []),
    ])
  );
  const newQuizScores = { ...input.enrollment.quizScores };
  if (input.quizScorePercent !== null) {
    newQuizScores[input.lessonId] = Math.max(0, Math.min(100, Math.round(input.quizScorePercent)));
  }

  const scoreValues = Object.values(newQuizScores);
  const avgQuiz =
    scoreValues.length === 0
      ? 0
      : Math.floor(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length);
  const totalLessons = Math.max(1, input.lessonsInCourse.length);
  const progressPct = Math.max(0, Math.min(100, Math.floor((newLessons.length / totalLessons) * 100)));

  const lessonsSatisfied = input.course.requireAllLessons
    ? input.lessonsInCourse.length > 0 && input.lessonsInCourse.every((l) => newLessons.includes(l.id))
    : newLessons.length > 0;
  const quizSatisfied = input.course.minQuizScore > 0 ? avgQuiz >= input.course.minQuizScore : true;
  const assignmentsSatisfied = input.course.requireAssignments ? input.assignmentsCompleted : true;
  const examSatisfied = input.course.requireFinalExam ? input.finalExamPassed : true;

  const nowCompleted = lessonsSatisfied && quizSatisfied && assignmentsSatisfied && examSatisfied;
  const justCompleted = nowCompleted && !input.enrollment.courseCompleted;

  db.enrollments = db.enrollments.map((e) =>
    e.id === enrollmentId
      ? {
          ...e,
          completedLessonIds: newLessons,
          completedActivityIds: newActivities,
          quizScores: newQuizScores,
          averageQuizScore: avgQuiz,
          progressPercent: progressPct,
          courseCompleted: e.courseCompleted || nowCompleted,
        }
      : e
  );

  let certificateNewlyIssued = false;
  if (justCompleted && !db.certificates.some((c) => c.id === enrollmentId)) {
    const year = new Date().getFullYear();
    const certNumber = `A2AI-${year}-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`;
    const token = `VER_${crypto.randomUUID().replace(/-/g, '').slice(0, 16).toUpperCase()}`;
    const nowMillis = Date.now();

    db.certificates.unshift({
      id: enrollmentId,
      certificateNumber: certNumber,
      verificationToken: token,
      studentId: input.student.userId,
      studentName: input.student.fullName,
      courseId: input.course.id,
      courseName: input.course.title,
      courseSubject: input.course.subject,
      facultyId: input.course.facultyId,
      facultyName: input.course.facultyName,
      completionDateMillis: nowMillis,
      status: 'VALID',
      revocationReason: '',
      revokedBy: '',
      revokedAtMillis: 0,
    });

    db.verifications[token] = {
      id: token,
      certificateNumber: certNumber,
      verificationToken: token,
      studentName: input.student.fullName,
      courseId: input.course.id,
      courseName: input.course.title,
      facultyId: input.course.facultyId,
      issuingPlatform: 'A to AI',
      completionDateMillis: nowMillis,
      status: 'VALID',
      revocationReason: '',
    };

    db.notifications.unshift({
      id: shortId('notif', 12),
      userId: input.student.userId,
      title: 'Course Completed — Certificate Ready!',
      body: `Congratulations! You completed ${input.course.title}. Your PDF certificate is ready.`,
      category: 'CERTIFICATE',
      read: false,
      referenceId: enrollmentId,
    });
    certificateNewlyIssued = true;
  }

  writeDb(db);
  return certificateNewlyIssued;
}

// --- Assignments ---

export function subscribeAssignments(
  _userId: string,
  isFaculty: boolean,
  onData: (items: Assignment[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(isFaculty ? db.assignments : db.assignments.filter((a) => a.published));
  });
}

export function subscribeSubmissions(
  userId: string,
  isFaculty: boolean,
  onData: (items: AssignmentSubmission[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(isFaculty ? db.submissions : db.submissions.filter((s) => s.studentId === userId));
  });
}

export async function createAssignment(input: {
  course: Course;
  title: string;
  description: string;
  instructions: string;
  dueDateMillis: number;
  maxMarks: number;
  allowedFileTypes: string;
}): Promise<string> {
  const cur = getCurrentUserOrThrow();
  if (input.title.trim().length < 3) throw new Error('Assignment title must be at least 3 characters.');
  const db = readDb();
  const id = shortId('asg', 10);
  db.assignments.unshift({
    id,
    courseId: input.course.id,
    courseTitle: input.course.title,
    facultyId: cur.userId,
    published: true,
    title: input.title.trim(),
    description: input.description.trim(),
    instructions: input.instructions.trim(),
    dueDateMillis: input.dueDateMillis,
    maxMarks: Math.max(1, Math.min(1000, Math.round(input.maxMarks))),
    allowedFileTypes: input.allowedFileTypes.trim(),
  });
  writeDb(db);
  return id;
}

export async function submitAssignment(input: {
  assignment: Assignment;
  student: UserProfile;
  answerText: string;
  attachmentName: string;
  attachmentUri: string;
}): Promise<void> {
  if (!input.answerText.trim() && !input.attachmentName.trim()) {
    throw new Error('Provide a written answer or attach a filename before submitting.');
  }
  const db = readDb();
  const submissionId = `${input.assignment.id}_${input.student.userId}`;
  const idx = db.submissions.findIndex((s) => s.id === submissionId);
  if (idx >= 0) {
    db.submissions[idx] = {
      ...db.submissions[idx],
      answerText: input.answerText.trim(),
      attachmentName: input.attachmentName.trim(),
      attachmentUri: input.attachmentUri.trim(),
    };
  } else {
    db.submissions.unshift({
      id: submissionId,
      assignmentId: input.assignment.id,
      assignmentTitle: input.assignment.title,
      courseId: input.assignment.courseId,
      facultyId: input.assignment.facultyId,
      studentId: input.student.userId,
      studentName: input.student.fullName,
      answerText: input.answerText.trim(),
      attachmentName: input.attachmentName.trim(),
      attachmentUri: input.attachmentUri.trim(),
      status: 'SUBMITTED',
      marks: 0,
      maxMarks: input.assignment.maxMarks,
      feedback: '',
    });
  }
  writeDb(db);
}

export async function gradeSubmission(
  submissionId: string,
  marks: number,
  maxMarks: number,
  feedback: string
): Promise<void> {
  const db = readDb();
  db.submissions = db.submissions.map((s) =>
    s.id === submissionId
      ? {
          ...s,
          status: 'GRADED',
          marks: Math.max(0, Math.min(maxMarks, Math.round(marks))),
          feedback: feedback.trim(),
        }
      : s
  );
  writeDb(db);
}

// --- ExamFlow ---

export function subscribeExams(
  _userId: string,
  isFaculty: boolean,
  onData: (items: Exam[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(
      isFaculty
        ? db.exams
        : db.exams.filter((e) => ['SCHEDULED', 'LIVE', 'COMPLETED'].includes(e.status))
    );
  });
}

export function subscribeExamAttempts(
  userId: string,
  isFaculty: boolean,
  onData: (items: ExamAttempt[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(isFaculty ? db.attempts : db.attempts.filter((a) => a.studentId === userId));
  });
}

export async function createExamWithKey(input: {
  course: Course;
  targetLevel?: AcademicLevel;
  faculty: UserProfile;
  title: string;
  description: string;
  instructions: string;
  status: ExamStatus;
  startTimeMillis: number;
  endTimeMillis: number;
  durationMinutes: number;
  passingMarks: number;
  maxAttempts: number;
  negativeMarking: boolean;
  negativeMarksPerWrong: number;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  resultsPublished: boolean;
  draftQuestions: ExamDraftQuestion[];
}): Promise<string> {
  if (input.title.trim().length < 3) throw new Error('Exam title must be at least 3 characters.');
  if (input.draftQuestions.length === 0) throw new Error('Add at least one question.');

  const db = readDb();
  const examId = shortId('exm', 10);
  const accessToken = `EXAM_${crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()}`;
  const totalMarks = Math.max(
    1,
    input.draftQuestions.reduce((acc, q) => acc + q.question.marks, 0)
  );
  const safePassing = Math.max(0, Math.min(totalMarks, Math.round(input.passingMarks)));
  const safeDuration = Math.max(1, Math.min(360, Math.round(input.durationMinutes)));
  const resolvedTarget: AcademicLevel = input.targetLevel || input.course.academicLevel || 'ALL';

  const answers: ExamAnswerKey['answers'] = {};
  for (const dq of input.draftQuestions) {
    answers[dq.question.questionId] = {
      correctIndices: dq.answerKey.correctIndices,
      expectedText: dq.answerKey.expectedText,
    };
  }

  db.exams.unshift({
    id: examId,
    courseId: input.course.id,
    courseTitle: input.course.title,
    targetLevel: resolvedTarget,
    facultyId: input.faculty.userId,
    facultyName: input.faculty.fullName || 'Faculty Admin',
    title: input.title.trim(),
    description: input.description.trim(),
    instructions: input.instructions.trim(),
    accessToken,
    status: input.status,
    startTimeMillis: input.startTimeMillis,
    endTimeMillis: Math.max(input.startTimeMillis, input.endTimeMillis),
    durationMinutes: safeDuration,
    totalMarks,
    passingMarks: safePassing,
    maxAttempts: Math.max(1, Math.min(10, Math.round(input.maxAttempts))),
    negativeMarking: input.negativeMarking,
    negativeMarksPerWrong: input.negativeMarksPerWrong,
    randomizeQuestions: input.randomizeQuestions,
    randomizeOptions: input.randomizeOptions,
    resultsPublished: input.resultsPublished,
    questions: input.draftQuestions.map((dq) => dq.question),
  });

  db.answerKeys[examId] = {
    id: examId,
    examId,
    facultyId: input.faculty.userId,
    answers,
  };

  if (input.status === 'LIVE') {
    db.announcements.unshift({
      id: shortId('ann', 10),
      courseId: input.course.id,
      courseTitle: `${ACADEMIC_LEVEL_LABELS[resolvedTarget] || 'Live'} QR Exam`,
      targetLevel: resolvedTarget,
      facultyId: input.faculty.userId,
      facultyName: input.faculty.fullName || 'Faculty Admin',
      published: true,
      title: `New Timed QR Test: ${input.title.trim()}`,
      body: `Time limit: ${safeDuration} min · Open ExamFlow and scan QR (Token: ${accessToken})`,
    });
  }

  writeDb(db);
  return examId;
}

export async function updateExamStatus(examId: string, newStatus: ExamStatus): Promise<void> {
  const db = readDb();
  db.exams = db.exams.map((e) => (e.id === examId ? { ...e, status: newStatus } : e));
  writeDb(db);
}

export async function findExamByQrOrToken(examId: string | null, token: string): Promise<Exam> {
  const db = readDb();
  const exam = examId
    ? db.exams.find((e) => e.id === examId)
    : db.exams.find((e) => e.accessToken.toUpperCase() === token.trim().toUpperCase());
  if (!exam) throw new Error('Exam not found or not published yet.');
  if (token && exam.accessToken.toUpperCase() !== token.trim().toUpperCase()) {
    throw new Error('Invalid ExamFlow QR security token.');
  }
  return exam;
}

export async function startOrResumeExamAttempt(
  exam: Exam,
  student: UserProfile,
  existingAttempts: ExamAttempt[]
): Promise<ExamAttempt> {
  const nowMillis = Date.now();
  const inProgress = existingAttempts.find(
    (a) => a.examId === exam.id && a.status === 'IN_PROGRESS'
  );
  if (inProgress) {
    if (inProgress.expiresAtMillis > nowMillis) {
      return inProgress;
    }
    // Auto-close expired in-progress attempt so student isn't stuck on stale timer
    const dbExpired = readDb();
    dbExpired.attempts = dbExpired.attempts.map((a) =>
      a.id === inProgress.id ? { ...a, status: 'SUBMITTED', submittedAtMillis: inProgress.expiresAtMillis } : a
    );
    writeDb(dbExpired);
  }

  const completedCount = existingAttempts.filter(
    (a) => a.examId === exam.id && (a.status !== 'IN_PROGRESS' || a.expiresAtMillis <= nowMillis)
  ).length;
  if (completedCount >= exam.maxAttempts) {
    throw new Error(`Maximum attempts (${exam.maxAttempts}) reached for this exam.`);
  }
  if (exam.status !== 'LIVE') {
    throw new Error(`Exam is currently ${exam.status}. You can only start when LIVE.`);
  }

  const attemptNumber = completedCount + 1;
  const attemptId = `att_${exam.id.slice(0, 8)}_${student.userId.slice(0, 12)}_${attemptNumber}`;
  const attempt: ExamAttempt = {
    id: attemptId,
    examId: exam.id,
    examTitle: exam.title,
    courseId: exam.courseId,
    facultyId: exam.facultyId,
    studentId: student.userId,
    studentName: student.fullName,
    attemptNumber,
    status: 'IN_PROGRESS',
    startedAtMillis: nowMillis,
    expiresAtMillis: nowMillis + exam.durationMinutes * 60_000,
    submittedAtMillis: 0,
    answers: {},
    questionScores: {},
    score: 0,
    totalMarks: exam.totalMarks,
    passed: false,
  };

  const db = readDb();
  db.attempts.unshift(attempt);
  writeDb(db);
  return attempt;
}

export async function autosaveExamAttemptAnswers(
  attemptId: string,
  answers: Record<string, StudentQuestionAnswer>
): Promise<void> {
  const db = readDb();
  db.attempts = db.attempts.map((a) => (a.id === attemptId ? { ...a, answers } : a));
  writeDb(db);
}

export async function submitExamAttempt(
  attemptId: string,
  answers: Record<string, StudentQuestionAnswer>
): Promise<void> {
  const db = readDb();
  db.attempts = db.attempts.map((a) =>
    a.id === attemptId
      ? { ...a, answers, status: 'SUBMITTED', submittedAtMillis: Date.now() }
      : a
  );
  writeDb(db);
}

export async function autoEvaluateExamAttempts(
  exam: Exam,
  attempts: ExamAttempt[]
): Promise<number> {
  const db = readDb();
  const keyDoc = db.answerKeys[exam.id];
  if (!keyDoc) throw new Error('Answer key not found for exam.');

  let gradedCount = 0;
  const targetIds = new Set(attempts.filter((a) => a.status !== 'IN_PROGRESS').map((a) => a.id));

  db.attempts = db.attempts.map((attempt) => {
    if (!targetIds.has(attempt.id)) return attempt;
    const scores: Record<string, number> = { ...attempt.questionScores };
    let totalScore = 0;

    for (const q of exam.questions) {
      const studentAns = attempt.answers[q.questionId];
      const key = keyDoc.answers[q.questionId];

      if (q.type === 'MCQ' || q.type === 'TRUE_FALSE' || q.type === 'MSQ') {
        const selected = new Set(studentAns?.selectedIndices || []);
        const expected = new Set(key?.correctIndices || []);
        const sameSize = selected.size === expected.size;
        const allMatch = sameSize && Array.from(selected).every((v) => expected.has(v));
        const earned =
          selected.size === 0
            ? 0
            : allMatch
              ? q.marks
              : exam.negativeMarking
                ? -exam.negativeMarksPerWrong
                : 0;
        scores[q.questionId] = Math.max(0, Math.round(earned));
        totalScore += earned;
      } else if (q.type === 'SHORT_ANSWER') {
        const ansText = (studentAns?.textAnswer || '').trim().toLowerCase();
        const expectedText = (key?.expectedText || '').trim().toLowerCase();
        const earned =
          expectedText && ansText === expectedText ? q.marks : scores[q.questionId] || 0;
        scores[q.questionId] = Math.max(0, Math.round(earned));
        totalScore += earned;
      } else {
        totalScore += scores[q.questionId] || 0;
      }
    }

    const finalScore = Math.max(0, Math.min(exam.totalMarks, Math.round(totalScore)));
    const passed = finalScore >= exam.passingMarks;
    gradedCount++;
    return {
      ...attempt,
      questionScores: scores,
      score: finalScore,
      passed,
      status: 'EVALUATED',
    };
  });

  writeDb(db);
  return gradedCount;
}

export async function saveManualQuestionMarks(
  exam: Exam,
  attempt: ExamAttempt,
  updatedQuestionScores: Record<string, number>
): Promise<void> {
  const db = readDb();
  const sum = Object.values(updatedQuestionScores).reduce((a, b) => a + b, 0);
  const finalScore = Math.max(0, Math.min(exam.totalMarks, Math.round(sum)));
  const passed = finalScore >= exam.passingMarks;

  db.attempts = db.attempts.map((a) =>
    a.id === attempt.id
      ? {
          ...a,
          questionScores: updatedQuestionScores,
          score: finalScore,
          passed,
          status: 'EVALUATED',
        }
      : a
  );
  writeDb(db);
}

export function buildExamResultsCsv(exam: Exam, attempts: ExamAttempt[]): string {
  const rows = ['Student Name,Attempt #,Status,Score,Total Marks,Passed'];
  for (const a of attempts.filter((x) => x.examId === exam.id)) {
    const safeName = `"${a.studentName.replace(/"/g, '""')}"`;
    rows.push(`${safeName},${a.attemptNumber},${a.status},${a.score},${a.totalMarks},${a.passed}`);
  }
  return rows.join('\n');
}

// --- Certificates ---

export function subscribeCertificates(
  userId: string,
  isFaculty: boolean,
  onData: (items: CourseCertificate[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(isFaculty ? db.certificates : db.certificates.filter((c) => c.studentId === userId));
  });
}

export async function verifyCertificateByToken(token: string): Promise<CertificateVerification> {
  const cleaned = token.trim().replace(/^atoai:\/\/verify\//, '').trim();
  if (cleaned.length < 6) throw new Error('Enter a valid certificate verification token.');
  const db = readDb();
  const record = db.verifications[cleaned];
  if (!record) throw new Error(`No certificate found for token ${cleaned}.`);
  return record;
}

export async function revokeCertificate(
  certificate: CourseCertificate,
  reason: string
): Promise<void> {
  const cur = getCurrentUserOrThrow();
  if (reason.trim().length < 4) throw new Error('Provide a revocation reason (min 4 characters).');
  const db = readDb();
  db.certificates = db.certificates.map((c) =>
    c.id === certificate.id
      ? {
          ...c,
          status: 'REVOKED',
          revocationReason: reason.trim(),
          revokedBy: cur.userId,
          revokedAtMillis: Date.now(),
        }
      : c
  );
  if (db.verifications[certificate.verificationToken]) {
    db.verifications[certificate.verificationToken] = {
      ...db.verifications[certificate.verificationToken],
      status: 'REVOKED',
      revocationReason: reason.trim(),
    };
  }
  writeDb(db);
}

// --- Ask A to AI Documents & Conversations ---

export function subscribeUserDocuments(
  uid: string,
  onData: (items: UserDocument[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.documents.filter((d) => d.userId === uid));
  });
}

export async function saveUploadedDocument(
  title: string,
  extracted: ExtractedDocument
): Promise<UserDocument> {
  const cur = getCurrentUserOrThrow();
  const db = readDb();
  const docItem: UserDocument = {
    id: shortId('doc', 10),
    userId: cur.userId,
    title: (title.trim() || extracted.fileName).slice(0, 140),
    fileName: extracted.fileName,
    mimeType: extracted.mimeType,
    textPreview: extracted.textPreview.slice(0, 1000),
    chunkCount: extracted.chunks.length,
    chunks: extracted.chunks.slice(0, 35),
  };
  db.documents.unshift(docItem);
  writeDb(db);
  return docItem;
}

export async function deleteUserDocument(docId: string): Promise<void> {
  const db = readDb();
  db.documents = db.documents.filter((d) => d.id !== docId);
  writeDb(db);
}

export function subscribeAiConversations(
  uid: string,
  onData: (items: AiConversation[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.conversations.filter((c) => c.userId === uid));
  });
}

export function subscribeAiMessages(
  _uid: string,
  conversationId: string,
  onData: (items: AiMessage[]) => void
): () => void {
  return subscribeStore(() => {
    const db = readDb();
    onData(db.messages[conversationId] || []);
  });
}

export async function createAiConversation(
  title: string,
  roleContext: string,
  documentId?: string | null
): Promise<string> {
  const cur = getCurrentUserOrThrow();
  const db = readDb();
  const convId = shortId('conv', 10);
  db.conversations.unshift({
    id: convId,
    userId: cur.userId,
    title: (title.trim() || 'Ask A to AI Session').slice(0, 160),
    roleContext,
    documentId: documentId || null,
  });
  db.messages[convId] = [];
  writeDb(db);
  return convId;
}

export async function saveAiMessage(
  conversationId: string,
  sender: 'USER' | 'AI',
  text: string
): Promise<void> {
  const cur = getCurrentUserOrThrow();
  const db = readDb();
  const list = db.messages[conversationId] || [];
  list.push({
    id: `msg_${Date.now()}_${crypto.randomUUID().slice(0, 6)}`,
    userId: cur.userId,
    sender,
    text: text.slice(0, 24000),
  });
  db.messages[conversationId] = list;
  writeDb(db);
}

export async function deleteAiConversation(conversationId: string): Promise<void> {
  const db = readDb();
  db.conversations = db.conversations.filter((c) => c.id !== conversationId);
  delete db.messages[conversationId];
  writeDb(db);
}

export async function publishCuratedCurriculum(
  faculty: UserProfile,
  seeds: CuratedCourseSeed[],
  existingCourses: Course[]
): Promise<number> {
  const existingCodes = new Set(existingCourses.map((c) => c.classCode.toUpperCase()));
  let createdCount = 0;
  for (const seed of seeds) {
    if (existingCodes.has(seed.classCode.toUpperCase())) continue;
    const courseId = await createCourse({
      faculty,
      title: seed.title,
      description: seed.description,
      subject: seed.subject,
      academicLevel: seed.academicLevel,
      requireAllLessons: true,
      requireAssignments: false,
      minQuizScore: 60,
      requireFinalExam: false,
      classCode: seed.classCode,
    });
    const stub: Course = {
      id: courseId,
      facultyId: faculty.userId,
      facultyName: faculty.fullName,
      title: seed.title,
      description: seed.description,
      subject: seed.subject,
      academicLevel: seed.academicLevel,
      classCode: seed.classCode,
      published: true,
      requireAllLessons: true,
      requireAssignments: false,
      minQuizScore: 60,
      requireFinalExam: false,
      unitCount: 0,
      lessonCount: 0,
      enrolledCount: 0,
    };
    const unitId = await addCourseUnit(stub, seed.unitTitle, seed.unitDescription, 0);
    for (let i = 0; i < seed.lessons.length; i++) {
      await addCourseLesson(stub, { ...seed.lessons[i], unitId, resourceUrl: '', orderIndex: i });
    }
    createdCount++;
  }
  return createdCount;
}
