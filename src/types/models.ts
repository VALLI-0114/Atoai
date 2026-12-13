export type UserRole =
  | 'SCHOOL_STUDENT'
  | 'INTERMEDIATE_STUDENT'
  | 'DEGREE_STUDENT'
  | 'UNIVERSITY_STUDENT'
  | 'FACULTY'
  | 'RESEARCHER'
  | 'ADMIN';

export const USER_ROLE_META: Record<UserRole, { label: string; description: string }> = {
  SCHOOL_STUDENT: {
    label: 'School Students',
    description: 'Classes 6–10: simple analogies, visual lessons, Word/Excel/Python/ML/SQL & quizzes',
  },
  INTERMEDIATE_STUDENT: {
    label: 'Intermediate Students',
    description: 'Higher Secondary (11–12): AI logic, math foundations, Python, SQL & board exam prep',
  },
  DEGREE_STUDENT: {
    label: 'Degree Students',
    description: 'B.Sc / BCA / BBA / B.Com / B.A: applied data science, Python analytics & SQL',
  },
  UNIVERSITY_STUDENT: {
    label: 'B.Tech / University',
    description: 'Engineering & PG: ML optimization, DSA, system design, ExamFlow & certificates',
  },
  FACULTY: {
    label: 'Faculty',
    description: 'Faculty Upskilling & FDP: Generative AI pedagogy, Python/SQL labs, assessments & certificates',
  },
  RESEARCHER: {
    label: 'Researchers',
    description: 'AI & Academic Scholars: RAG architectures, experiment design, benchmarks & research AI',
  },
  ADMIN: {
    label: 'Administrator',
    description: 'Platform Administration: manage courses, school rosters, QR ExamFlow tests & student marks',
  },
};

export type AcademicLevel =
  | 'SCHOOL'
  | 'INTERMEDIATE'
  | 'DEGREE'
  | 'UNIVERSITY'
  | 'FACULTY'
  | 'RESEARCH'
  | 'ALL';

export const ACADEMIC_LEVEL_LABELS: Record<AcademicLevel, string> = {
  SCHOOL: 'School Students',
  INTERMEDIATE: 'Intermediate',
  DEGREE: 'Degree',
  UNIVERSITY: 'B.Tech / University',
  FACULTY: 'Faculty',
  RESEARCH: 'Researchers',
  ALL: 'All Portals',
};

export function roleToAcademicLevel(role: UserRole): AcademicLevel {
  switch (role) {
    case 'SCHOOL_STUDENT':
      return 'SCHOOL';
    case 'INTERMEDIATE_STUDENT':
      return 'INTERMEDIATE';
    case 'DEGREE_STUDENT':
      return 'DEGREE';
    case 'UNIVERSITY_STUDENT':
      return 'UNIVERSITY';
    case 'FACULTY':
      return 'FACULTY';
    case 'RESEARCHER':
      return 'RESEARCH';
    default:
      return 'ALL';
  }
}

export type ExamStatus = 'DRAFT' | 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED';

export type QuestionType = 'MCQ' | 'MSQ' | 'TRUE_FALSE' | 'SHORT_ANSWER' | 'DESCRIPTIVE';

