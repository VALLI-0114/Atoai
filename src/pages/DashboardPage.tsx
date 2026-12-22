import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  Code2,
  Megaphone,
  Plus,
  QrCode,
  ShieldCheck,
  UploadCloud,
  UserCheck,
  WandSparkles,
  X,
} from 'lucide-react';
import { SoftCard, StatusPill } from '../components/Common';
import { CurriculumDiagram } from '../components/CurriculumDiagram';
import {
  ALL_CURATED_SEEDS,
  DEGREE_CURATED_COURSES,
  FACULTY_CURATED_COURSES,
  INTERMEDIATE_CURATED_COURSES,
  RESEARCH_CURATED_COURSES,
  SCHOOL_CURATED_COURSES,
  UNIVERSITY_CURATED_COURSES,
  seedToPreviewCourse,
} from '../data/curriculumCatalog';
import type {
  AcademicLevel,
  Announcement,
  AppNotification,
  Assignment,
  Course,
  CourseCertificate,
  Enrollment,
  Exam,
  UserProfile,
} from '../types/models';
import { ACADEMIC_LEVEL_LABELS, USER_ROLE_META, roleToAcademicLevel } from '../types/models';

export type NavTab =
  | 'dashboard'
  | 'courses'
  | 'playground'
  | 'ai'
  | 'exams'
  | 'assignments'
  | 'certificates'
  | 'progress'
  | 'schools'
  | 'notifications'
  | 'profile';

