import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Download,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Layers,
  LogIn,
  Microscope,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ErrorBanner } from '../components/Common';
import {
  FACULTY_ADMIN_ID,
  FACULTY_ADMIN_PASSWORD,
  loginWithBackend,
  recoverAccountWithBackend,
  registerWithBackend,
} from '../services/firestoreService';
import { getStudentsForSchool, SCHOOLS } from '../../shared/schoolRoster.mjs';
import type { UserRole } from '../types/models';

const ROLE_OPTIONS: {
  role: UserRole;
  tabLabel: string;
  badge: string;
  title: string;
  demoUser: string;
  icon: React.ReactNode;
}[] = [
  {
    role: 'SCHOOL_STUDENT',
    tabLabel: 'School Students',
    badge: '4 Schools · 311 DB',
    title: 'School Students Portal',
    demoUser: 'bhp01',
    icon: <BookOpen className="w-4 h-4" />,
  },
  {
    role: 'INTERMEDIATE_STUDENT',
    tabLabel: 'Intermediate',
    badge: 'Classes 11–12 DB',
    title: 'Intermediate Students Portal',
    demoUser: 'kiran',
    icon: <Layers className="w-4 h-4" />,
  },
  {
    role: 'DEGREE_STUDENT',
    tabLabel: 'Degree Students',
    badge: 'B.Sc / BCA / BBA DB',
    title: 'Degree Students Portal',
    demoUser: 'sneha',
    icon: <Award className="w-4 h-4" />,
  },
  {
    role: 'UNIVERSITY_STUDENT',
    tabLabel: 'B.Tech / University',
    badge: 'Engineering / PG DB',
    title: 'B.Tech & University Portal',
    demoUser: 'diya',
    icon: <GraduationCap className="w-4 h-4" />,
  },
  {
    role: 'FACULTY',
    tabLabel: 'Faculty',
    badge: 'Educators DB',
    title: 'Faculty Portal',
    demoUser: 'admin',
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    role: 'RESEARCHER',
    tabLabel: 'Researchers',
    badge: 'Research Lab DB',
    title: 'Researchers Portal',
    demoUser: 'meera',
    icon: <Microscope className="w-4 h-4" />,
  },
];

