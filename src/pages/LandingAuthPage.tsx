import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  GraduationCap,
  KeyRound,
  Layers,
  LogIn,
  Microscope,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ErrorBanner } from '../components/Common';
import { KibcoLandingPage } from '../components/KibcoLandingPage';
import {
  FACULTY_ADMIN_ID,
  FACULTY_ADMIN_PASSWORD,
  loginWithBackend,
  recoverAccountWithBackend,
  registerWithBackend,
} from '../services/firestoreService';
import { SCHOOLS } from '../../shared/schoolRoster.mjs';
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
    badge: 'School Code Login',
    title: 'School Students Portal',
    demoUser: 'assigned-id',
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
    badge: 'Faculty Upskilling DB',
    title: 'Faculty Learning Portal',
    demoUser: 'faculty',
    icon: <BookOpen className="w-4 h-4" />,
  },
  {
    role: 'RESEARCHER',
    tabLabel: 'Researchers',
    badge: 'Research Lab DB',
    title: 'Researchers Portal',
    demoUser: 'meera',
    icon: <Microscope className="w-4 h-4" />,
  },
  {
    role: 'ADMIN',
    tabLabel: 'Administrator',
    badge: 'Admin Operations DB',
    title: 'Administrator Portal',
    demoUser: 'admin',
    icon: <ShieldCheck className="w-4 h-4" />,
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

  // Pre-provisioned School Student Login selector (5 schools with unique school codes)
  const [selectedSchoolCode, setSelectedSchoolCode] = useState<string>(SCHOOLS[0]?.schoolCode || 'KGBV-BHP');
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState(false);
  const schoolDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (schoolDropdownRef.current && !schoolDropdownRef.current.contains(event.target as Node)) {
        setSchoolDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Shared language & roll states for student registration portals
  const [regFullName, setRegFullName] = useState('');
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
      setAuthMode(role === 'SCHOOL_STUDENT' || role === 'ADMIN' ? 'login' : 'register');
    }
    setLocalError(null);
    setStatusNotice(null);
    onClearError();
    setView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'landing') {
    return <KibcoLandingPage onSelectRole={openLoginForRole} />;
  }

  // --- SIX INDEPENDENT PORTALS: LOGIN / REGISTER / RECOVER (SEPARATE DB PER ROLE) ---
  const current = ROLE_OPTIONS.find((r) => r.role === selectedRole) || ROLE_OPTIONS[0];
  const combinedError = localError || authError;
  const activeSchool = SCHOOLS.find((s) => s.schoolCode === selectedSchoolCode) || SCHOOLS[0];

  const fillDemoForRole = () => {
    setLocalError(null);
    if (selectedRole === 'INTERMEDIATE_STUDENT') {
      setLoginUsername('kiran');
      setLoginPassword('inter123');
    } else if (selectedRole === 'DEGREE_STUDENT') {
      setLoginUsername('sneha');
      setLoginPassword('degree123');
    } else if (selectedRole === 'UNIVERSITY_STUDENT') {
      setLoginUsername('diya');
      setLoginPassword('uni123');
    } else if (selectedRole === 'FACULTY') {
      setLoginUsername('faculty');
      setLoginPassword('faculty123');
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
        if (selectedRole === 'ADMIN') {
          throw new Error('Account creation is disabled for the Administrator portal. Only the single authorized Administrator account can sign in.');
        }
        if (regPassword !== regConfirmPassword) {
          throw new Error('Password and Confirm Password do not match.');
        }
        const payload =
          selectedRole === 'INTERMEDIATE_STUDENT'
            ? {
                role: 'INTERMEDIATE_STUDENT',
                fullName: regFullName,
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
                        password: regPassword,
                        institutionName: researchInstitution,
                        researcherId: researcherIdInput,
                        researchDomain,
                        researchTrack,
                      }
                    : selectedRole === 'ADMIN'
                      ? {
                          role: 'ADMIN',
                          fullName: regFullName,
                          password: regPassword,
                          adminId: facultyIdInput,
                          institutionName: facultyInstitution,
                          department: facultyDept,
                          designation: facultyDesignation,
                          specialization: facultySpecialization,
                        }
                      : {
                          role: 'FACULTY',
                          fullName: regFullName,
                          password: regPassword,
                          facultyId: facultyIdInput,
                          institutionName: facultyInstitution,
                          department: facultyDept,
                          designation: facultyDesignation,
                          specialization: facultySpecialization,
                        };

        const res = await registerWithBackend(payload);
        const assignedLoginId = res.user.username || res.user.rollNumber || '';
        if (res.pendingApproval) {
          setAuthMode('login');
          setLoginUsername(assignedLoginId);
          setStatusNotice(
            `Administrator account registered & PENDING approval. Sign-In ID: ${assignedLoginId} · Recovery Code: ${res.recoveryCode} — ask an active Administrator (admin) to approve.`
          );
        } else {
          setStatusNotice(
            `Account created! Sign-In ID: ${assignedLoginId} · Save your Recovery Code: ${res.recoveryCode}`
          );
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
    <div className="min-h-screen bg-[#FFF7F9] p-3 sm:p-5 text-[#2D1220] flex flex-col">
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col rounded-[32px] bg-[#FFF7F9] border border-[#F5C6D6] shadow-xl overflow-hidden">
        <header className="px-4 sm:px-6 py-3 bg-white/95 backdrop-blur-md border-b border-[#F5D0DE] flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/a2ai-logo.png"
              alt="A2AI"
              className="h-9 w-auto object-contain"
            />
            <span className="h-7 w-px bg-[#F3C6D4]" aria-hidden="true" />
            <img
              src="/images/jntugv-logo.png"
              alt="JNTU-GV Vizianagaram"
              className="h-9 w-9 object-contain"
            />
          </div>

          {/* Independent Role Portal Tabs in Top Navbar */}
          <nav
            aria-label="Role Portals"
            className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
          >
            {ROLE_OPTIONS.map((opt) => {
              const active = selectedRole === opt.role;
              return (
                <button
                  key={opt.role}
                  type="button"
                  onClick={() => {
                    setSelectedRole(opt.role);
                    setAuthMode(opt.role === 'SCHOOL_STUDENT' || opt.role === 'ADMIN' ? 'login' : 'register');
                    setLocalError(null);
                    setStatusNotice(null);
                    onClearError();
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition shrink-0 ${
                    active
                      ? 'bg-[#C2185B] text-white shadow-xs'
                      : 'bg-[#FFF5F8] text-[#4A142C] border border-[#F5C6D6] hover:bg-[#FCE7EF] hover:text-[#BE185D]'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.tabLabel}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setLocalError(null);
              onClearError();
              setView('landing');
            }}
            className="order-2 lg:order-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#F2B5CA] bg-white text-xs font-semibold text-[#4A142C] hover:bg-[#FFF0F5] hover:border-[#C2185B] hover:text-[#BE185D] shrink-0 whitespace-nowrap transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
          <div className="w-full max-w-xl space-y-4">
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

            <div className="rounded-3xl bg-white border border-[#F3CFD9] shadow-xl p-6 sm:p-8 space-y-5">
              <div className="text-center space-y-2">
                <img
                  src="/images/a2ai-logo.png"
                  alt="A2AI Logo"
                  className="h-14 w-auto mx-auto object-contain"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] text-[#BE185D] text-[11px] font-bold">
                    <UserCheck className="w-3.5 h-3.5 text-[#C2185B]" /> {current.badge} · Username Auth
                  </span>
                </div>
                <h1 className="text-2xl font-extrabold text-[#4A142C]">{current.title}</h1>
              </div>

              {/* Mode Switcher: Admin is Sign In only; School Students Sign In + Recover; others Create Account first */}
              <div className="flex gap-1.5 p-1 rounded-2xl bg-[#FFF0F5] border border-[#F3CFD9]">
                {(
                  (selectedRole === 'ADMIN'
                    ? [{ id: 'login', label: 'Sign In Only' }]
                    : selectedRole === 'SCHOOL_STUDENT'
                      ? [
                          { id: 'login', label: 'Sign In' },
                          { id: 'recover', label: 'Recover Password' },
                        ]
                      : [
                          { id: 'register', label: 'Create Account' },
                          { id: 'login', label: 'Sign In' },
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
                        ? 'bg-white text-[#4A142C] shadow-xs border border-[#F5C6D6]'
                        : 'text-[#7A5466] hover:text-[#4A142C]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === 'login' && (
                  <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#4A142C] flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-[#C2185B]" /> {current.tabLabel} Login
                      </span>
                      {selectedRole !== 'SCHOOL_STUDENT' && selectedRole !== 'ADMIN' && (
                        <button
                          type="button"
                          onClick={fillDemoForRole}
                          className="text-[11px] font-semibold text-[#BE185D] hover:underline"
                        >
                          Fill Demo ({current.demoUser})
                        </button>
                      )}
                    </div>

                    {selectedRole === 'ADMIN' && (
                      <p className="px-3 py-2 rounded-xl bg-white border border-[#F2B5CA] text-[11px] font-medium text-[#7A5466]">
                        Single authorized Administrator account only. Account creation is disabled.
                      </p>
                    )}

                    {selectedRole === 'SCHOOL_STUDENT' && (
                      <div className="p-3.5 rounded-2xl bg-white border border-[#F2B5CA] space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold text-[#4A142C] flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-[#C2185B]" /> Select Your School *
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] text-[#BE185D] text-[11px] font-extrabold font-mono">
                            Code: {activeSchool.schoolCode}
                          </span>
                        </div>

                        <div ref={schoolDropdownRef} className="relative">
                          <button
                            type="button"
                            onClick={() => setSchoolDropdownOpen((open) => !open)}
                            aria-haspopup="listbox"
                            aria-expanded={schoolDropdownOpen}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#F2B5CA] bg-[#FFF7F9] hover:border-[#C2185B] focus:outline-none focus:ring-2 focus:ring-[#C2185B]/25 text-[#4A142C] text-sm font-semibold flex items-center justify-between gap-2 transition"
                          >
                            <span className="truncate text-left">
                              {activeSchool.schoolName} — {activeSchool.mappedCollege} ({activeSchool.schoolCode})
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#BE185D] shrink-0 transition-transform ${
                                schoolDropdownOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {schoolDropdownOpen && (
                            <ul
                              role="listbox"
                              className="absolute left-0 right-0 mt-1.5 z-30 bg-white border border-[#F2B5CA] rounded-xl shadow-xl overflow-hidden py-1"
                            >
                              {SCHOOLS.map((sc) => {
                                const isSelected = sc.schoolCode === selectedSchoolCode;
                                return (
                                  <li key={sc.schoolCode} role="option" aria-selected={isSelected}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedSchoolCode(sc.schoolCode);
                                        setSchoolDropdownOpen(false);
                                        setLocalError(null);
                                      }}
                                      className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition ${
                                        isSelected
                                          ? 'bg-[#C2185B] text-white font-bold'
                                          : 'text-[#4A142C] font-medium hover:bg-[#FCE7EF] hover:text-[#9D174D]'
                                      }`}
                                    >
                                      <span className="truncate">
                                        {sc.schoolName} — {sc.mappedCollege} ({sc.schoolCode})
                                      </span>
                                      {isSelected && <Check className="w-4 h-4 shrink-0" />}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>

                        <p className="text-[11px] text-[#6B7280]">
                          School accounts are managed by Faculty. Sign in using the Username and Password given by your school teacher.
                        </p>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                          {selectedRole === 'SCHOOL_STUDENT'
                            ? 'School Student Username *'
                            : selectedRole === 'FACULTY'
                              ? 'Faculty ID / Username *'
                              : selectedRole === 'ADMIN'
                                ? 'Administrator ID / Username *'
                                : 'Registration No / Roll No / Username *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={loginUsername}
                          onChange={(e) => setLoginUsername(e.target.value)}
                          placeholder={selectedRole === 'SCHOOL_STUDENT' ? 'Enter your assigned username' : current.demoUser}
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

                {authMode === 'register' && selectedRole !== 'SCHOOL_STUDENT' && selectedRole !== 'ADMIN' && (
                  <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3.5">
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

                    {(selectedRole === 'FACULTY' || selectedRole === 'ADMIN') && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                              {selectedRole === 'ADMIN' ? 'Administrator ID *' : 'Faculty ID *'}
                            </label>
                            <input
                              type="text"
                              required
                              value={facultyIdInput}
                              onChange={(e) => setFacultyIdInput(e.target.value.toUpperCase())}
                              placeholder={selectedRole === 'ADMIN' ? 'ADM-104' : 'FAC-104'}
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
                        {selectedRole === 'ADMIN' && (
                          <p className="text-[11px] font-medium text-[#B45309] bg-[#FEF3C7] px-3 py-2 rounded-xl">
                            Note: New Administrator accounts remain PENDING until verified &amp; approved by an active Administrator.
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )}

                {authMode === 'recover' && (
                  <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
                    <p className="text-xs text-[#4B5563]">
                      Non-email Account Recovery: enter your portal Username and the Recovery Code issued at registration.
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        placeholder="Reg No / ID / Username"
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
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#C2185B] hover:bg-[#9D174D] text-white font-bold text-sm shadow-md disabled:opacity-60 transition"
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