export function DashboardPage({
  profile,
  courses,
  enrollments,
  exams,
  announcements = [],
  onNavigate,
  onOpenCourse,
  onSeedCurriculum,
  onPostPortalAnnouncement,
}: {
  profile: UserProfile;
  courses: Course[];
  enrollments: Enrollment[];
  assignments: Assignment[];
  exams: Exam[];
  certificates: CourseCertificate[];
  announcements?: Announcement[];
  notifications: AppNotification[];
  onNavigate: (tab: NavTab) => void;
  onOpenCourse: (courseId: string) => void;
  onSeedCurriculum?: () => Promise<void>;
  onPostPortalAnnouncement?: (
    title: string,
    body: string,
    targetLevel: AcademicLevel
  ) => Promise<void>;
}) {
  const isFaculty = profile.role === 'ADMIN';
  const isSchool = profile.role === 'SCHOOL_STUDENT';
  const userLevel = roleToAcademicLevel(profile.role);
  const [seeding, setSeeding] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annTarget, setAnnTarget] = useState<AcademicLevel>('ALL');
  const [postingAnn, setPostingAnn] = useState(false);
  const [pendingFaculty, setPendingFaculty] = useState<
    { userId: string; fullName: string; facultyId?: string; department?: string }[]
  >([]);

  useEffect(() => {
    if (!isFaculty) return;
    fetch('/api/faculty/pending', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { pending: [] }))
      .then((d: { pending?: typeof pendingFaculty }) => setPendingFaculty(d.pending || []))
      .catch(() => {});
  }, [isFaculty]);

  const activeContinue = !isFaculty
    ? enrollments.find((e) => !e.courseCompleted && e.progressPercent < 100) || enrollments[0]
    : undefined;

  const publishedCodes = new Set(courses.map((c) => c.classCode.toUpperCase()));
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
  const previewExtras = roleSeeds
    .filter((s) => !publishedCodes.has(s.classCode.toUpperCase()))
    .map(seedToPreviewCourse);

  const roleFilteredLive = courses.filter((c) => {
    if (isFaculty) return true;
    return c.academicLevel === userLevel || c.academicLevel === 'ALL';
  });
  const portalCourses = [...roleFilteredLive, ...previewExtras];

  const courseLevelById = new Map<string, string>(
    courses.map((c) => [c.id, c.academicLevel])
  );
  const portalExams = exams.filter((ex) => {
    if (isFaculty) return true;
    const lvl = ex.targetLevel || courseLevelById.get(ex.courseId) || 'ALL';
    return lvl === userLevel || lvl === 'ALL';
  });

  const livePortalExams = portalExams.filter(
    (e) => e.status === 'LIVE' || e.status === 'SCHEDULED'
  );

  const missingCuratedCount = ALL_CURATED_SEEDS.filter(
    (s) => !publishedCodes.has(s.classCode.toUpperCase())
  ).length;

  const visibleAnnouncements = announcements.filter((a) => {
    const lvl = a.targetLevel || courseLevelById.get(a.courseId) || 'ALL';
    if (isFaculty) return true;
    return lvl === userLevel || lvl === 'ALL';
  });

  return (
    <div className="space-y-5">
      {/* Live Scrolling Announcement Ticker for School & University Students */}
      {!isFaculty && visibleAnnouncements.length > 0 && (
        <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF5F5] px-3 py-2.5 flex items-center gap-3 shadow-2xs overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#E15B64] text-white text-[11px] font-extrabold uppercase tracking-wider shrink-0">
            <Megaphone className="w-3.5 h-3.5" /> Announcement
          </span>
          <div className="flex-1 overflow-hidden relative">
            <div className="animate-announcement-scroll items-center gap-8 text-xs sm:text-sm font-semibold text-[#1D2D35]">
              {[...visibleAnnouncements, ...visibleAnnouncements].map((ann, i) => (
                <span key={`${ann.id}-${i}`} className="inline-flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#FECDD3] text-[#E15B64] text-[11px] font-bold">
                    {ann.courseTitle || 'Notice'}
                  </span>
                  <span className="font-extrabold text-[#1D2D35]">{ann.title}:</span>
                  <span className="text-[#4B5563]">{ann.body}</span>
                  <span className="text-[11px] text-[#9CA3AF]">— {ann.facultyName}</span>
                  <span className="text-[#F28B82] mx-2">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Welcome Banner styled in the exact Landing Page Coral + Light Slate aesthetic */}
      <SoftCard className="bg-[radial-gradient(circle_at_92%_20%,rgba(244,129,138,0.22)_0%,rgba(253,225,222,0.16)_45%,rgba(255,255,255,1)_85%)] border border-[#E5E7EB]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F1] border border-[#FECDD3] text-[#E15B64] text-xs font-bold">
              {isFaculty ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5" /> Administrator Portal
                </>
              ) : (
                <>
                  {USER_ROLE_META[profile.role].label}
                  {profile.rollNumber ? ` • Roll No: ${profile.rollNumber}` : ''}
                </>
              )}
              {profile.institution ? ` • ${profile.institution}` : ''}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D2D35]">
              Welcome back, {profile.fullName}!
            </h1>
            <p className="text-sm text-[#4B5563] max-w-xl">
              {isFaculty
                ? 'Manage courses across all 6 learning portals, school rosters, and timed QR ExamFlow assessments.'
                : USER_ROLE_META[profile.role].description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {isFaculty ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white font-bold text-sm shadow-sm transition"
                >
                  <Plus className="w-4 h-4" /> Add Course
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('exams')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4A142C] hover:bg-[#2D1220] text-white font-bold text-sm shadow-sm transition"
                >
                  <QrCode className="w-4 h-4" /> Create QR Test
                </button>
                {onPostPortalAnnouncement && (
                  <button
                    type="button"
                    onClick={() => setShowAnnouncementModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#F2B5CA] hover:bg-[#FFF0F5] hover:border-[#C2185B] text-[#4A142C] font-bold text-sm shadow-xs transition"
                  >
                    <Megaphone className="w-4 h-4 text-[#C2185B]" /> Post Announcement
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('ai')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white font-bold text-sm shadow-sm transition"
                >
                  <WandSparkles className="w-4 h-4" /> Ask A to AI
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('playground')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#F2B5CA] hover:bg-[#FFF0F5] hover:border-[#C2185B] text-[#4A142C] font-bold text-sm shadow-xs transition"
                >
                  <Code2 className="w-4 h-4 text-[#C2185B]" /> Code & SQL Lab
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('exams')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4A142C] hover:bg-[#2D1220] text-white font-bold text-sm shadow-sm transition"
                >
                  <QrCode className="w-4 h-4" /> Scan Test QR
                </button>
              </>
            )}
          </div>
        </div>
        {activeContinue && (
          <div className="mt-4 pt-3.5 border-t border-[#E5E7EB]/80 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#4B5563]">
              Continue Learning:{' '}
              <span className="font-bold text-[#1D2D35]">{activeContinue.courseTitle}</span> (
              {activeContinue.progressPercent}% complete)
            </div>
            <button
              type="button"
              onClick={() => onOpenCourse(activeContinue.courseId)}
              className="px-3.5 py-1.5 rounded-xl bg-[#F28B82] text-white text-xs font-bold hover:bg-[#EC756C]"
            >
              Resume Lesson →
            </button>
          </div>
        )}
      </SoftCard>

      {/* Student Live QR Exams Delivered from Faculty */}
      {!isFaculty && livePortalExams.length > 0 && (
        <SoftCard className="space-y-3 border-[#FECDD3] bg-[#FFF5F5]/60">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#1D2D35] flex items-center gap-2">
              <QrCode className="w-4 h-4 text-[#E15B64]" />
              Live Timed QR Exams from Faculty
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="text-xs font-bold text-[#E15B64] hover:underline"
            >
              Open ExamFlow →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {livePortalExams.map((ex) => (
              <div
                key={ex.id}
                className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="font-bold text-sm text-[#1D2D35] truncate">{ex.title}</div>
                  <div className="text-xs text-[#4B5563]">
                    Time limit: {ex.durationMinutes} min · {ex.totalMarks} marks ·{' '}
                    <code className="font-semibold text-[#E15B64]">{ex.accessToken}</code>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('exams')}
                  className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-bold shrink-0 transition"
                >
                  <QrCode className="w-3.5 h-3.5" /> View QR
                </button>
              </div>
            ))}
          </div>
        </SoftCard>
      )}

      {/* School Student Home: Interactive Learning Roadmap Diagram of all Units & Topics */}
      {isSchool && (
        <CurriculumDiagram
          onOpenCourses={() => onNavigate('courses')}
          onSelectUnit={(unitNumber) => {
            const targetCode = `A2AIU${unitNumber}`;
            const live = courses.find((c) => c.classCode.toUpperCase() === targetCode);
            onOpenCourse(live ? live.id : `seed_school_u${unitNumber}`);
          }}
        />
      )}

      {/* Intermediate, Degree, B.Tech/University & Researcher Home Units */}
      {!isFaculty && !isSchool && (
        <SoftCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#1D2D35]">
              {USER_ROLE_META[profile.role].label} · Learning Modules
            </h2>
            <span className="text-xs font-semibold text-[#6B7280]">
              {portalCourses.length} modules
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {portalCourses.map((c, idx) => {
              const enr = enrollments.find((e) => e.courseId === c.id);
              return (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F1] text-[#E15B64] text-[11px] font-bold">
                        Unit {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-[#6B7280]">{c.subject}</span>
                      {enr && (
                        <span className="text-[11px] font-bold text-[#0D9488]">
                          · {enr.progressPercent}% done
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base text-[#1D2D35]">{c.title}</h3>
                    <p className="text-xs text-[#4B5563] line-clamp-1">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCourse(c.id)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold shrink-0 shadow-xs transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {enr ? 'Continue' : 'Open'}
                  </button>
                </div>
              );
            })}
          </div>
        </SoftCard>
      )}

      {/* Faculty Admin Home: Clean vertical courses + QR tests management */}
      {isFaculty && (
        <>
          {pendingFaculty.length > 0 && (
            <SoftCard className="bg-[#FEF3C7]/50 border-[#FDE68A] space-y-3">
              <div className="text-sm font-extrabold text-[#1D2D35] flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#D97706]" /> Pending Administrator Approvals ({pendingFaculty.length})
              </div>
              <div className="flex flex-col gap-2">
                {pendingFaculty.map((pf) => (
                  <div
                    key={pf.userId}
                    className="p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between gap-3"
                  >
                    <div className="text-xs">
                      <span className="font-bold text-[#1D2D35]">{pf.fullName}</span> ·{' '}
                      <span className="text-[#4B5563]">
                        {pf.facultyId || 'Faculty'} · {pf.department || 'General'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch('/api/faculty/approve', {
                          method: 'POST',
                          credentials: 'include',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ userId: pf.userId }),
                        });
                        setPendingFaculty((prev) => prev.filter((x) => x.userId !== pf.userId));
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:opacity-90"
                    >
                      Approve
                    </button>
                  </div>
                ))}
              </div>
            </SoftCard>
          )}
          <SoftCard className="bg-white border-[#FECDD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-[#1D2D35] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#F28B82]" /> School Roster &amp; Credentials (5 Schools · 395 Students)
              </div>
              <p className="text-xs text-[#4B5563]">
                View unique School Codes (<code className="font-mono font-bold">KGBV-BHP</code>,{' '}
                <code className="font-mono font-bold">KGBV-NLM</code>,{' '}
                <code className="font-mono font-bold">KGBV-VZM</code>,{' '}
                <code className="font-mono font-bold">KGBV-GTD</code>,{' '}
                <code className="font-mono font-bold">KGBV-DNK</code>), student usernames, passwords, and export CSVs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('schools')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2D3134] hover:bg-[#1D2D35] text-white text-xs font-bold shrink-0"
            >
              <Building2 className="w-4 h-4" /> Open School Roster
            </button>
          </SoftCard>

          {onSeedCurriculum && missingCuratedCount > 0 && (
            <SoftCard className="bg-[#FFF5F5] border-[#FECDD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-extrabold text-[#1D2D35]">
                  Publish Official School & University Curriculum ({missingCuratedCount} courses
                  ready)
                </div>
                <p className="text-xs text-[#4B5563]">
                  One click publishes the 5-Unit School AI syllabus and 4 University AI courses to
                  student portals.
                </p>
              </div>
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold disabled:opacity-50 shrink-0"
              >
                <UploadCloud className="w-4 h-4" />
                {seeding ? 'Publishing...' : 'Publish All Courses'}
              </button>
            </SoftCard>
          )}

          <SoftCard className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#1D2D35]">Managed Courses</h2>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="text-xs font-semibold text-[#E15B64] hover:underline"
              >
                View all courses →
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {portalCourses.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <StatusPill tone="indigo">{c.classCode}</StatusPill>
                      <StatusPill tone={c.academicLevel === 'SCHOOL' ? 'mint' : 'blue'}>
                        {c.academicLevel}
                      </StatusPill>
                    </div>
                    <h3 className="font-extrabold text-sm text-[#1D2D35]">{c.title}</h3>
                    <p className="text-xs text-[#4B5563]">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCourse(c.id)}
                    className="py-2 px-4 rounded-xl bg-[#2D3134] hover:bg-[#1D2D35] text-white text-xs font-bold shrink-0 transition"
                  >
                    Manage Course
                  </button>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-[#1D2D35] flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#F28B82]" />
                ExamFlow · Published QR Tests
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-bold transition"
              >
                <QrCode className="w-3.5 h-3.5" /> Open ExamFlow →
              </button>
            </div>
            {livePortalExams.length === 0 ? (
              <div className="p-4 rounded-2xl bg-[#FAFAFC] border border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#4B5563]">
                  No active QR tests yet. Create a timed QR test to send directly to School or University students.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('exams')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2D3134] hover:bg-[#1D2D35] text-white text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" /> Create QR Test
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {livePortalExams.map((ex) => {
                  const lvl = ex.targetLevel || courseLevelById.get(ex.courseId) || 'ALL';
                  return (
                    <div
                      key={ex.id}
                      className="p-3.5 rounded-2xl bg-[#FAFAFC] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <StatusPill tone="mint">{ex.status}</StatusPill>
                          <StatusPill tone="indigo">
                            {ACADEMIC_LEVEL_LABELS[lvl as AcademicLevel] || 'All Portals'}
                          </StatusPill>
                        </div>
                        <div className="font-bold text-sm text-[#1D2D35]">{ex.title}</div>
                        <div className="text-xs text-[#4B5563]">
                          {ex.courseTitle} · Time limit: {ex.durationMinutes} min · Token:{' '}
                          <code className="font-semibold text-[#E15B64]">{ex.accessToken}</code>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('exams')}
                        className="py-2 px-4 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold shrink-0"
                      >
                        View QR & Grade
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </SoftCard>
        </>
      )}

      {showAnnouncementModal && onPostPortalAnnouncement && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-[#1D2D35]">Post Announcement</h3>
              <button type="button" onClick={() => setShowAnnouncementModal(false)}>
                <X className="w-5 h-5 text-[#4B5563]" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setPostingAnn(true);
                try {
                  await onPostPortalAnnouncement(annTitle, annBody, annTarget);
                  setShowAnnouncementModal(false);
                  setAnnTitle('');
                  setAnnBody('');
                  setAnnTarget('ALL');
                } finally {
                  setPostingAnn(false);
                }
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-bold text-[#4B5563] mb-1">
                  Target Students
                </label>
                <select
                  value={annTarget}
                  onChange={(e) => setAnnTarget(e.target.value as AcademicLevel)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
                >
                  <option value="ALL">All Portals</option>
                  <option value="SCHOOL">School Students Only</option>
                  <option value="INTERMEDIATE">Intermediate Students Only</option>
                  <option value="DEGREE">Degree Students Only</option>
                  <option value="UNIVERSITY">B.Tech / University Students Only</option>
                  <option value="FACULTY">Faculty (Learning) Only</option>
                  <option value="RESEARCH">Researchers Only</option>
                </select>
              </div>
              <input
                type="text"
                required
                minLength={2}
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="Announcement Title"
                className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
              />
              <textarea
                rows={3}
                required
                minLength={2}
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                placeholder="Scrolling message to students..."
                className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
              />
              <button
                type="submit"
                disabled={postingAnn}
                className="w-full py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-sm font-bold transition disabled:opacity-50"
              >
                {postingAnn ? 'Posting...' : 'Post Announcement'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
