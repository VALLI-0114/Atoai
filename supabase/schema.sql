-- ============================================================================
-- A to AI — Supabase PostgreSQL Database Schema (No Email Auth)
-- Compatible with PostgreSQL 15+ / Supabase SQL Editor
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Independent Username + Role User Accounts (Zero Email Columns)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL CHECK (role IN ('SCHOOL_STUDENT', 'UNIVERSITY_STUDENT', 'FACULTY')),
  username TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  -- School Student Profile Fields
  school_name TEXT DEFAULT '',
  class_grade TEXT DEFAULT '',
  student_roll_no TEXT DEFAULT '',
  preferred_language TEXT DEFAULT 'Telugu',
  -- University Student Profile Fields
  university_name TEXT DEFAULT '',
  registration_no TEXT DEFAULT '',
  department TEXT DEFAULT '',
  degree_course TEXT DEFAULT '',
  academic_year TEXT DEFAULT '',
  semester TEXT DEFAULT '',
  -- Faculty Profile Fields
  faculty_id TEXT DEFAULT '',
  designation TEXT DEFAULT '',
  specialization TEXT DEFAULT '',
  -- Security & Non-Email Recovery
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (role, username)
);

-- 2. Server-Side HTTP-Only Cookie Sessions
CREATE TABLE IF NOT EXISTS public.auth_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  expires_at BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Courses (School + University + Faculty Authored)
CREATE TABLE IF NOT EXISTS public.courses (
  id TEXT PRIMARY KEY,
  class_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  academic_level TEXT NOT NULL CHECK (academic_level IN ('SCHOOL', 'UNIVERSITY', 'ALL')),
  faculty_id UUID REFERENCES public.users(id),
  faculty_name TEXT NOT NULL DEFAULT 'Faculty Admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  require_all_lessons BOOLEAN NOT NULL DEFAULT TRUE,
  require_assignments BOOLEAN NOT NULL DEFAULT FALSE,
  min_quiz_score INTEGER NOT NULL DEFAULT 60,
  require_final_exam BOOLEAN NOT NULL DEFAULT FALSE,
  created_at BIGINT NOT NULL
);

-- 4. Units & Sessions (10 x 2-hour sessions for AI Fundamentals)
CREATE TABLE IF NOT EXISTS public.course_units (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 1,
  planned_hours NUMERIC(4,1) NOT NULL DEFAULT 4.0
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  unit_id TEXT NOT NULL REFERENCES public.course_units(id) ON DELETE CASCADE,
  session_number INTEGER NOT NULL DEFAULT 1,
  planned_minutes INTEGER NOT NULL DEFAULT 60,
  title TEXT NOT NULL,
  summary TEXT DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  simple_analogies TEXT DEFAULT '',
  code_snippet TEXT DEFAULT '',
  activity_prompt TEXT DEFAULT '',
  quiz_question TEXT DEFAULT '',
  quiz_options JSONB NOT NULL DEFAULT '[]'::jsonb,
  quiz_correct_index INTEGER NOT NULL DEFAULT 0,
  order_index INTEGER NOT NULL DEFAULT 1
);

-- 5. Enrollments & Progress History
CREATE TABLE IF NOT EXISTS public.enrollments (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  course_title TEXT NOT NULL,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  progress_percent INTEGER NOT NULL DEFAULT 0,
  completed_lesson_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_activity_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  quiz_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
  last_lesson_id TEXT DEFAULT '',
  course_completed BOOLEAN NOT NULL DEFAULT FALSE,
  enrolled_at BIGINT NOT NULL,
  completed_at BIGINT DEFAULT 0,
  UNIQUE (course_id, student_id)
);

-- 6. Assignments & Practical File Submissions
CREATE TABLE IF NOT EXISTS public.assignments (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  faculty_id UUID REFERENCES public.users(id),
  title TEXT NOT NULL,
  instructions TEXT DEFAULT '',
  due_date_millis BIGINT NOT NULL,
  max_marks INTEGER NOT NULL DEFAULT 25,
  created_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.assignment_submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  text_submission TEXT DEFAULT '',
  attachment_name TEXT DEFAULT '',
  marks_obtained INTEGER,
  feedback TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'SUBMITTED',
  submitted_at BIGINT NOT NULL
);

-- 7. QR-Gated Timed Examinations & Attempts
CREATE TABLE IF NOT EXISTS public.exams (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  target_level TEXT NOT NULL DEFAULT 'ALL',
  faculty_id UUID REFERENCES public.users(id),
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  instructions TEXT DEFAULT '',
  access_token TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'LIVE',
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  total_marks INTEGER NOT NULL DEFAULT 15,
  passing_marks INTEGER NOT NULL DEFAULT 9,
  max_attempts INTEGER NOT NULL DEFAULT 3,
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.exam_attempts (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  exam_title TEXT NOT NULL,
  course_id TEXT NOT NULL,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  attempt_number INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'IN_PROGRESS',
  started_at_millis BIGINT NOT NULL,
  expires_at_millis BIGINT NOT NULL,
  submitted_at_millis BIGINT NOT NULL DEFAULT 0,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  question_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
  score INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL DEFAULT 0,
  passed BOOLEAN NOT NULL DEFAULT FALSE
);

-- 8. Announcements & Platform Sync Store
CREATE TABLE IF NOT EXISTS public.announcements (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT DEFAULT '',
  target_level TEXT NOT NULL DEFAULT 'ALL',
  faculty_id UUID REFERENCES public.users(id),
  faculty_name TEXT NOT NULL DEFAULT 'Faculty Admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.app_kv (
  k TEXT PRIMARY KEY,
  v JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at BIGINT NOT NULL
);

-- 9. Certificates & Sandbox Coding Submissions
CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  verification_token TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'ISSUED',
  issued_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.coding_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  language TEXT NOT NULL CHECK (language IN ('python', 'sql')),
  code TEXT NOT NULL,
  output TEXT NOT NULL DEFAULT '',
  passed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