export function LandingAuthPage({
  authError,
  onClearError,
}: {
  onRoleSignIn?: (input: {
    fullName: string;
    role: UserRole;
    rollNumber?: string;
    institution?: string;
    academicLevel?: string;
    adminId?: string;
    adminPassword?: string;
  }) => void;
  authError: string | null;
  onClearError: () => void;
}) {
  const [view, setView] = useState<'landing' | 'login'>('landing');
  const [selectedRole, setSelectedRole] = useState<UserRole>('SCHOOL_STUDENT');
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'recover'>('login');
  const [localError, setLocalError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Common Login + Recover fields (strictly per-role username + password, zero email)
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [recoveryCodeInput, setRecoveryCodeInput] = useState('');
  const [recoverNewPassword, setRecoverNewPassword] = useState('');

  // Pre-provisioned School Student Login selector (4 schools with unique school codes)
  const [selectedSchoolCode, setSelectedSchoolCode] = useState<string>(SCHOOLS[0]?.schoolCode || 'KGBV-BHP');
  const [selectedStudentUsername, setSelectedStudentUsername] = useState<string>('');
  const [showCredentialsList, setShowCredentialsList] = useState(false);
  const [credentialSearch, setCredentialSearch] = useState('');
  const [credentialClassFilter, setCredentialClassFilter] = useState<'ALL' | '8th' | '9th'>('ALL');

  // Shared language & roll states for student registration portals
  const [regFullName, setRegFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [schoolRollNo, setSchoolRollNo] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('Telugu');

  // Intermediate Registration fields
  const [interCollege, setInterCollege] = useState('');
  const [interYear, setInterYear] = useState('1st Year (Class 11)');
  const [interStream, setInterStream] = useState('MPC');

  // Degree Registration fields
  const [degreeCollege, setDegreeCollege] = useState('');
  const [degreeCourseName, setDegreeCourseName] = useState('B.Sc Computer Science');
  const [degreeDept, setDegreeDept] = useState('Computer Applications');

  // University Student Registration fields
  const [uniName, setUniName] = useState('');
  const [uniRegNo, setUniRegNo] = useState('');
  const [uniDept, setUniDept] = useState('Computer Science');
  const [uniDegree, setUniDegree] = useState('B.Tech CSE');
  const [uniYear, setUniYear] = useState('3rd Year');
  const [uniSemester, setUniSemester] = useState('5th Semester');

  // Researcher Registration fields
  const [researchInstitution, setResearchInstitution] = useState('');
  const [researcherIdInput, setResearcherIdInput] = useState('');
  const [researchDomain, setResearchDomain] = useState('AI & Machine Learning');
  const [researchTrack, setResearchTrack] = useState('PhD / AI Scholar');

  // Faculty Registration fields
  const [facultyIdInput, setFacultyIdInput] = useState('');
  const [facultyInstitution, setFacultyInstitution] = useState('');
  const [facultyDept, setFacultyDept] = useState('AI & Data Science');
  const [facultyDesignation, setFacultyDesignation] = useState('Assistant Professor');
  const [facultySpecialization, setFacultySpecialization] = useState('Artificial Intelligence');

  const openLoginForRole = (role?: UserRole) => {
    if (role) {
      setSelectedRole(role);
      if (role === 'SCHOOL_STUDENT') setAuthMode('login');
    }
    setLocalError(null);
    setStatusNotice(null);
    onClearError();
    setView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'landing') {
    return (
      <div className="h-dvh overflow-hidden bg-[#F5F6F8] relative flex flex-col justify-between text-[#1D2D35]">
        {/* Sweeping white curved ribbon arc matching the reference design */}
        <svg
          viewBox="0 0 1200 760"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M 240 -20 C 40 240, 120 470, 560 400 C 940 340, 1080 560, 1240 730"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.98"
          />
        </svg>

        {/* Top Navbar */}
        <header className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-10 pt-4 sm:pt-5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center">
            <img
              src="/images/a2ai-logo.png"
              alt="A2AI"
              className="h-10 sm:h-11 w-auto object-contain select-none"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-2">
            {[
              { label: 'School', role: 'SCHOOL_STUDENT' as UserRole },
              { label: 'Intermediate', role: 'INTERMEDIATE_STUDENT' as UserRole },
              { label: 'Degree', role: 'DEGREE_STUDENT' as UserRole },
              { label: 'B.Tech / Uni', role: 'UNIVERSITY_STUDENT' as UserRole },
              { label: 'Faculty', role: 'FACULTY' as UserRole },
              { label: 'Research', role: 'RESEARCHER' as UserRole },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => openLoginForRole(item.role)}
                className="px-3.5 py-2 rounded-full bg-white text-xs font-medium text-[#1D2D35] shadow-xs hover:bg-[#FFF0F1] hover:text-[#E56B6F] transition"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openLoginForRole('SCHOOL_STUDENT')}
              className="text-sm font-semibold text-[#1D2D35] hover:text-[#E56B6F] transition"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => openLoginForRole('SCHOOL_STUDENT')}
              className="px-5 py-2 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-sm font-semibold shadow-sm transition"
            >
              Get Started
            </button>
          </div>
        </header>

        {/* Hero Main Content */}
        <main className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-10 pt-2 sm:pt-4 flex-1 min-h-0 flex flex-col justify-between">
          {/* Floating coral-pink 3D felt star peeking from top-right */}
          <img
            src="/images/star-pink.png"
            alt="Coral Pink 3D Star"
            className="hidden sm:block absolute -right-10 top-6 w-28 lg:w-32 h-28 lg:h-32 object-contain rotate-12 pointer-events-none select-none"
          />

          {/* Centered 2-Line Bold Headline */}
          <div className="max-w-4xl mx-auto text-center pt-6 sm:pt-10 shrink-0">
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] xl:text-[72px] font-extrabold tracking-tight text-[#1D2D35] leading-[1.06]">
              <span className="block">Curiosity In.</span>
              <span className="block mt-1">Intelligence Out.</span>
            </h1>
          </div>

          {/* Bottom 2-Column Row Anchored Comfortably Below Headline */}
          <div className="relative mt-auto pt-4 grid lg:grid-cols-12 gap-6 items-end min-h-0">
            {/* Left: Peach-coral 3D Airplane + Tagline + Dark Action Tiles + Get Started */}
            <div className="lg:col-span-6 pb-6 sm:pb-10 flex flex-col items-start gap-3.5 relative z-10">
              <div className="hidden sm:block w-32 xl:w-36 -ml-2">
                <img
                  src="/images/plane-pink.png"
                  alt="Coral Peach 3D Airplane"
                  className="w-full h-auto select-none pointer-events-none -rotate-6"
                />
              </div>

              <p className="text-sm sm:text-base font-medium text-[#374151] max-w-[290px] leading-relaxed">
                Your AI tutor, A2AI, gets you learning from day one and helps you master AI
                faster.
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openLoginForRole('SCHOOL_STUDENT')}
                  title="School Student Login"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#2D3134] text-white flex flex-col items-center justify-center shadow-md hover:bg-[#1D2D35] transition"
                >
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-[8px] font-bold mt-0.5 uppercase">School</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLoginForRole('UNIVERSITY_STUDENT')}
                  title="University Student Login"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#2D3134] text-white flex flex-col items-center justify-center shadow-md hover:bg-[#1D2D35] transition"
                >
                  <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-[8px] font-bold mt-0.5 uppercase">Uni</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLoginForRole('SCHOOL_STUDENT')}
                  className="inline-flex items-center gap-1.5 px-5 h-12 sm:h-14 rounded-2xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-sm font-bold shadow-md transition"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Peeking Coral-Pink 3D Fluffy Mascot with Animated Head & Eyes */}
            <div className="lg:col-span-6 flex justify-end items-end relative pointer-events-none">
              <div className="animate-cat-head relative w-48 sm:w-56 lg:w-[250px] xl:w-[280px] -mr-4 sm:-mr-6 select-none">
                <img
                  src="/images/mascot-eyes-blank.png"
                  alt="A2AI Mascot"
                  className="w-full h-auto block object-contain"
                />

                {/* Left Animated Eye */}
                <div
                  className="absolute rounded-[48%] overflow-hidden flex items-center justify-center"
                  style={{ left: '23.88%', top: '24.85%', width: '19.97%', height: '19.58%' }}
                >
                  <div className="animate-cat-eyes w-[56%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,#3B2828_0%,#140C0C_65%,#080505_100%)] relative mt-[12%] shadow-inner">
                    <div className="absolute top-[20%] left-[22%] w-[24%] h-[24%] rounded-full bg-white/95" />
                  </div>
                </div>

                {/* Right Animated Eye */}
                <div
                  className="absolute rounded-[48%] overflow-hidden flex items-center justify-center"
                  style={{ left: '54.75%', top: '24.85%', width: '20.95%', height: '19.81%' }}
                >
                  <div className="animate-cat-eyes w-[56%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,#3B2828_0%,#140C0C_65%,#080505_100%)] relative mt-[12%] shadow-inner">
                    <div className="absolute top-[20%] left-[22%] w-[24%] h-[24%] rounded-full bg-white/95" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- SIX INDEPENDENT PORTALS: LOGIN / REGISTER / RECOVER (SEPARATE DB PER ROLE) ---
  const current = ROLE_OPTIONS.find((r) => r.role === selectedRole) || ROLE_OPTIONS[0];
  const combinedError = localError || authError;
  const activeSchool = SCHOOLS.find((s) => s.schoolCode === selectedSchoolCode) || SCHOOLS[0];
  const activeSchoolStudents = getStudentsForSchool(activeSchool.schoolCode);
  const filteredRosterStudents = activeSchoolStudents.filter((st) => {
    const matchesClass =
      credentialClassFilter === 'ALL' || st.classGrade.includes(credentialClassFilter);
    const q = credentialSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      st.fullName.toLowerCase().includes(q) ||
      st.username.toLowerCase().includes(q) ||
      st.rollNo.toLowerCase().includes(q);
    return matchesClass && matchesSearch;
  });

  const downloadSchoolCredentialsCsv = () => {
    const headers = ['S.No', 'School Code', 'School Name', 'Student Name', 'Class', 'Roll No', 'Username', 'Password', 'Recovery Code'];
    const lines = [
      headers.join(','),
      ...activeSchoolStudents.map((st) =>
        [
          st.sno,
          st.schoolCode,
          `"${st.schoolName.replace(/"/g, '""')}"`,
          `"${st.fullName.replace(/"/g, '""')}"`,
          st.classGrade,
          st.rollNo,
          st.username,
          st.defaultPassword,
          st.recoveryCode,
        ].join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSchool.schoolCode.toLowerCase()}_credentials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fillDemoForRole = () => {
    setLocalError(null);
    if (selectedRole === 'SCHOOL_STUDENT') {
      const firstStudent = activeSchoolStudents[0];
      if (firstStudent) {
        setSelectedStudentUsername(firstStudent.username);
        setLoginUsername(firstStudent.username);
        setLoginPassword(firstStudent.defaultPassword);
      }
    } else if (selectedRole === 'INTERMEDIATE_STUDENT') {
      setLoginUsername('kiran');
      setLoginPassword('inter123');
    } else if (selectedRole === 'DEGREE_STUDENT') {
      setLoginUsername('sneha');
      setLoginPassword('degree123');
    } else if (selectedRole === 'UNIVERSITY_STUDENT') {
      setLoginUsername('diya');
      setLoginPassword('uni123');
    } else if (selectedRole === 'RESEARCHER') {
      setLoginUsername('meera');
      setLoginPassword('research123');
    } else {
      setLoginUsername(FACULTY_ADMIN_ID);
      setLoginPassword(FACULTY_ADMIN_PASSWORD);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setStatusNotice(null);
    onClearError();
    setSubmitting(true);

    try {
      if (authMode === 'login') {
        await loginWithBackend({
          role: selectedRole,
          username: loginUsername,
          password: loginPassword,
          schoolCode: selectedRole === 'SCHOOL_STUDENT' ? selectedSchoolCode : undefined,
        });
      } else if (authMode === 'register') {
        if (selectedRole === 'SCHOOL_STUDENT') {
          throw new Error('Account creation is disabled for School Students. Choose your school and sign in with assigned credentials.');
        }
        if (regPassword !== regConfirmPassword) {
          throw new Error('Password and Confirm Password do not match.');
        }
        const payload =
          selectedRole === 'INTERMEDIATE_STUDENT'
            ? {
                role: 'INTERMEDIATE_STUDENT',
                fullName: regFullName,
                username: regUsername,
                password: regPassword,
                collegeName: interCollege,
                classYear: interYear,
                streamGroup: interStream,
                studentRollNo: schoolRollNo,
                preferredLanguage,
              }
              : selectedRole === 'DEGREE_STUDENT'
                ? {
                    role: 'DEGREE_STUDENT',
                    fullName: regFullName,
                    username: regUsername,
                    password: regPassword,
                    collegeName: degreeCollege,
                    registrationNo: uniRegNo,
                    department: degreeDept,
                    degreeCourse: degreeCourseName,
                    academicYear: uniYear,
                    semester: uniSemester,
                  }
                : selectedRole === 'UNIVERSITY_STUDENT'
                  ? {
                      role: 'UNIVERSITY_STUDENT',
                      fullName: regFullName,
                      username: regUsername,
                      password: regPassword,
                      universityName: uniName,
                      registrationNo: uniRegNo,
                      department: uniDept,
                      degreeCourse: uniDegree,
                      academicYear: uniYear,
                      semester: uniSemester,
                    }
                  : selectedRole === 'RESEARCHER'
                    ? {
                        role: 'RESEARCHER',
                        fullName: regFullName,
                        username: regUsername,
                        password: regPassword,
                        institutionName: researchInstitution,
                        researcherId: researcherIdInput,
                        researchDomain,
                        researchTrack,
                      }
                    : {
                        role: 'FACULTY',
                        fullName: regFullName,
                        username: regUsername,
                        password: regPassword,
                        facultyId: facultyIdInput,
                        institutionName: facultyInstitution,
                        department: facultyDept,
                        designation: facultyDesignation,
                        specialization: facultySpecialization,
                      };

        const res = await registerWithBackend(payload);
        if (res.pendingApproval) {
          setAuthMode('login');
          setLoginUsername(regUsername);
          setStatusNotice(
            `Faculty account registered & PENDING approval. Save your Recovery Code: ${res.recoveryCode} — ask Faculty Admin (admin) to approve.`
          );
        } else {
          setStatusNotice(`Account created! Recovery Code: ${res.recoveryCode}`);
        }
      } else {
        await recoverAccountWithBackend({
          role: selectedRole,
          username: loginUsername,
          recoveryCode: recoveryCodeInput,
          newPassword: recoverNewPassword,
        });
        setAuthMode('login');
        setLoginPassword('');
        setStatusNotice('Password reset successfully! Sign in with your new password.');
      }
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] p-3 sm:p-5 text-[#1D2D35] flex flex-col">
      <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col rounded-[32px] bg-[#F5F6F8] border border-white shadow-xl overflow-hidden">
        <header className="px-6 h-16 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/a2ai-logo.png"
              alt="A2AI"
              className="h-9 w-auto object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setLocalError(null);
              onClearError();
              setView('landing');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5E7EB] bg-white text-xs font-semibold text-[#4B5563] hover:border-[#F28B82] hover:text-[#1D2D35]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
          <div className="w-full max-w-2xl space-y-4">
            {combinedError && (
              <ErrorBanner
                message={combinedError}
                onDismiss={() => {
                  setLocalError(null);
                  onClearError();
                }}
              />
            )}
            {statusNotice && (
              <div className="p-4 rounded-2xl bg-[#CCFBF1] border border-[#99F6E4] text-[#0D9488] text-xs sm:text-sm font-semibold">
                {statusNotice}
              </div>
            )}

            <div className="rounded-3xl bg-white border border-[#E5E7EB] shadow-xl p-6 sm:p-8 space-y-5">
              <div className="text-center space-y-2">
                <img
                  src="/images/a2ai-logo.png"
                  alt="A2AI Logo"
                  className="h-16 w-auto mx-auto object-contain"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F1] border border-[#FECDD3] text-[#E15B64] text-[11px] font-bold">
                    <UserCheck className="w-3.5 h-3.5 text-[#F28B82]" /> Separate Role Portals (Username Auth)
                  </span>
                </div>
                <h1 className="text-2xl font-extrabold text-[#1D2D35]">{current.title}</h1>
              </div>

              {/* 6 Independent Portal Tabs (Equal 2x3 Grid, Separate Database per Role) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ROLE_OPTIONS.map((opt) => {
                  const active = selectedRole === opt.role;
                  return (
                    <button
                      key={opt.role}
                      type="button"
                      onClick={() => {
                        setSelectedRole(opt.role);
                        if (opt.role === 'SCHOOL_STUDENT' && authMode === 'register') {
                          setAuthMode('login');
                        }
                        setLocalError(null);
                        setStatusNotice(null);
                        onClearError();
                      }}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col gap-1.5 ${
                        active
                          ? 'border-[#F28B82] bg-[#FFF5F5] shadow-xs'
                          : 'border-[#E5E7EB] bg-[#F9FAFB] hover:bg-white'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          active
                            ? 'bg-[#F28B82] text-white'
                            : 'bg-white border border-[#E5E7EB] text-[#6B7280]'
                        }`}
                      >
                        {opt.icon}
                      </div>
                      <div className="text-xs font-bold text-[#1D2D35]">{opt.tabLabel}</div>
                      <div className="text-[10px] text-[#6B7280]">{opt.badge}</div>
                    </button>
                  );
                })}
              </div>

              {/* Mode Switcher: Create Account disabled for School Students (pre-provisioned by school) */}
              <div className="flex gap-1.5 p-1 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB]">
                {(
                  (selectedRole === 'SCHOOL_STUDENT'
                    ? [
                        { id: 'login', label: 'Sign In' },
                        { id: 'recover', label: 'Recover Password' },
                      ]
                    : [
                        { id: 'login', label: 'Sign In' },
                        { id: 'register', label: 'Create Account' },
                        { id: 'recover', label: 'Recover Password' },
                      ]) as { id: 'login' | 'register' | 'recover'; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(m.id);
                      setLocalError(null);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                      authMode === m.id
                        ? 'bg-white text-[#1D2D35] shadow-xs'
                        : 'text-[#6B7280] hover:text-[#1D2D35]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === 'login' && (
                  <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-3.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#1D2D35] flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-[#F28B82]" /> {current.tabLabel} Login
                      </span>
                      <button
                        type="button"
                        onClick={fillDemoForRole}
                        className="text-[11px] font-semibold text-[#E15B64] hover:underline"
                      >
                        Fill Demo ({selectedRole === 'SCHOOL_STUDENT' ? activeSchoolStudents[0]?.username || 'bhp01' : current.demoUser})
                      </button>
                    </div>

                    {selectedRole === 'SCHOOL_STUDENT' && (
                      <div className="p-3.5 rounded-2xl bg-white border border-[#FECDD3] space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold text-[#1D2D35] flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-[#F28B82]" /> Select School (Account Pre-Provisioned)
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F1] border border-[#FECDD3] text-[#E15B64] text-[11px] font-extrabold font-mono">
                            Code: {activeSchool.schoolCode}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                              School Name *
                            </label>
                            <select
                              value={selectedSchoolCode}
                              onChange={(e) => {
                                setSelectedSchoolCode(e.target.value);
                                setSelectedStudentUsername('');
                                setLoginUsername('');
                                setLoginPassword('');
                                setLocalError(null);
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1D2D35] text-xs font-semibold"
                            >
                              {SCHOOLS.map((sc) => (
                                <option key={sc.schoolCode} value={sc.schoolCode}>
                                  {sc.schoolName} ({sc.schoolCode}) — {sc.studentCount} students
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                              Find Your Name (Fills Username)
                            </label>
                            <select
                              value={selectedStudentUsername}
                              onChange={(e) => {
                                const uname = e.target.value;
                                setSelectedStudentUsername(uname);
                                if (uname) setLoginUsername(uname);
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1D2D35] text-xs"
                            >
                              <option value="">-- Select student from {activeSchool.schoolName} --</option>
                              <optgroup label="Class 8th">
                                {activeSchoolStudents
                                  .filter((st) => st.classNum === '8')
                                  .map((st) => (
                                    <option key={st.username} value={st.username}>
                                      {String(st.sno).padStart(2, '0')}. {st.fullName} ({st.username})
                                    </option>
                                  ))}
                              </optgroup>
                              <optgroup label="Class 9th">
                                {activeSchoolStudents
                                  .filter((st) => st.classNum === '9')
                                  .map((st) => (
                                    <option key={st.username} value={st.username}>
                                      {String(st.sno).padStart(2, '0')}. {st.fullName} ({st.username})
                                    </option>
                                  ))}
                              </optgroup>
                            </select>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 flex-wrap pt-1 text-[11px] text-[#4B5563]">
                          <span>
                            {activeSchool.principalName ? `Principal: ${activeSchool.principalName} · ` : ''}
                            {activeSchool.mappedCollege ? `Mapped: ${activeSchool.mappedCollege} · ` : ''}
                            Username format: <code className="font-mono font-bold text-[#1D2D35]">{activeSchool.shortPrefix}01</code>
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={downloadSchoolCredentialsCsv}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] hover:bg-white text-[11px] font-semibold text-[#1D2D35]"
                            >
                              <Download className="w-3 h-3" /> CSV
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowCredentialsList((v) => !v)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF0F1] border border-[#FECDD3] text-[11px] font-bold text-[#E15B64]"
                            >
                              {showCredentialsList ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              {showCredentialsList ? 'Hide Credentials' : `View ${activeSchool.schoolCode} Credentials`}
                            </button>
                          </div>
                        </div>

                        {showCredentialsList && (
                          <div className="pt-2 border-t border-[#E5E7EB] space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <input
                                type="text"
                                value={credentialSearch}
                                onChange={(e) => setCredentialSearch(e.target.value)}
                                placeholder="Search student name or username..."
                                className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] text-xs"
                              />
                              <select
                                value={credentialClassFilter}
                                onChange={(e) => setCredentialClassFilter(e.target.value as 'ALL' | '8th' | '9th')}
                                className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] text-xs"
                              >
                                <option value="ALL">All Classes ({activeSchoolStudents.length})</option>
                                <option value="8th">Class 8th</option>
                                <option value="9th">Class 9th</option>
                              </select>
                            </div>
                            <div className="max-h-52 overflow-y-auto rounded-xl border border-[#E5E7EB]">
                              <table className="w-full text-left text-[11px]">
                                <thead className="bg-[#F5F6F8] text-[#4B5563] sticky top-0">
                                  <tr>
                                    <th className="px-2.5 py-1.5">#</th>
                                    <th className="px-2.5 py-1.5">Student Name</th>
                                    <th className="px-2.5 py-1.5">Class</th>
                                    <th className="px-2.5 py-1.5">Username</th>
                                    <th className="px-2.5 py-1.5">Password</th>
                                    <th className="px-2.5 py-1.5">Action</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F3F4F6]">
                                  {filteredRosterStudents.map((st) => (
                                    <tr key={st.username} className="hover:bg-[#FFF5F5]">
                                      <td className="px-2.5 py-1.5 font-mono">{st.sno}</td>
                                      <td className="px-2.5 py-1.5 font-semibold text-[#1D2D35]">{st.fullName}</td>
                                      <td className="px-2.5 py-1.5">{st.classGrade}</td>
                                      <td className="px-2.5 py-1.5 font-mono font-bold">{st.username}</td>
                                      <td className="px-2.5 py-1.5 font-mono text-[#E15B64] font-bold">{st.defaultPassword}</td>
                                      <td className="px-2.5 py-1.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setSelectedStudentUsername(st.username);
                                            setLoginUsername(st.username);
                                            setLoginPassword(st.defaultPassword);
                                          }}
                                          className="px-2 py-0.5 rounded bg-[#F28B82] text-white font-semibold hover:bg-[#EC756C]"
                                        >
                                          Use
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          {current.tabLabel} Username *
                        </label>
                        <input
                          type="text"
                          required
                          value={loginUsername}
                          onChange={(e) => setLoginUsername(e.target.value)}
                          placeholder={selectedRole === 'SCHOOL_STUDENT' ? activeSchoolStudents[0]?.username || 'bhp01' : current.demoUser}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#1D2D35] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          Password *
                        </label>
                        <input
                          type="password"
                          required
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#1D2D35] text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {authMode === 'register' && selectedRole !== 'SCHOOL_STUDENT' && (
                  <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-3.5">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          value={regFullName}
                          onChange={(e) => setRegFullName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          {selectedRole === 'FACULTY' ? 'Faculty Username *' : 'Username *'}
                        </label>
                        <input
                          type="text"
                          required
                          minLength={3}
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value.toLowerCase())}
                          placeholder="min 3 chars (no email)"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          Password (min 6) *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          Confirm Password *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                        />
                      </div>
                    </div>

                    {selectedRole === 'INTERMEDIATE_STUDENT' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Junior College Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={interCollege}
                              onChange={(e) => setInterCollege(e.target.value)}
                              placeholder="e.g. AP Model Junior College"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Year / Class *
                            </label>
                            <select
                              value={interYear}
                              onChange={(e) => setInterYear(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            >
                              <option value="1st Year (Class 11)">1st Year (Class 11)</option>
                              <option value="2nd Year (Class 12)">2nd Year (Class 12)</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Stream *
                            </label>
                            <select
                              value={interStream}
                              onChange={(e) => setInterStream(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            >
                              <option value="MPC">MPC</option>
                              <option value="BiPC">BiPC</option>
                              <option value="CEC">CEC</option>
                              <option value="MEC">MEC</option>
                              <option value="Vocational">Vocational</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Roll No (optional)
                            </label>
                            <input
                              type="text"
                              value={schoolRollNo}
                              onChange={(e) => setSchoolRollNo(e.target.value.toUpperCase())}
                              placeholder="INT-204"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm uppercase font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Language *
                            </label>
                            <select
                              value={preferredLanguage}
                              onChange={(e) => setPreferredLanguage(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            >
                              <option value="Telugu">Telugu (తెలుగు)</option>
                              <option value="Indian English">Indian English</option>
                              <option value="Hindi">Hindi (हिन्दी)</option>
                            </select>
                          </div>
                        </div>
                      </>
                    )}

                    {selectedRole === 'DEGREE_STUDENT' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Degree College Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={degreeCollege}
                              onChange={(e) => setDegreeCollege(e.target.value)}
                              placeholder="e.g. Govt Degree College"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Registration / Hall Ticket No *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniRegNo}
                              onChange={(e) => setUniRegNo(e.target.value.toUpperCase())}
                              placeholder="e.g. DEG-24-309"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm uppercase font-mono"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Degree Program *
                            </label>
                            <select
                              value={degreeCourseName}
                              onChange={(e) => setDegreeCourseName(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            >
                              <option value="B.Sc Computer Science">B.Sc Computer Science</option>
                              <option value="BCA">BCA</option>
                              <option value="B.Sc Data Science">B.Sc Data Science</option>
                              <option value="B.Com Computer Applications">B.Com Computer Applications</option>
                              <option value="BBA">BBA</option>
                              <option value="B.A">B.A</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Department *
                            </label>
                            <input
                              type="text"
                              required
                              value={degreeDept}
                              onChange={(e) => setDegreeDept(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {selectedRole === 'RESEARCHER' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Research Institute / Lab / University *
                            </label>
                            <input
                              type="text"
                              required
                              value={researchInstitution}
                              onChange={(e) => setResearchInstitution(e.target.value)}
                              placeholder="e.g. IIIT AI Research Lab"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Researcher / ORCID ID *
                            </label>
                            <input
                              type="text"
                              required
                              value={researcherIdInput}
                              onChange={(e) => setResearcherIdInput(e.target.value.toUpperCase())}
                              placeholder="RES-AI-09"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm uppercase font-mono"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Research Domain *
                            </label>
                            <input
                              type="text"
                              required
                              value={researchDomain}
                              onChange={(e) => setResearchDomain(e.target.value)}
                              placeholder="e.g. NLP, RAG, Computer Vision"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Research Track *
                            </label>
                            <select
                              value={researchTrack}
                              onChange={(e) => setResearchTrack(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            >
                              <option value="PhD Scholar">PhD Scholar</option>
                              <option value="M.S. / M.Tech Research">M.S. / M.Tech Research</option>
                              <option value="AI Research Scholar">AI Research Scholar</option>
                              <option value="Independent Researcher">Independent Researcher</option>
                            </select>
                          </div>
                        </div>
                      </>
                    )}

                    {selectedRole === 'UNIVERSITY_STUDENT' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              University / College Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniName}
                              onChange={(e) => setUniName(e.target.value)}
                              placeholder="e.g. JNTU-GV"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              University Registration Number *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniRegNo}
                              onChange={(e) => setUniRegNo(e.target.value.toUpperCase())}
                              placeholder="e.g. 22VV1A0501"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm uppercase font-mono"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Department *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniDept}
                              onChange={(e) => setUniDept(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Degree / Course *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniDegree}
                              onChange={(e) => setUniDegree(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Academic Year *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniYear}
                              onChange={(e) => setUniYear(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Semester *
                            </label>
                            <input
                              type="text"
                              required
                              value={uniSemester}
                              onChange={(e) => setUniSemester(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {selectedRole === 'FACULTY' && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Faculty ID *
                            </label>
                            <input
                              type="text"
                              required
                              value={facultyIdInput}
                              onChange={(e) => setFacultyIdInput(e.target.value.toUpperCase())}
                              placeholder="FAC-104"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm uppercase font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Institution Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={facultyInstitution}
                              onChange={(e) => setFacultyInstitution(e.target.value)}
                              placeholder="Institution Name"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Department *
                            </label>
                            <input
                              type="text"
                              required
                              value={facultyDept}
                              onChange={(e) => setFacultyDept(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Designation *
                            </label>
                            <input
                              type="text"
                              required
                              value={facultyDesignation}
                              onChange={(e) => setFacultyDesignation(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              Specialization *
                            </label>
                            <input
                              type="text"
                              required
                              value={facultySpecialization}
                              onChange={(e) => setFacultySpecialization(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                            />
                          </div>
                        </div>
                        <p className="text-[11px] font-medium text-[#B45309] bg-[#FEF3C7] px-3 py-2 rounded-xl">
                          Note: New Faculty accounts remain PENDING until verified & approved by an active Faculty Admin.
                        </p>
                      </>
                    )}
                  </div>
                )}

                {authMode === 'recover' && (
                  <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-3">
                    <p className="text-xs text-[#4B5563]">
                      Non-email Account Recovery: enter your portal Username and the Recovery Code issued at registration.
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        placeholder="Username"
                        className="px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                      />
                      <input
                        type="text"
                        required
                        value={recoveryCodeInput}
                        onChange={(e) => setRecoveryCodeInput(e.target.value.toUpperCase())}
                        placeholder="REC-XXXXXXXX"
                        className="px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm font-mono uppercase"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={recoverNewPassword}
                        onChange={(e) => setRecoverNewPassword(e.target.value)}
                        placeholder="New password"
                        className="px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#F28B82] hover:bg-[#EC756C] text-white font-bold text-sm shadow-md disabled:opacity-60 transition"
                >
                  <LogIn className="w-4 h-4" />
                  {submitting
                    ? 'Please wait...'
                    : authMode === 'login'
                      ? `Sign In to ${current.title}`
                      : authMode === 'register'
                        ? `Register as ${current.tabLabel}`
                        : 'Reset Password'}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
