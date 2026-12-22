import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Megaphone,
  Plus,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { EmptyState, SoftCard, StatusPill } from '../components/Common';
import { SchoolSyllabusSection } from '../components/SchoolSyllabusSection';
import { TopicLabPlain } from '../components/TopicLabPlain';
import { SyllabusBookPage } from './SyllabusBookPage';
import {
  ALL_CURATED_SEEDS,
  DEGREE_CURATED_COURSES,
  FACULTY_CURATED_COURSES,
  INTERMEDIATE_CURATED_COURSES,
  RESEARCH_CURATED_COURSES,
  SCHOOL_CURATED_COURSES,
  UNIVERSITY_CURATED_COURSES,
  seedToPreviewCourse,
  seedToPreviewDetails,
} from '../data/curriculumCatalog';
import { subscribeCourseDetails } from '../services/firestoreService';
import type {
  AcademicLevel,
  Announcement,
  Assignment,
  AssignmentSubmission,
  Course,
  CourseUnit,
  Enrollment,
  ExamAttempt,
  GeneratedLessonDraft,
  Lesson,
  UserProfile,
} from '../types/models';
import { ACADEMIC_LEVEL_LABELS, USER_ROLE_META, roleToAcademicLevel } from '../types/models';

export function CoursesPage({
  profile,
  courses,
  enrollments,
  assignments,
  submissions,
  attempts,
  selectedCourseId,
  onSelectCourse,
  onCreateCourse,
  onAddUnit,
  onAddLesson,
  onGenerateLessonDraft,
  onPostAnnouncement,
  onEnrollCourse,
  onEnrollByCode,
  onRecordLessonProgress,
  onAskAiWithContext,
  onSeedCurriculum,
}: {
  profile: UserProfile;
  courses: Course[];
  enrollments: Enrollment[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  attempts: ExamAttempt[];
  selectedCourseId: string | null;
  onSelectCourse: (id: string | null) => void;
  onCreateCourse: (input: {
    title: string;
    description: string;
    subject: string;
    academicLevel: AcademicLevel;
    requireAllLessons: boolean;
    requireAssignments: boolean;
    minQuizScore: number;
    requireFinalExam: boolean;
  }) => Promise<string>;
  onAddUnit: (course: Course, title: string, description: string, orderIndex: number) => Promise<void>;
  onAddLesson: (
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
  ) => Promise<void>;
  onGenerateLessonDraft: (
    courseTitle: string,
    lessonTopic: string,
    academicLevel: string
  ) => Promise<GeneratedLessonDraft>;
  onPostAnnouncement: (course: Course, title: string, body: string) => Promise<void>;
  onEnrollCourse: (course: Course) => Promise<void>;
  onEnrollByCode: (code: string) => Promise<void>;
  onRecordLessonProgress: (input: {
    course: Course;
    enrollment: Enrollment;
    lessonsInCourse: Lesson[];
    lessonId: string;
    markLessonComplete: boolean;
    markActivityComplete: boolean;
    quizScorePercent: number | null;
    assignmentsCompleted: boolean;
    finalExamPassed: boolean;
  }) => Promise<void>;
  onAskAiWithContext: (contextText: string) => void;
  onSeedCurriculum?: () => Promise<void>;
}) {
  const isFaculty = profile.role === 'ADMIN';
  const isSchool = profile.role === 'SCHOOL_STUDENT';
  const userLevel = roleToAcademicLevel(profile.role);

  const [classCodeInput, setClassCodeInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<AcademicLevel>('ALL');
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [showSyllabusForFaculty, setShowSyllabusForFaculty] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Create Course state
  const [cTitle, setCTitle] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cSubject, setCSubject] = useState('');
  const [cLevel, setCLevel] = useState<AcademicLevel>('SCHOOL');
  const [reqAllLessons, setReqAllLessons] = useState(true);
  const [reqAssignments, setReqAssignments] = useState(false);
  const [minQuizScore, setMinQuizScore] = useState(60);
  const [reqFinalExam, setReqFinalExam] = useState(false);
  const [busy, setBusy] = useState(false);

  // Merge backend courses with built-in curated syllabus previews
  const liveCodes = new Set(courses.map((c) => c.classCode.toUpperCase()));
  const roleSeeds =
    profile.role === 'SCHOOL_STUDENT'
      ? SCHOOL_CURATED_COURSES
      : profile.role === 'INTERMEDIATE_STUDENT'
        ? INTERMEDIATE_CURATED_COURSES
        : profile.role === 'DEGREE_STUDENT'
          ? DEGREE_CURATED_COURSES
          : profile.role === 'UNIVERSITY_STUDENT'
            ? UNIVERSITY_CURATED_COURSES
            : profile.role === 'FACULTY'
              ? FACULTY_CURATED_COURSES
              : profile.role === 'RESEARCHER'
                ? RESEARCH_CURATED_COURSES
                : ALL_CURATED_SEEDS;
  const previewCourses = roleSeeds
    .filter((s) => !liveCodes.has(s.classCode.toUpperCase()))
    .map(seedToPreviewCourse);

  const visibleLiveCourses = courses.filter((c) => {
    if (isFaculty) return true;
    return c.academicLevel === userLevel || c.academicLevel === 'ALL';
  });

  const combinedCourses = [...visibleLiveCourses, ...previewCourses];
  const selectedCourse = combinedCourses.find((c) => c.id === selectedCourseId) || null;
  const selectedSeed = ALL_CURATED_SEEDS.find((s) => s.id === selectedCourse?.id) || null;

  if (selectedCourse) {
    const enrollment = enrollments.find((e) => e.courseId === selectedCourse.id) || null;
    const isPreviewOnly = Boolean(selectedSeed);
    return (
      <CourseDetailView
        profile={profile}
        course={selectedCourse}
        isPreviewOnly={isPreviewOnly}
        previewSeed={selectedSeed}
        enrollment={enrollment}
        assignments={assignments}
        submissions={submissions}
        attempts={attempts}
        onBack={() => onSelectCourse(null)}
        onEnroll={() => onEnrollCourse(selectedCourse)}
        onAddUnit={(title, desc, order) => onAddUnit(selectedCourse, title, desc, order)}
        onAddLesson={(input) => onAddLesson(selectedCourse, input)}
        onGenerateLessonDraft={onGenerateLessonDraft}
        onPostAnnouncement={(title, body) => onPostAnnouncement(selectedCourse, title, body)}
        onRecordLessonProgress={(input) =>
          onRecordLessonProgress({ ...input, course: selectedCourse })
        }
        onAskAiWithContext={onAskAiWithContext}
        onSeedCurriculum={onSeedCurriculum}
      />
    );
  }

  const filtered = combinedCourses.filter((c) => {
    if (isSchool && /^A2AIU[1-5]$/i.test(c.classCode)) return false;
    if (isFaculty && levelFilter !== 'ALL' && c.academicLevel !== levelFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.subject.toLowerCase().includes(q) ||
      c.classCode.toLowerCase().includes(q)
    );
  });

  const missingSeedsCount = ALL_CURATED_SEEDS.filter(
    (s) => !liveCodes.has(s.classCode.toUpperCase())
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D2D35]">
            {isFaculty
              ? 'Course Manager'
              : isSchool
                ? 'AI Fundamentals Courses'
                : `${USER_ROLE_META[profile.role].label} Courses`}
          </h1>
          <p className="text-sm text-[#4B5563]">
            {isFaculty
              ? 'Create courses for School, Intermediate, Degree, B.Tech/University, Faculty & Researchers'
              : USER_ROLE_META[profile.role].description}
          </p>
        </div>
        {isFaculty && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowSyllabusForFaculty((v) => !v)}
              className="px-3.5 py-2.5 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold hover:bg-[#FFE4E6]"
            >
              {showSyllabusForFaculty ? 'Hide School Syllabus' : 'View School Syllabus'}
            </button>
            {onSeedCurriculum && missingSeedsCount > 0 && (
              <button
                type="button"
                disabled={seeding}
                onClick={async () => {
                  setSeeding(true);
                  try {
                    await onSeedCurriculum();
                  } finally {
                    setSeeding(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#CCFBF1] text-[#0D9488] text-xs font-semibold hover:bg-[#99F6E4] disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                {seeding ? 'Publishing...' : `Publish Official Courses (${missingSeedsCount})`}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCreateCourse(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F28B82] text-white text-sm font-semibold hover:bg-[#E15B64]"
            >
              <Plus className="w-4 h-4" /> Create Course
            </button>
          </div>
        )}
      </div>

      {/* Show Full School Syllabus in School Portal (or when toggled by Faculty) */}
      {(isSchool || (isFaculty && showSyllabusForFaculty)) && (
        <SchoolSyllabusSection
          enrolledUnitNumbers={combinedCourses
            .filter(
              (c) =>
                /^A2AIU[1-5]$/i.test(c.classCode) &&
                enrollments.some((e) => e.courseId === c.id),
            )
            .map((c) => Number(c.classCode.toUpperCase().replace('A2AIU', '')))}
          onEnrollUnitCourse={(unitNum) => {
            const targetCode = `A2AIU${unitNum}`;
            const found = combinedCourses.find(
              (c) => c.classCode.toUpperCase() === targetCode,
            );
            if (found && !enrollments.some((e) => e.courseId === found.id)) {
              void onEnrollCourse(found);
            }
          }}
          onOpenUnitCourse={(unitNum) => {
            const targetCode = `A2AIU${unitNum}`;
            const found = combinedCourses.find(
              (c) => c.classCode.toUpperCase() === targetCode
            );
            if (found) {
              if (!enrollments.some((e) => e.courseId === found.id)) {
                void onEnrollCourse(found);
              }
              onSelectCourse(found.id);
            }
          }}
        />
      )}

      {(!isSchool || filtered.length > 0) && (
        <div className="grid md:grid-cols-12 gap-4 items-center">
          <div className={isFaculty ? 'md:col-span-8' : 'md:col-span-7'}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses by title, subject, or class code..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#1D2D35] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/40"
            />
          </div>

          {isFaculty ? (
            <div className="md:col-span-4 flex flex-wrap gap-1 bg-white p-1 rounded-xl border border-[#E5E7EB]">
              {(['ALL', 'SCHOOL', 'INTERMEDIATE', 'DEGREE', 'UNIVERSITY', 'FACULTY', 'RESEARCH'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${
                    levelFilter === lvl ? 'bg-[#F28B82] text-white' : 'text-[#4B5563]'
                  }`}
                >
                  {lvl === 'ALL'
                    ? 'All'
                    : lvl === 'UNIVERSITY'
                      ? 'B.Tech'
                      : ACADEMIC_LEVEL_LABELS[lvl]}
                </button>
              ))}
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!classCodeInput.trim()) return;
                setBusy(true);
                try {
                  await onEnrollByCode(classCodeInput);
                  setClassCodeInput('');
                } finally {
                  setBusy(false);
                }
              }}
              className="md:col-span-5 flex gap-2"
            >
              <input
                type="text"
                value={classCodeInput}
                onChange={(e) => setClassCodeInput(e.target.value.toUpperCase())}
                placeholder="Enter Class Code"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#1D2D35] uppercase font-mono"
              />
              <button
                type="submit"
                disabled={busy || classCodeInput.trim().length < 4}
                className="px-4 py-2.5 rounded-xl bg-[#2D3134] text-white text-sm font-semibold hover:bg-[#1D2D35] disabled:opacity-50"
              >
                Join
              </button>
            </form>
          )}
        </div>
      )}

      {isSchool && filtered.length === 0 ? null : filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="w-6 h-6" />}
          title="No Courses Found"
          subtitle="No courses match your search right now."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((course) => {
            const enr = enrollments.find((e) => e.courseId === course.id);
            const isPreview = course.id.startsWith('seed_');
            return (
              <SoftCard
                key={course.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill tone={course.academicLevel === 'SCHOOL' ? 'mint' : 'indigo'}>
                      {ACADEMIC_LEVEL_LABELS[course.academicLevel] || course.academicLevel}
                    </StatusPill>
                    <span className="text-xs font-mono font-semibold text-[#6B7280]">
                      {course.classCode}
                    </span>
                    <span className="text-xs font-semibold text-[#E15B64]">{course.subject}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1D2D35]">{course.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] line-clamp-2">
                    {course.description}
                  </p>
                  {enr && !isFaculty && (
                    <div className="flex items-center gap-3 pt-1 max-w-xs">
                      <div className="flex-1 h-1.5 rounded-full bg-[#F5F6F8] overflow-hidden">
                        <div
                          className="h-full bg-[#F28B82] rounded-full"
                          style={{ width: `${enr.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#1D2D35]">
                        {enr.progressPercent}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="px-4 py-2 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold transition"
                  >
                    {isPreview ? 'Open Course' : isFaculty ? 'Open & Edit' : enr ? 'Continue' : 'Open'}
                  </button>
                  {!isFaculty && !enr && !isPreview && (
                    <button
                      type="button"
                      onClick={() => void onEnrollCourse(course)}
                      className="px-4 py-2 rounded-xl bg-[#2D3134] hover:bg-[#1D2D35] text-white text-xs font-bold transition"
                    >
                      Enroll
                    </button>
                  )}
                </div>
              </SoftCard>
            );
          })}
        </div>
      )}

      {showCreateCourse && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="soft-card w-full max-w-lg p-6 my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Create New Course</h3>
              <button type="button" onClick={() => setShowCreateCourse(false)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const id = await onCreateCourse({
                    title: cTitle,
                    description: cDesc,
                    subject: cSubject,
                    academicLevel: cLevel,
                    requireAllLessons: reqAllLessons,
                    requireAssignments: reqAssignments,
                    minQuizScore,
                    requireFinalExam: reqFinalExam,
                  });
                  setShowCreateCourse(false);
                  setCTitle('');
                  setCDesc('');
                  setCSubject('');
                  onSelectCourse(id);
                } finally {
                  setBusy(false);
                }
              }}
              className="space-y-3.5"
            >
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={cTitle}
                  onChange={(e) => setCTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={cSubject}
                    onChange={(e) => setCSubject(e.target.value)}
                    placeholder="e.g. Python Basics"
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Target Portal *
                  </label>
                  <select
                    value={cLevel}
                    onChange={(e) => setCLevel(e.target.value as AcademicLevel)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  >
                    <option value="SCHOOL">School Students</option>
                    <option value="INTERMEDIATE">Intermediate Students</option>
                    <option value="DEGREE">Degree Students</option>
                    <option value="UNIVERSITY">B.Tech / University Students</option>
                    <option value="FACULTY">Faculty (Learning)</option>
                    <option value="RESEARCH">Researchers</option>
                    <option value="ALL">All Portals</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Description *
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={3}
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF9FF] border border-[#E4DFFA] space-y-2 text-xs">
                <div className="font-bold text-[#1E1B4B]">Certificate Completion Rules</div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={reqAllLessons}
                    onChange={(e) => setReqAllLessons(e.target.checked)}
                    className="accent-[#5B4CE4]"
                  />
                  Require all lessons completed
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={reqAssignments}
                    onChange={(e) => setReqAssignments(e.target.checked)}
                    className="accent-[#5B4CE4]"
                  />
                  Require course assignments submitted
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={reqFinalExam}
                    onChange={(e) => setReqFinalExam(e.target.checked)}
                    className="accent-[#5B4CE4]"
                  />
                  Require passing an ExamFlow final exam
                </label>
                <div className="flex items-center gap-2 pt-1">
                  <span>Min average quiz %:</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={minQuizScore}
                    onChange={(e) => setMinQuizScore(Number(e.target.value))}
                    className="w-20 px-2 py-1 rounded-lg border border-[#E4DFFA] bg-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
              >
                {busy ? 'Publishing...' : 'Publish Course'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function CourseDetailView({
  profile,
  course,
  isPreviewOnly,
  previewSeed,
  enrollment,
  assignments,
  submissions,
  attempts,
  onBack,
  onEnroll,
  onAddUnit,
  onAddLesson,
  onGenerateLessonDraft,
  onPostAnnouncement,
  onRecordLessonProgress,
  onAskAiWithContext,
  onSeedCurriculum,
}: {
  profile: UserProfile;
  course: Course;
  isPreviewOnly: boolean;
  previewSeed: (typeof ALL_CURATED_SEEDS)[number] | null;
  enrollment: Enrollment | null;
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  attempts: ExamAttempt[];
  onBack: () => void;
  onEnroll: () => Promise<void>;
  onAddUnit: (title: string, description: string, orderIndex: number) => Promise<void>;
  onAddLesson: (input: {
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
  }) => Promise<void>;
  onGenerateLessonDraft: (
    courseTitle: string,
    lessonTopic: string,
    academicLevel: string
  ) => Promise<GeneratedLessonDraft>;
  onPostAnnouncement: (title: string, body: string) => Promise<void>;
  onRecordLessonProgress: (input: {
    enrollment: Enrollment;
    lessonsInCourse: Lesson[];
    lessonId: string;
    markLessonComplete: boolean;
    markActivityComplete: boolean;
    quizScorePercent: number | null;
    assignmentsCompleted: boolean;
    finalExamPassed: boolean;
  }) => Promise<void>;
  onAskAiWithContext: (contextText: string) => void;
  onSeedCurriculum?: () => Promise<void>;
}) {
  const isFaculty = profile.role === 'ADMIN' && course.facultyId === profile.userId;
  const [units, setUnits] = useState<CourseUnit[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [localQuizFeedback, setLocalQuizFeedback] = useState<string | null>(null);

  // Faculty modals
  const [showAddUnit, setShowAddUnit] = useState(false);
  const [uTitle, setUTitle] = useState('');
  const [uDesc, setUDesc] = useState('');

  const [showAddAnn, setShowAddAnn] = useState(false);
  const [aTitle, setATitle] = useState('');
  const [aBody, setABody] = useState('');

  const [showAddLesson, setShowAddLesson] = useState(false);
  const [lUnitId, setLUnitId] = useState('');
  const [lTitle, setLTitle] = useState('');
  const [lSummary, setLSummary] = useState('');
  const [lContent, setLContent] = useState('');
  const [lAnalogies, setLAnalogies] = useState('');
  const [lCode, setLCode] = useState('');
  const [lActivity, setLActivity] = useState('');
  const [lQuizQ, setLQuizQ] = useState('');
  const [lQuizOpts, setLQuizOpts] = useState(['', '', '', '']);
  const [lQuizCorrect, setLQuizCorrect] = useState(0);
  const [lDuration, setLDuration] = useState(15);
  const [aiDrafting, setAiDrafting] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isPreviewOnly && previewSeed) {
      const { units: pUnits, lessons: pLessons } = seedToPreviewDetails(previewSeed);
      setUnits(pUnits);
      setLessons(pLessons);
      setActiveLesson(pLessons[0] || null);
      setAnnouncements([]);
      return;
    }

    return subscribeCourseDetails(course.id, isFaculty ? profile.userId : null, {
      onUnits: (u) => {
        setUnits(u);
        if (u.length > 0 && !lUnitId) setLUnitId(u[0].id);
      },
      onLessons: (l) => {
        setLessons(l);
        setActiveLesson((prev) =>
          prev ? l.find((x) => x.id === prev.id) || l[0] || null : l[0] || null
        );
      },
      onAnnouncements: setAnnouncements,
    });
  }, [course.id, isFaculty, profile.userId, isPreviewOnly, previewSeed]);

  const courseAssignments = assignments.filter((a) => a.courseId === course.id);
  const assignmentsDone =
    courseAssignments.length === 0 ||
    courseAssignments.every((asg) => submissions.some((s) => s.assignmentId === asg.id));
  const finalExamPassed = attempts.some((a) => a.courseId === course.id && a.passed);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E15B64] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Courses
      </button>

      <SoftCard className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#E15B64]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F1]">
              {course.classCode}
            </span>
            <span>{course.academicLevel}</span>
            <span>• {course.subject}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1D2D35]">{course.title}</h1>
          <p className="text-sm text-[#4B5563] max-w-2xl">{course.description}</p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onAskAiWithContext(
                `Course: ${course.title} (${course.subject}). ${activeLesson ? `Current Lesson: ${activeLesson.title}. ${activeLesson.summary}` : course.description}`
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold hover:bg-[#FFE4E6]"
          >
            <Sparkles className="w-3.5 h-3.5" /> Ask AI About Course
          </button>
          {isPreviewOnly && profile.role === 'ADMIN' && onSeedCurriculum && (
            <button
              type="button"
                onClick={() => {
                  void onSeedCurriculum().then(onBack);
                }}
                className="px-4 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-semibold hover:bg-[#E15B64]"
              >
                Publish Official Courses
              </button>
            )}
            {!isFaculty && !enrollment && !isPreviewOnly && (
              <button
                type="button"
                onClick={() => void onEnroll()}
                className="px-4 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-semibold hover:bg-[#E15B64]"
              >
                Enroll Now
              </button>
            )}
            {isFaculty && !isPreviewOnly && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAddUnit(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold"
                >
                  + Unit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (units.length > 0 && !lUnitId) setLUnitId(units[0].id);
                    setShowAddLesson(true);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-semibold"
                >
                  + Lesson
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddAnn(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#E0F2FE] text-[#2563EB] text-xs font-semibold"
                >
                  + Announcement
                </button>
              </>
            )}
        </div>
      </SoftCard>

      {announcements.length > 0 && (
        <SoftCard className="space-y-2.5 bg-[#FFF5F5]">
          <h2 className="text-sm font-bold text-[#1D2D35] flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-[#E15B64]" /> Announcements
          </h2>
          {announcements.map((a) => (
            <div key={a.id} className="p-3 rounded-xl bg-white border border-[#FDE2E4]">
              <div className="font-bold text-xs text-[#1D2D35]">{a.title}</div>
              <p className="text-xs text-[#4B5563] mt-0.5">{a.body}</p>
            </div>
          ))}
        </SoftCard>
      )}

      {/* Full-Width Equal-Grid Curriculum Switcher + Lesson Study Workspace */}
      {/^A2AIU[1-5]$/i.test(course.classCode) && profile.role === 'SCHOOL_STUDENT' ? (
        <SyllabusBookPage
          profile={profile}
          unitNumber={Number(course.classCode.toUpperCase().replace('A2AIU', ''))}
        />
      ) : (
      <div className="space-y-5">
        <SoftCard className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#1D2D35]">Curriculum</h2>
            <span className="text-xs font-semibold text-[#6B7280]">
              Select a lesson to study notes, simulation, puzzle & extras
            </span>
          </div>

          {units.length === 0 && lessons.length === 0 ? (
            <p className="text-xs text-[#4B5563]">No units or lessons added yet.</p>
          ) : (
            <div className="space-y-3">
              {(units.length > 0
                ? units
                : [{ id: '__all', title: 'Lessons', description: '', orderIndex: 0 } as CourseUnit]
              ).map((unit) => {
                const unitLessons =
                  unit.id === '__all' ? lessons : lessons.filter((l) => l.unitId === unit.id);
                return (
                  <div key={unit.id} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-bold text-sm text-[#1D2D35]">{unit.title}</div>
                      {unit.description && (
                        <span className="text-xs text-[#4B5563]">{unit.description}</span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 auto-rows-fr">
                      {unitLessons.map((les, idx) => {
                        const done = enrollment?.completedLessonIds.includes(les.id);
                        const isSelected = activeLesson?.id === les.id;
                        return (
                          <button
                            key={les.id}
                            type="button"
                            onClick={() => {
                              setActiveLesson(les);
                              setSelectedQuizIdx(null);
                              setLocalQuizFeedback(null);
                            }}
                            className={`h-full w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 transition ${
                              isSelected
                                ? 'bg-[#F28B82] border-[#F28B82] text-white shadow-xs'
                                : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#1D2D35] hover:border-[#F28B82] hover:bg-[#FFF5F5]'
                            }`}
                          >
                            <span className="line-clamp-2">
                              {idx + 1}. {les.title}
                            </span>
                            {done && (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  isSelected ? 'text-white' : 'text-[#0D9488]'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SoftCard>

        {!activeLesson ? (
          <SoftCard className="py-12 text-center text-sm text-[#4B5563]">
            Select a lesson from the curriculum above to view study material, simulations, and quizzes.
          </SoftCard>
        ) : (
          <SoftCard className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <StatusPill tone="indigo">{activeLesson.durationMinutes} min</StatusPill>
                <h2 className="text-xl font-extrabold text-[#1D2D35] mt-2">
                  {activeLesson.title}
                </h2>
                {activeLesson.summary && (
                  <p className="text-sm text-[#4B5563] mt-1">{activeLesson.summary}</p>
                )}
              </div>
              {enrollment && (
                <button
                  type="button"
                  onClick={() =>
                    void onRecordLessonProgress({
                      enrollment,
                      lessonsInCourse: lessons,
                      lessonId: activeLesson.id,
                      markLessonComplete: true,
                      markActivityComplete: false,
                      quizScorePercent: null,
                      assignmentsCompleted: assignmentsDone,
                      finalExamPassed,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
                    enrollment.completedLessonIds.includes(activeLesson.id)
                      ? 'bg-[#CCFBF1] text-[#0D9488]'
                      : 'bg-[#F28B82] text-white hover:bg-[#E15B64]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {enrollment.completedLessonIds.includes(activeLesson.id)
                    ? 'Completed'
                    : 'Mark Lesson Complete'}
                </button>
              )}
            </div>

            {(() => {
              const schoolUnitMatch = course.classCode.toUpperCase().match(/^A2AIU([1-5])$/);
              const matchedUnitNum = schoolUnitMatch ? Number(schoolUnitMatch[1]) : 1;
              if ((matchedUnitNum === 1 || matchedUnitNum === 2 || matchedUnitNum === 3) && profile.role === 'SCHOOL_STUDENT') {
                return <SyllabusBookPage profile={profile} unitNumber={matchedUnitNum} />;
              }
              return (
                <TopicLabPlain
                  topicTitle={activeLesson.title}
                  unitNumber={matchedUnitNum}
                />
              );
            })()}

            {!/^A2AIU[1-5]$/i.test(course.classCode) && (
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] text-sm text-[#1D2D35] leading-relaxed whitespace-pre-wrap">
                {activeLesson.content}
              </div>
            )}

            {/* Equal-Height 3-Column Study Extras Grid */}
            {!(profile.role === 'SCHOOL_STUDENT' && /^A2AIU[1-3]$/i.test(course.classCode)) &&
              (activeLesson.simpleAnalogies ||
                activeLesson.codeSnippet ||
                activeLesson.activityPrompt) && (
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#E15B64]">
                  Extra Study Material & Practice
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-fr">
                  {activeLesson.simpleAnalogies && (
                    <div className="h-full flex flex-col justify-between p-4 rounded-2xl bg-[#FFF5F5] border border-[#FDE2E4] space-y-2">
                      <div className="space-y-1.5">
                        <div className="text-xs font-extrabold text-[#E15B64]">
                          Simple Analogy
                        </div>
                        <p className="text-xs sm:text-sm text-[#1D2D35] leading-relaxed whitespace-pre-wrap">
                          {activeLesson.simpleAnalogies}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeLesson.codeSnippet && (
                    <div className="h-full flex flex-col justify-between p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                      <div className="text-xs font-extrabold text-[#1D2D35]">
                        Worked Example & Notes
                      </div>
                      <pre className="flex-1 p-3 rounded-xl bg-[#1D2D35] text-[#F8FAFC] text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed">
                        {activeLesson.codeSnippet}
                      </pre>
                    </div>
                  )}

                  {activeLesson.activityPrompt && (
                    <div className="h-full flex flex-col justify-between p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-3">
                      <div className="space-y-1.5">
                        <div className="text-xs font-extrabold text-[#15803D]">
                          Hands-On Practice Activity
                        </div>
                        <p className="text-xs sm:text-sm text-[#1D2D35] leading-relaxed">
                          {activeLesson.activityPrompt}
                        </p>
                      </div>
                      {enrollment && (
                        <button
                          type="button"
                          onClick={() =>
                            void onRecordLessonProgress({
                              enrollment,
                              lessonsInCourse: lessons,
                              lessonId: activeLesson.id,
                              markLessonComplete: false,
                              markActivityComplete: true,
                              quizScorePercent: null,
                              assignmentsCompleted: assignmentsDone,
                              finalExamPassed,
                            })
                          }
                          className="self-start px-3 py-1.5 rounded-lg bg-white text-[#15803D] text-xs font-semibold border border-[#86EFAC]"
                        >
                          {enrollment.completedActivityIds.includes(activeLesson.id)
                            ? 'Activity Done ✓'
                            : 'Mark Activity Done'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {!/^A2AIU[1-5]$/i.test(course.classCode) &&
              activeLesson.quizQuestion &&
              activeLesson.quizOptions.length > 0 && (
                <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] space-y-3">
                  <div className="text-xs font-bold text-[#E15B64]">Quick Check Quiz</div>
                  <p className="text-sm font-semibold text-[#1D2D35]">
                    {activeLesson.quizQuestion}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {activeLesson.quizOptions.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-sm cursor-pointer ${
                          selectedQuizIdx === idx
                            ? 'border-[#F28B82] bg-[#FFF0F1]'
                            : 'border-[#E5E7EB] bg-[#F8FAFC]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="lessonQuiz"
                          checked={selectedQuizIdx === idx}
                          onChange={() => {
                            setSelectedQuizIdx(idx);
                            setLocalQuizFeedback(null);
                          }}
                          className="accent-[#F28B82]"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={selectedQuizIdx === null}
                    onClick={() => {
                      if (selectedQuizIdx === null) return;
                      const isRight = selectedQuizIdx === activeLesson.quizCorrectIndex;
                      const score = isRight ? 100 : 0;
                      if (enrollment) {
                        void onRecordLessonProgress({
                          enrollment,
                          lessonsInCourse: lessons,
                          lessonId: activeLesson.id,
                          markLessonComplete: true,
                          markActivityComplete: false,
                          quizScorePercent: score,
                          assignmentsCompleted: assignmentsDone,
                          finalExamPassed,
                        });
                      } else {
                        setLocalQuizFeedback(
                          isRight
                            ? 'Correct! Great job.'
                            : `Not quite — the correct answer is "${activeLesson.quizOptions[activeLesson.quizCorrectIndex]}".`
                        );
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-semibold disabled:opacity-50"
                  >
                    {enrollment ? 'Submit Quiz Answer' : 'Check Answer'}
                  </button>
                  {localQuizFeedback && (
                    <p className="text-xs font-semibold text-[#E15B64]">{localQuizFeedback}</p>
                  )}
                </div>
              )}
          </SoftCard>
        )}
      </div>
      )}

      {showAddUnit && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Add Unit</h3>
              <button type="button" onClick={() => setShowAddUnit(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await onAddUnit(uTitle, uDesc, units.length);
                  setShowAddUnit(false);
                  setUTitle('');
                  setUDesc('');
                } finally {
                  setBusy(false);
                }
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                minLength={2}
                value={uTitle}
                onChange={(e) => setUTitle(e.target.value)}
                placeholder="Unit Title"
                className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
              <textarea
                rows={2}
                value={uDesc}
                onChange={(e) => setUDesc(e.target.value)}
                placeholder="Unit Description"
                className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold"
              >
                {busy ? 'Adding...' : 'Save Unit'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showAddAnn && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Post Announcement</h3>
              <button type="button" onClick={() => setShowAddAnn(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await onPostAnnouncement(aTitle, aBody);
                  setShowAddAnn(false);
                  setATitle('');
                  setABody('');
                } finally {
                  setBusy(false);
                }
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                minLength={2}
                value={aTitle}
                onChange={(e) => setATitle(e.target.value)}
                placeholder="Announcement Title"
                className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/35 focus:border-[#F28B82]"
              />
              <textarea
                rows={3}
                required
                minLength={2}
                value={aBody}
                onChange={(e) => setABody(e.target.value)}
                placeholder="Message to students..."
                className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/35 focus:border-[#F28B82]"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-sm font-bold transition disabled:opacity-50"
              >
                {busy ? 'Posting...' : 'Post Announcement'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showAddLesson && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="soft-card w-full max-w-2xl p-6 my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Add Lesson</h3>
              <button type="button" onClick={() => setShowAddLesson(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await onAddLesson({
                    unitId: lUnitId || units[0]?.id || 'unit_default',
                    title: lTitle,
                    summary: lSummary,
                    content: lContent,
                    simpleAnalogies: lAnalogies,
                    codeSnippet: lCode,
                    resourceUrl: '',
                    activityPrompt: lActivity,
                    quizQuestion: lQuizQ,
                    quizOptions: lQuizOpts,
                    quizCorrectIndex: lQuizCorrect,
                    orderIndex: lessons.length,
                    durationMinutes: lDuration,
                  });
                  setShowAddLesson(false);
                  setLTitle('');
                  setLSummary('');
                  setLContent('');
                  setLAnalogies('');
                  setLCode('');
                  setLActivity('');
                  setLQuizQ('');
                } finally {
                  setBusy(false);
                }
              }}
              className="space-y-3"
            >
              <div className="grid sm:grid-cols-2 gap-3">
                {units.length > 0 && (
                  <select
                    value={lUnitId}
                    onChange={(e) => setLUnitId(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  >
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.title}
                      </option>
                    ))}
                  </select>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={lTitle}
                    onChange={(e) => setLTitle(e.target.value)}
                    placeholder="Lesson Title / Topic *"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                  <button
                    type="button"
                    disabled={aiDrafting || lTitle.trim().length < 2}
                    onClick={async () => {
                      setAiDrafting(true);
                      try {
                        const draft = await onGenerateLessonDraft(
                          course.title,
                          lTitle,
                          course.academicLevel
                        );
                        setLSummary(draft.summary);
                        setLContent(draft.content);
                        setLAnalogies(draft.simpleAnalogies);
                        setLCode(draft.codeSnippet);
                        setLActivity(draft.activityPrompt);
                        setLQuizQ(draft.quizQuestion);
                        setLQuizOpts([
                          draft.quizOptions[0] || '',
                          draft.quizOptions[1] || '',
                          draft.quizOptions[2] || '',
                          draft.quizOptions[3] || '',
                        ]);
                        setLQuizCorrect(draft.quizCorrectIndex);
                      } finally {
                        setAiDrafting(false);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#EDE9FE] text-[#5B4CE4] text-xs font-semibold disabled:opacity-50 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {aiDrafting ? 'Drafting...' : 'AI Draft'}
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={lSummary}
                onChange={(e) => setLSummary(e.target.value)}
                placeholder="Short summary"
                className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
              <textarea
                required
                minLength={5}
                rows={4}
                value={lContent}
                onChange={(e) => setLContent(e.target.value)}
                placeholder="Lesson Content *"
                className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <textarea
                  rows={2}
                  value={lAnalogies}
                  onChange={(e) => setLAnalogies(e.target.value)}
                  placeholder="Simple Analogies"
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
                <textarea
                  rows={2}
                  value={lCode}
                  onChange={(e) => setLCode(e.target.value)}
                  placeholder="Code / Formula Snippet"
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <input
                type="text"
                value={lActivity}
                onChange={(e) => setLActivity(e.target.value)}
                placeholder="Practice Activity Prompt"
                className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
              <div className="p-3 rounded-xl bg-[#FAF9FF] border border-[#E4DFFA] space-y-2">
                <div className="text-xs font-bold text-[#5B4CE4]">Quick Check Quiz (optional)</div>
                <input
                  type="text"
                  value={lQuizQ}
                  onChange={(e) => setLQuizQ(e.target.value)}
                  placeholder="Quiz Question"
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E4DFFA] bg-white text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  {lQuizOpts.map((opt, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const copy = [...lQuizOpts];
                        copy[idx] = e.target.value;
                        setLQuizOpts(copy);
                      }}
                      placeholder={`Option ${idx + 1}`}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E4DFFA] bg-white text-xs"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <label>
                    Correct option (1–4):
                    <input
                      type="number"
                      min={1}
                      max={4}
                      value={lQuizCorrect + 1}
                      onChange={(e) => setLQuizCorrect(Number(e.target.value) - 1)}
                      className="ml-2 w-14 px-2 py-1 rounded border border-[#E4DFFA] bg-white"
                    />
                  </label>
                  <label>
                    Duration (min):
                    <input
                      type="number"
                      min={1}
                      max={600}
                      value={lDuration}
                      onChange={(e) => setLDuration(Number(e.target.value))}
                      className="ml-2 w-16 px-2 py-1 rounded border border-[#E4DFFA] bg-white"
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold"
              >
                {busy ? 'Saving...' : 'Save Lesson'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
