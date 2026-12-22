import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  ClipboardList,
  Code2,
  Home,
  LogOut,
  QrCode,
  Sparkles,
  TrendingUp,
  User as UserIcon,
  X,
} from 'lucide-react';
import { BrandLogo, StatusPill } from './components/Common';
import { ALL_CURATED_SEEDS } from './data/curriculumCatalog';
import { AiTutorPage } from './pages/AiTutorPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage, type NavTab } from './pages/DashboardPage';
import { ExamFlowPage } from './pages/ExamFlowPage';
import { FacultySchoolRosterPage } from './pages/FacultySchoolRosterPage';
import { SyllabusBookPage } from './pages/SyllabusBookPage';
import { LandingAuthPage } from './pages/LandingAuthPage';
import { PracticePlaygroundPage } from './pages/PracticePlaygroundPage';
import { NotificationsPage, ProfilePage, ProgressPage } from './pages/ProgressAndProfilePages';
import {
  generateDraftExamQuestions,
  generateLessonDraft,
  streamAskAToAi,
} from './services/aiService';
import {
  addCourseLesson,
  addCourseUnit,
  createAssignment,
  createCourse,
  createExamWithKey,
  enrollByClassCode,
  enrollInCourse,
  gradeSubmission,
  markNotificationRead,
  postCourseAnnouncement,
  postPortalAnnouncement,
  publishCuratedCurriculum,
  recordLessonProgress,
  revokeCertificate,
  signInWithRole,
  signOutRoleSession,
  submitAssignment,
  subscribeActiveSession,
  subscribeAiConversations,
  subscribeAllAnnouncements,
  subscribeAssignments,
  subscribeCertificates,
  subscribeEnrollments,
  subscribeExamAttempts,
  subscribeExams,
  subscribeFacultyCourses,
  subscribeNotifications,
  subscribePublishedCourses,
  subscribeSubmissions,
  subscribeUserDocuments,
  updateUserProfile,
  verifyCertificateByToken,
} from './services/firestoreService';
import type {
  AiConversation,
  Announcement,
  AppNotification,
  Assignment,
  AssignmentSubmission,
  Course,
  CourseCertificate,
  Enrollment,
  Exam,
  ExamAttempt,
  UserDocument,
  UserProfile,
} from './types/models';
import { USER_ROLE_META } from './types/models';

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeActiveSession(setProfile);
  }, []);

  if (!profile) {
    return (
      <LandingAuthPage
        onRoleSignIn={(input) => {
          setAuthError(null);
          try {
            signInWithRole(input);
          } catch (err) {
            setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
          }
        }}
        authError={authError}
        onClearError={() => setAuthError(null)}
      />
    );
  }

  return (
    <WorkspaceShell
      key={profile.userId}
      profile={profile}
      onSignOut={() => signOutRoleSession()}
    />
  );
}

