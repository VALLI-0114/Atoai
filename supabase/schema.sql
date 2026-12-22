-- ============================================================================
-- A to AI — Multi-Role Supabase PostgreSQL Schema (7 Separate Role Databases)
-- Roles: School Students, Intermediate Students, Degree Students,
--        B.Tech / University Students, Faculty (Learning), Researchers, Administrator
-- Run this in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/lxugvwblwnlwvxzzcdey/sql/new
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Registered Schools Registry (Unique School Codes)
CREATE TABLE IF NOT EXISTS public.schools (
  school_code TEXT PRIMARY KEY,
  school_name TEXT NOT NULL,
  short_prefix TEXT NOT NULL,
  principal_name TEXT DEFAULT '',
  mapped_college TEXT DEFAULT '',
  student_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.schools (school_code, school_name, short_prefix, principal_name, mapped_college, student_count)
VALUES
  ('KGBV-BHP', 'KGBV Bhogapuram School', 'bhp', 'B. Aruna', 'Miracle', 72),
  ('KGBV-NLM', 'KGBV Nellimarla School', 'nlm', 'B. Uma', 'JNTU-GV', 82),
  ('KGBV-VZM', 'KGBV Vizianagaram School', 'vzm', '', 'SITAM', 78),
  ('KGBV-GTD', 'KGBV Gantyada School', 'gtd', '', 'Lendi', 79),
  ('KGBV-DNK', 'KGBV Denkada School', 'dnk', '', 'MVGR', 84)
ON CONFLICT (school_code) DO UPDATE SET
  school_name = EXCLUDED.school_name,
  short_prefix = EXCLUDED.short_prefix,
  principal_name = EXCLUDED.principal_name,
  mapped_college = EXCLUDED.mapped_college,
  student_count = EXCLUDED.student_count;

-- 1A. Separate DB Table: School Students (Pre-provisioned KGBV Roster, Classes 8-9)
CREATE TABLE IF NOT EXISTS public.school_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'SCHOOL_STUDENT',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  school_code TEXT NOT NULL DEFAULT '',
  school_name TEXT DEFAULT '',
  class_grade TEXT DEFAULT 'Class 8th',
  student_roll_no TEXT DEFAULT '',
  preferred_language TEXT DEFAULT 'Telugu',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.school_students ADD COLUMN IF NOT EXISTS school_code TEXT NOT NULL DEFAULT '';

-- 1B. Separate DB Table: Intermediate Students (Higher Secondary 11-12)
CREATE TABLE IF NOT EXISTS public.intermediate_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'INTERMEDIATE_STUDENT',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  college_name TEXT DEFAULT '',
  class_year TEXT DEFAULT '1st Year (Class 11)',
  stream_group TEXT DEFAULT 'MPC',
  student_roll_no TEXT DEFAULT '',
  preferred_language TEXT DEFAULT 'Telugu',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1C. Separate DB Table: Degree Students (B.Sc, BCA, BBA, B.Com, B.A)
CREATE TABLE IF NOT EXISTS public.degree_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'DEGREE_STUDENT',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  college_name TEXT DEFAULT '',
  registration_no TEXT DEFAULT '',
  department TEXT DEFAULT 'Computer Applications',
  degree_course TEXT DEFAULT 'B.Sc Computer Science',
  academic_year TEXT DEFAULT '2nd Year',
  semester TEXT DEFAULT '3rd Semester',
  preferred_language TEXT DEFAULT 'Indian English',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1D. Separate DB Table: B.Tech / University Students
CREATE TABLE IF NOT EXISTS public.university_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'UNIVERSITY_STUDENT',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  university_name TEXT DEFAULT '',
  registration_no TEXT DEFAULT '',
  department TEXT DEFAULT 'Computer Science',
  degree_course TEXT DEFAULT 'B.Tech CSE',
  academic_year TEXT DEFAULT '3rd Year',
  semester TEXT DEFAULT '5th Semester',
  preferred_language TEXT DEFAULT 'Indian English',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1E. Separate DB Table: Faculty Members (Learning Portal)
CREATE TABLE IF NOT EXISTS public.faculty_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'FACULTY',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  institution_name TEXT DEFAULT '',
  faculty_id TEXT DEFAULT '',
  department TEXT DEFAULT 'AI & Data Science',
  designation TEXT DEFAULT 'Assistant Professor',
  specialization TEXT DEFAULT 'Artificial Intelligence',
  preferred_language TEXT DEFAULT 'Indian English',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1F. Separate DB Table: Researchers
CREATE TABLE IF NOT EXISTS public.researchers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'RESEARCHER',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  institution_name TEXT DEFAULT '',
  researcher_id TEXT DEFAULT '',
  research_domain TEXT DEFAULT 'AI & Machine Learning',
  research_track TEXT DEFAULT 'PhD / AI Scholar',
  preferred_language TEXT DEFAULT 'Indian English',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1G. Separate DB Table: Administrators (Platform & Exam Management)
CREATE TABLE IF NOT EXISTS public.administrators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL DEFAULT 'ADMIN',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (account_status IN ('ACTIVE', 'PENDING', 'LOCKED')),
  institution_name TEXT DEFAULT '',
  admin_id TEXT DEFAULT '',
  department TEXT DEFAULT 'Platform Administration',
  designation TEXT DEFAULT 'Lead Administrator',
  specialization TEXT DEFAULT 'Academic Operations & AI',
  preferred_language TEXT DEFAULT 'Indian English',
  recovery_code_hash TEXT NOT NULL DEFAULT '',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. HTTP-Only Cookie Sessions (Partitioned by Role)
CREATE TABLE IF NOT EXISTS public.auth_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL,
  role TEXT NOT NULL,
  expires_at BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Courses, Units & Lessons
CREATE TABLE IF NOT EXISTS public.courses (
  id TEXT PRIMARY KEY,
  class_code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  academic_level TEXT NOT NULL CHECK (academic_level IN ('SCHOOL', 'INTERMEDIATE', 'DEGREE', 'UNIVERSITY', 'FACULTY', 'RESEARCH', 'ALL')),
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  faculty_name TEXT NOT NULL DEFAULT 'Faculty Admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  require_all_lessons BOOLEAN NOT NULL DEFAULT TRUE,
  require_assignments BOOLEAN NOT NULL DEFAULT FALSE,
  min_quiz_score INTEGER NOT NULL DEFAULT 60,
  require_final_exam BOOLEAN NOT NULL DEFAULT FALSE,
  unit_count INTEGER NOT NULL DEFAULT 0,
  lesson_count INTEGER NOT NULL DEFAULT 0,
  enrolled_count INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.course_units (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  unit_id TEXT NOT NULL,
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  summary TEXT DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  simple_analogies TEXT DEFAULT '',
  code_snippet TEXT DEFAULT '',
  activity_prompt TEXT DEFAULT '',
  quiz_question TEXT DEFAULT '',
  quiz_options JSONB NOT NULL DEFAULT '[]'::jsonb,
  quiz_correct_index INTEGER NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL DEFAULT 40,
  order_index INTEGER NOT NULL DEFAULT 0
);

-- 4. Enrollments & Student Progress / Quiz Marks
CREATE TABLE IF NOT EXISTS public.enrollments (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  course_subject TEXT DEFAULT '',
  academic_level TEXT DEFAULT 'SCHOOL',
  faculty_id TEXT DEFAULT 'faculty_admin',
  faculty_name TEXT DEFAULT 'Faculty Admin',
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  progress_percent INTEGER NOT NULL DEFAULT 0,
  average_quiz_score INTEGER NOT NULL DEFAULT 0,
  completed_lesson_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_activity_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  quiz_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
  course_completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Assignments & Submissions / Marks
CREATE TABLE IF NOT EXISTS public.assignments (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  instructions TEXT DEFAULT '',
  due_date_millis BIGINT NOT NULL DEFAULT 0,
  max_marks INTEGER NOT NULL DEFAULT 100,
  allowed_file_types TEXT DEFAULT 'PDF, TXT, PY'
);

CREATE TABLE IF NOT EXISTS public.assignment_submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  assignment_title TEXT DEFAULT '',
  course_id TEXT NOT NULL,
  faculty_id TEXT DEFAULT 'faculty_admin',
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  answer_text TEXT DEFAULT '',
  attachment_name TEXT DEFAULT '',
  marks INTEGER NOT NULL DEFAULT 0,
  max_marks INTEGER NOT NULL DEFAULT 100,
  feedback TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'SUBMITTED',
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. QR-Gated Timed Exams, Answer Keys & Attempts / Marks
CREATE TABLE IF NOT EXISTS public.exams (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  target_level TEXT NOT NULL DEFAULT 'ALL',
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  faculty_name TEXT DEFAULT 'Faculty Admin',
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  instructions TEXT DEFAULT '',
  access_token TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'LIVE',
  start_time_millis BIGINT NOT NULL DEFAULT 0,
  end_time_millis BIGINT NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  total_marks INTEGER NOT NULL DEFAULT 15,
  passing_marks INTEGER NOT NULL DEFAULT 9,
  max_attempts INTEGER NOT NULL DEFAULT 3,
  results_published BOOLEAN NOT NULL DEFAULT TRUE,
  questions JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS public.exam_answer_keys (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL,
  faculty_id TEXT NOT NULL DEFAULT 'faculty_admin',
  answers JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS public.exam_attempts (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL,
  exam_title TEXT NOT NULL,
  course_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  attempt_number INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'IN_PROGRESS',
  started_at_millis BIGINT NOT NULL DEFAULT 0,
  expires_at_millis BIGINT NOT NULL DEFAULT 0,
  submitted_at_millis BIGINT NOT NULL DEFAULT 0,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  question_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
  score INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL DEFAULT 0,
  passed BOOLEAN NOT NULL DEFAULT FALSE
);

-- 7. Announcements, Notifications & Certificates
CREATE TABLE IF NOT EXISTS public.announcements (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT DEFAULT '',
  target_level TEXT NOT NULL DEFAULT 'ALL',
  faculty_id TEXT DEFAULT 'faculty_admin',
  faculty_name TEXT NOT NULL DEFAULT 'Faculty Admin',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  faculty_name TEXT DEFAULT 'Faculty Admin',
  academic_level TEXT DEFAULT 'SCHOOL',
  verification_token TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'ISSUED',
  issued_at_millis BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.notifications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT DEFAULT 'INFO',
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Ask A to AI Documents, Conversations & Coding Submissions
CREATE TABLE IF NOT EXISTS public.user_documents (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  file_type TEXT DEFAULT 'txt',
  text_preview TEXT DEFAULT '',
  chunks JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  role TEXT NOT NULL,
  document_id TEXT,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS public.coding_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('python', 'sql')),
  code TEXT NOT NULL,
  output TEXT NOT NULL DEFAULT '',
  passed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Per-Role Isolated App State Store + Shared Course Sync
CREATE TABLE IF NOT EXISTS public.app_kv (
  k TEXT PRIMARY KEY,
  v JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at BIGINT NOT NULL
);