export interface UserProfile {
  id: string;
  userId: string;
  username?: string;
  fullName: string;
  rollNumber?: string;
  email: string;
  role: UserRole;
  institution: string;
  schoolCode?: string;
  academicLevel: string;
  department: string;
  facultyVerified: boolean;
  bio: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserDocument {
  id: string;
  userId: string;
  title: string;
  fileName: string;
  mimeType: string;
  textPreview: string;
  chunkCount: number;
  chunks: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AiConversation {
  id: string;
  userId: string;
  title: string;
  roleContext: string;
  documentId?: string | null;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AiMessage {
  id: string;
  userId: string;
  sender: 'USER' | 'AI';
  text: string;
  createdAt?: unknown;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: string;
  read: boolean;
  referenceId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Course {
  id: string;
  facultyId: string;
  facultyName: string;
  title: string;
  description: string;
  subject: string;
  academicLevel: AcademicLevel;
  classCode: string;
  published: boolean;
  requireAllLessons: boolean;
  requireAssignments: boolean;
  minQuizScore: number;
  requireFinalExam: boolean;
  unitCount: number;
  lessonCount: number;
  enrolledCount: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CourseUnit {
  id: string;
  courseId: string;
  facultyId: string;
  published: boolean;
  title: string;
  description: string;
  orderIndex: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Lesson {
  id: string;
  courseId: string;
  unitId: string;
  facultyId: string;
  published: boolean;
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
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Announcement {
  id: string;
  courseId: string;
  courseTitle?: string;
  targetLevel?: AcademicLevel;
  facultyId: string;
  facultyName: string;
  published: boolean;
  title: string;
  body: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Enrollment {
  id: string;
  courseId: string;
  courseTitle: string;
  courseSubject: string;
  academicLevel: string;
  facultyId: string;
  facultyName: string;
  studentId: string;
  studentName: string;
  completedLessonIds: string[];
  completedActivityIds: string[];
  quizScores: Record<string, number>;
  averageQuizScore: number;
  progressPercent: number;
  courseCompleted: boolean;
  completedAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseTitle: string;
  facultyId: string;
  published: boolean;
  title: string;
  description: string;
  instructions: string;
  dueDateMillis: number;
  maxMarks: number;
  allowedFileTypes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  courseId: string;
  facultyId: string;
  studentId: string;
  studentName: string;
  answerText: string;
  attachmentName: string;
  attachmentUri: string;
  status: 'SUBMITTED' | 'GRADED';
  marks: number;
  maxMarks: number;
  feedback: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExamQuestion {
  questionId: string;
  prompt: string;
  type: QuestionType;
  options: string[];
  marks: number;
}

export interface ExamQuestionAnswerKey {
  correctIndices: number[];
  expectedText: string;
}

export interface ExamDraftQuestion {
  question: ExamQuestion;
  answerKey: ExamQuestionAnswerKey;
}

export interface StudentQuestionAnswer {
  selectedIndices: number[];
  textAnswer: string;
}

export interface Exam {
  id: string;
  courseId: string;
  courseTitle: string;
  targetLevel?: AcademicLevel;
  facultyId: string;
  facultyName: string;
  title: string;
  description: string;
  instructions: string;
  accessToken: string;
  status: ExamStatus;
  startTimeMillis: number;
  endTimeMillis: number;
  durationMinutes: number;
  totalMarks: number;
  passingMarks: number;
  maxAttempts: number;
  negativeMarking: boolean;
  negativeMarksPerWrong: number;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  resultsPublished: boolean;
  questions: ExamQuestion[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExamAnswerKey {
  id: string;
  examId: string;
  facultyId: string;
  answers: Record<string, ExamQuestionAnswerKey>;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  courseId: string;
  facultyId: string;
  studentId: string;
  studentName: string;
  attemptNumber: number;
  status: 'IN_PROGRESS' | 'SUBMITTED' | 'EVALUATED';
  startedAtMillis: number;
  expiresAtMillis: number;
  submittedAtMillis: number;
  answers: Record<string, StudentQuestionAnswer>;
  questionScores: Record<string, number>;
  score: number;
  totalMarks: number;
  passed: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CourseCertificate {
  id: string;
  certificateNumber: string;
  verificationToken: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  courseSubject: string;
  facultyId: string;
  facultyName: string;
  completionDateMillis: number;
  status: 'VALID' | 'REVOKED';
  revocationReason: string;
  revokedBy: string;
  revokedAtMillis: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertificateVerification {
  id: string;
  certificateNumber: string;
  verificationToken: string;
  studentName: string;
  courseId: string;
  courseName: string;
  facultyId: string;
  issuingPlatform: string;
  completionDateMillis: number;
  status: 'VALID' | 'REVOKED';
  revocationReason: string;
}

export interface GeneratedLessonDraft {
  summary: string;
  content: string;
  simpleAnalogies: string;
  codeSnippet: string;
  activityPrompt: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
}