function WorkspaceShell({
  profile,
  onSignOut,
}: {
  profile: UserProfile;
  onSignOut: () => void;
}) {
  const isFaculty = profile.role === 'ADMIN';
  const [tab, setTab] = useState<NavTab>('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [aiContext, setAiContext] = useState('');
  const [banner, setBanner] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);

  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [certificates, setCertificates] = useState<CourseCertificate[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [conversations, setConversations] = useState<AiConversation[]>([]);

  useEffect(() => {
    const unsubs = [
      isFaculty
        ? subscribeFacultyCourses(profile.userId, setCourses)
        : subscribePublishedCourses(setCourses),
      subscribeEnrollments(profile.userId, isFaculty, setEnrollments),
      subscribeAssignments(profile.userId, isFaculty, setAssignments),
      subscribeSubmissions(profile.userId, isFaculty, setSubmissions),
      subscribeExams(profile.userId, isFaculty, setExams),
      subscribeExamAttempts(profile.userId, isFaculty, setAttempts),
      subscribeCertificates(profile.userId, isFaculty, setCertificates),
      subscribeAllAnnouncements(setAnnouncements),
      subscribeNotifications(profile.userId, setNotifications),
      subscribeUserDocuments(profile.userId, setDocuments),
      subscribeAiConversations(profile.userId, setConversations),
    ];
    return () => unsubs.forEach((u) => u());
  }, [profile.userId, isFaculty]);

  const notifyOk = (text: string) => setBanner({ tone: 'ok', text });
  const notifyErr = (err: unknown) =>
    setBanner({
      tone: 'err',
      text: err instanceof Error ? err.message : 'Something went wrong.',
    });

  const handleSeedCurriculum = async () => {
    try {
      const count = await publishCuratedCurriculum(profile, ALL_CURATED_SEEDS, courses);
      notifyOk(
        count > 0
          ? `Published ${count} official curriculum course(s)!`
          : 'All official curriculum courses are already published.'
      );
    } catch (err) {
      notifyErr(err);
    }
  };

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'playground', label: 'Code & SQL', icon: <Code2 className="w-4 h-4" /> },
    { id: 'ai', label: 'Ask AI', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'exams', label: 'ExamFlow', icon: <QrCode className="w-4 h-4" /> },
    { id: 'assignments', label: 'Assignments', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'certificates', label: 'Certificates', icon: <Award className="w-4 h-4" /> },
    { id: 'progress', label: 'Progress', icon: <TrendingUp className="w-4 h-4" /> },
    ...(isFaculty
      ? [{ id: 'schools' as NavTab, label: 'School Roster', icon: <Building2 className="w-4 h-4" /> }]
      : []),
    { id: 'profile', label: 'Profile', icon: <UserIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="h-screen overflow-hidden bg-[#FFF7F9] text-[#2D1220] flex flex-col">
      {/* Static Top Navbar */}
      <header className="shrink-0 z-30 h-16 bg-white border-b border-[#F5D0DE] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedCourseId(null);
              setTab('dashboard');
            }}
          >
            <BrandLogo compact />
          </button>
          <span className="hidden sm:inline-flex">
            <StatusPill tone={isFaculty ? 'indigo' : 'mint'}>
              {USER_ROLE_META[profile.role].label}
            </StatusPill>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {profile.role === 'SCHOOL_STUDENT' && (
            <div className="hidden lg:inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] px-2.5 py-1 text-xs font-bold text-[#4A142C]">
              <BookOpen className="w-3.5 h-3.5 text-[#C2185B]" />
              <span>Syllabus Book:</span>
              <a
                href="/AI_Fundamentals_My_AI_Journey_Book.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-0.5 rounded-full bg-white hover:bg-[#C2185B] hover:text-white text-[#C2185B] transition"
              >
                View PDF
              </a>
              <a
                href="/AI_Fundamentals_My_AI_Journey_Book.pdf"
                download="AI_Fundamentals_My_AI_Journey_Book.pdf"
                className="px-2 py-0.5 rounded-full bg-[#C2185B] hover:bg-[#9D174D] text-white transition"
              >
                Download
              </a>
            </div>
          )}
          <button
            type="button"
            onClick={() => setTab('profile')}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF0F5] border border-[#F5C6D6] text-xs font-semibold text-[#BE185D]"
          >
            <UserIcon className="w-3.5 h-3.5" />
            {profile.fullName}
            {profile.rollNumber && profile.role !== 'ADMIN' ? ` (${profile.rollNumber})` : ''}
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#F2B5CA] hover:bg-[#FFF0F5] hover:border-[#C2185B] hover:text-[#BE185D] text-xs font-semibold text-[#4A142C] transition"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex min-h-0 w-full">
        {/* Static Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-56 shrink-0 h-full overflow-y-auto border-r border-[#F5D0DE] bg-white p-4 gap-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id !== 'courses') setSelectedCourseId(null);
                setTab(item.id);
              }}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                tab === item.id
                  ? 'bg-[#C2185B] text-white shadow-xs'
                  : 'text-[#4A142C] hover:bg-[#FFF0F5] hover:text-[#BE185D]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        {/* Scrollable Main Content */}
        <main className="flex-1 min-w-0 h-full overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 md:pb-8 space-y-5">
          {banner && (
            <div
              className={`p-3.5 rounded-2xl text-sm font-medium flex items-center justify-between gap-3 ${
                banner.tone === 'ok'
                  ? 'bg-[#CCFBF1] text-[#0D9488]'
                  : 'bg-[#FEE2E2] text-[#DC2626]'
              }`}
            >
              <span>{banner.text}</span>
              <button type="button" onClick={() => setBanner(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {tab === 'dashboard' && (
            <DashboardPage
              profile={profile}
              courses={courses}
              enrollments={enrollments}
              assignments={assignments}
              exams={exams}
              certificates={certificates}
              announcements={announcements}
              notifications={notifications}
              onNavigate={setTab}
              onOpenCourse={(id) => {
                setSelectedCourseId(id);
                setTab('courses');
              }}
              onSeedCurriculum={isFaculty ? handleSeedCurriculum : undefined}
              onPostPortalAnnouncement={
                isFaculty
                  ? async (title, body, targetLevel) => {
                      try {
                        await postPortalAnnouncement(profile.fullName, title, body, targetLevel);
                        notifyOk('Announcement published to students!');
                      } catch (err) {
                        notifyErr(err);
                      }
                    }
                  : undefined
              }
            />
          )}

          {tab === 'courses' && (
            <CoursesPage
              profile={profile}
              courses={courses}
              enrollments={enrollments}
              assignments={assignments}
              submissions={submissions}
              attempts={attempts}
              selectedCourseId={selectedCourseId}
              onSelectCourse={setSelectedCourseId}
              onSeedCurriculum={isFaculty ? handleSeedCurriculum : undefined}
              onCreateCourse={async (input) => {
                try {
                  const id = await createCourse({ faculty: profile, ...input });
                  notifyOk('Course created!');
                  return id;
                } catch (err) {
                  notifyErr(err);
                  throw err;
                }
              }}
              onAddUnit={async (course, title, description, orderIndex) => {
                try {
                  await addCourseUnit(course, title, description, orderIndex);
                  notifyOk('Unit added.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onAddLesson={async (course, input) => {
                try {
                  await addCourseLesson(course, input);
                  notifyOk('Lesson saved.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onGenerateLessonDraft={generateLessonDraft}
              onPostAnnouncement={async (course, title, body) => {
                try {
                  await postCourseAnnouncement(course, profile.fullName, title, body);
                  notifyOk('Announcement posted.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onEnrollCourse={async (course) => {
                try {
                  await enrollInCourse(course, profile);
                  notifyOk(`Enrolled in ${course.title}.`);
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onEnrollByCode={async (code) => {
                try {
                  const joined = await enrollByClassCode(code, profile);
                  notifyOk(`Joined ${joined.title}!`);
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onRecordLessonProgress={async (input) => {
                try {
                  const certIssued = await recordLessonProgress({
                    ...input,
                    student: profile,
                  });
                  if (certIssued) {
                    notifyOk(
                      'Congratulations! You have successfully completed your course. Your certificate is ready to download.'
                    );
                  } else if (input.quizScorePercent !== null) {
                    notifyOk(`Quiz submitted! Score: ${input.quizScorePercent}%.`);
                  } else {
                    notifyOk('Progress saved!');
                  }
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onAskAiWithContext={(ctx) => {
                setAiContext(ctx);
                setTab('ai');
              }}
            />
          )}

          {tab === 'ai' && (
            <AiTutorPage
              profile={profile}
              documents={documents}
              conversations={conversations}
              initialContext={aiContext}
              onClearInitialContext={() => setAiContext('')}
              onStreamAiReply={streamAskAToAi}
            />
          )}

          {tab === 'exams' && (
            <ExamFlowPage
              profile={profile}
              courses={courses}
              exams={exams}
              attempts={attempts}
              onCreateExam={async (input) => {
                const id = await createExamWithKey({ faculty: profile, ...input });
                notifyOk('Exam published with QR code & uploaded to student dashboard!');
                return id;
              }}
              onQuickCreateCourse={async (input) => {
                const newId = await createCourse({
                  faculty: profile,
                  ...input,
                  requireAllLessons: true,
                  requireAssignments: false,
                  minQuizScore: 60,
                  requireFinalExam: false,
                });
                return {
                  id: newId,
                  facultyId: profile.userId,
                  facultyName: profile.fullName,
                  ...input,
                  classCode: 'EXAM',
                  published: true,
                  requireAllLessons: true,
                  requireAssignments: false,
                  minQuizScore: 60,
                  requireFinalExam: false,
                  unitCount: 0,
                  lessonCount: 0,
                  enrolledCount: 0,
                };
              }}
              onGenerateExamQuestions={generateDraftExamQuestions}
            />
          )}

          {tab === 'assignments' && (
            <AssignmentsPage
              profile={profile}
              courses={courses}
              assignments={assignments}
              submissions={submissions}
              onCreateAssignment={async (input) => {
                try {
                  await createAssignment(input);
                  notifyOk('Assignment published.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onSubmitAssignment={async (input) => {
                try {
                  await submitAssignment({ ...input, student: profile });
                  notifyOk('Assignment submitted!');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onGradeSubmission={async (id, marks, maxMarks, feedback) => {
                try {
                  await gradeSubmission(id, marks, maxMarks, feedback);
                  notifyOk('Grade saved.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
            />
          )}

          {tab === 'certificates' && (
            <CertificatesPage
              profile={profile}
              certificates={certificates}
              onVerifyToken={verifyCertificateByToken}
              onRevokeCertificate={async (cert, reason) => {
                try {
                  await revokeCertificate(cert, reason);
                  notifyOk('Certificate revoked.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
            />
          )}

          {tab === 'progress' && (
            <ProgressPage
              profile={profile}
              enrollments={enrollments}
              attempts={attempts}
              certificates={certificates}
            />
          )}

          {tab === 'schools' && isFaculty && <FacultySchoolRosterPage profile={profile} />}

          {tab === 'syllabus' && profile.role === 'SCHOOL_STUDENT' && (
            <SyllabusBookPage profile={profile} />
          )}

          {tab === 'playground' && <PracticePlaygroundPage role={profile.role} />}

          {tab === 'notifications' && (
            <NotificationsPage
              notifications={notifications}
              onMarkRead={markNotificationRead}
            />
          )}

          {tab === 'profile' && (
            <ProfilePage
              profile={profile}
              onUpdateProfile={async (input) => {
                try {
                  await updateUserProfile(input);
                  notifyOk('Profile updated.');
                } catch (err) {
                  notifyErr(err);
                }
              }}
              onSignOut={onSignOut}
            />
          )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#F5D0DE] px-2 py-1.5 flex justify-around">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold ${
              tab === item.id ? 'text-[#C2185B]' : 'text-[#4A142C]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
