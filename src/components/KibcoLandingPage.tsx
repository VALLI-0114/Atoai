import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Code2,
  GraduationCap,
  Images,
  Layers,
  Microscope,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { SCHOOLS } from '../../shared/schoolRoster.mjs';
import { ALL_CURATED_SEEDS } from '../data/curriculumCatalog';
import type { AcademicLevel, UserRole } from '../types/models';
import { ACADEMIC_LEVEL_LABELS } from '../types/models';

export interface HeroSlide {
  id: string;
  tag: string;
  headline: string;
  subtext: string;
  imageSrc: string;
  primaryCta: string;
  primaryRole: UserRole;
  secondaryCta: string;
  secondaryRole: UserRole;
  gradientClass: string;
}

// Replace or add images inside public/images/carousel/ using these exact filenames:
//   public/images/carousel/slide-1.jpg
//   public/images/carousel/slide-2.jpg
//   public/images/carousel/slide-3.jpg
//   public/images/carousel/slide-4.jpg
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    tag: 'A to AI Education Ecosystem',
    headline: 'Curiosity In. Intelligence Out.',
    subtext:
      'Empowering School Students, Intermediate, Degree, B.Tech, Faculty, and Researchers across 5 partner KGBV campuses with structured AI education and multilingual tutoring.',
    imageSrc: '/images/carousel/slide-1.jpg',
    primaryCta: 'School Code Sign In',
    primaryRole: 'SCHOOL_STUDENT',
    secondaryCta: 'Explore Portals',
    secondaryRole: 'UNIVERSITY_STUDENT',
    gradientClass: 'from-[#071528] via-[#0B1F3A] to-[#16325C]',
  },
  {
    id: 'slide-2',
    tag: 'Hands-On Programming & AI Labs',
    headline: 'Learn Python, SQL & Machine Learning by Doing.',
    subtext:
      'Built-in browser sandboxes, live topic simulations, word-hunt puzzles, and 5-question mastery quizzes turn theory into real-world problem-solving skills.',
    imageSrc: '/images/carousel/slide-2.jpg',
    primaryCta: 'Start Intermediate',
    primaryRole: 'INTERMEDIATE_STUDENT',
    secondaryCta: 'B.Tech / University',
    secondaryRole: 'UNIVERSITY_STUDENT',
    gradientClass: 'from-[#0B1F3A] via-[#132C4E] to-[#1F4068]',
  },
  {
    id: 'slide-3',
    tag: 'Faculty Upskilling & Research Lab',
    headline: 'Dedicated Learning for Educators & AI Scholars.',
    subtext:
      'Separate Faculty Learning (FDP) and Research portals with Generative AI pedagogy tracks, RAG evaluation methods, and grounded PDF document assistance.',
    imageSrc: '/images/carousel/slide-3.jpg',
    primaryCta: 'Faculty Portal',
    primaryRole: 'FACULTY',
    secondaryCta: 'Researchers Portal',
    secondaryRole: 'RESEARCHER',
    gradientClass: 'from-[#071528] via-[#122645] to-[#1D3557]',
  },
  {
    id: 'slide-4',
    tag: 'QR ExamFlow & Verifiable Credentials',
    headline: 'Timed Assessments & Verified Certificates.',
    subtext:
      'Administrators launch QR-gated timed examinations across targeted portals while learners earn downloadable PDF certificates backed by verification tokens.',
    imageSrc: '/images/carousel/slide-4.jpg',
    primaryCta: 'Administrator Portal',
    primaryRole: 'ADMIN',
    secondaryCta: 'Degree Students',
    secondaryRole: 'DEGREE_STUDENT',
    gradientClass: 'from-[#0A192F] via-[#0F2744] to-[#1B3A5C]',
  },
];

const NAV_PORTALS: { label: string; role: UserRole }[] = [
  { label: 'School', role: 'SCHOOL_STUDENT' },
  { label: 'Intermediate', role: 'INTERMEDIATE_STUDENT' },
  { label: 'Degree', role: 'DEGREE_STUDENT' },
  { label: 'B.Tech / Uni', role: 'UNIVERSITY_STUDENT' },
  { label: 'Faculty', role: 'FACULTY' },
  { label: 'Research', role: 'RESEARCHER' },
  { label: 'Administrator', role: 'ADMIN' },
];

const ADMISSIONS_STEPS = [
  {
    num: '01',
    title: 'Select Your Portal',
    desc: 'Choose your dedicated workspace: School, Intermediate, Degree, B.Tech, Faculty, Researchers, or Administrator.',
  },
  {
    num: '02',
    title: 'Create Account or Sign In',
    desc: 'School students sign in with their assigned KGBV School Code credentials; higher education & faculty create accounts directly.',
  },
  {
    num: '03',
    title: 'Learn, Code & Ask A to AI',
    desc: 'Follow structured units, run Python & SQL sandboxes, and ask questions in Telugu, Hindi, or Indian English.',
  },
  {
    num: '04',
    title: 'QR ExamFlow & Certificate',
    desc: 'Complete timed QR-gated assessments, track mastery progress, and download verified course certificates.',
  },
];

const TIMELINE_ITEMS = [
  { step: 'Unit 1', title: 'AI Foundations', note: 'Concepts, project cycle, Generative AI & ethics' },
  { step: 'Unit 2', title: 'Office Skills', note: 'Word reports, Excel formulas/charts & PowerPoint' },
  { step: 'Unit 3', title: 'Python Basics', note: 'Variables, decisions, loops, lists & functions' },
  { step: 'Unit 4', title: 'Machine Learning', note: 'Data, training, testing & accuracy evaluation' },
  { step: 'Unit 5', title: 'SQL & Databases', note: 'Tables, INSERT, SELECT, UPDATE & GROUP BY' },
  { step: 'Higher Ed', title: 'FDP & Research', note: 'Intermediate, Degree, B.Tech, Faculty & AI Lab' },
];

function levelToRole(level: AcademicLevel): UserRole {
  switch (level) {
    case 'SCHOOL':
      return 'SCHOOL_STUDENT';
    case 'INTERMEDIATE':
      return 'INTERMEDIATE_STUDENT';
    case 'DEGREE':
      return 'DEGREE_STUDENT';
    case 'UNIVERSITY':
      return 'UNIVERSITY_STUDENT';
    case 'FACULTY':
      return 'FACULTY';
    case 'RESEARCH':
      return 'RESEARCHER';
    default:
      return 'SCHOOL_STUDENT';
  }
}

export function KibcoLandingPage({
  onSelectRole,
}: {
  onSelectRole: (role: UserRole) => void;
}) {
  const [pageView, setPageView] = useState<'home' | 'about' | 'album'>('home');
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<AcademicLevel>('ALL');

  const albumPhotos = Array.from({ length: 26 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      id: `album-${num}`,
      src: `/images/album/photo-${num}.jpeg`,
      title: `A to AI Gallery — Moment ${i + 1}`,
      caption: 'KGBV AI Fundamentals training session, lab activities, and campus highlights with JNTU-GV.',
    };
  });

  const carouselSlides = [
    {
      id: 'slide-1',
      label: 'KGBV Campus Launch & Academic Team',
      caption: 'Officials, mentors, and students gathered at Kasturba Gandhi Balika Vidyalaya for the A to AI programme.',
      imageSrc: '/images/carousel/slide-1.jpg',
      isPortrait: false,
      icon: <Building2 className="w-8 h-8" />,
    },
    {
      id: 'slide-2',
      label: 'Inspiring Girls in Artificial Intelligence',
      caption: 'KGBV girl students with District Collector and JNTU-GV leadership during the AI Fundamentals launch.',
      imageSrc: '/images/carousel/slide-2.jpg',
      isPortrait: false,
      icon: <Users className="w-8 h-8" />,
    },
    {
      id: 'slide-3',
      label: 'AI Fundamentals — KGBV (A2AI) Training',
      caption: 'JNTU-GV Vizianagaram & Samagra Shiksha training poster, press coverage, and hands-on computer lab session.',
      imageSrc: '/images/carousel/slide-3.jpg',
      isPortrait: true,
      icon: <Code2 className="w-8 h-8" />,
    },
  ];

  useEffect(() => {
    if (paused || pageView !== 'home') return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % carouselSlides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, pageView, carouselSlides.length]);

  const activeSlide = HERO_SLIDES[0];
  const totalSchoolStudents = SCHOOLS.reduce((sum, s) => sum + s.studentCount, 0);

  const openAboutPage = () => {
    setPageView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAlbumPage = () => {
    setPageView('album');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredCourses = ALL_CURATED_SEEDS.filter((c) => {
    const matchLevel = levelFilter === 'ALL' || c.academicLevel === levelFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.subject.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.classCode.toLowerCase().includes(q);
    return matchLevel && matchQuery;
  });

  return (
    <div className="min-h-screen bg-[#FFF7F9] text-[#2D1220] font-kibco-sans flex flex-col">
      {/* 1. Soft Blush Utility Top Bar */}
      <div className="bg-[#FCE7EF] text-[#6D1D3B] text-[11px] sm:text-xs border-b border-[#F5C6D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C2185B] shrink-0" />
            <span className="truncate font-medium">
              {SCHOOLS.length} Partner KGBV Schools · {totalSchoolStudents} Pre-Provisioned Girls Learners · 7 Independent Portals
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 shrink-0 font-semibold">
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="hover:text-[#BE185D] transition"
            >
              School Code Login
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('FACULTY')}
              className="hover:text-[#BE185D] transition"
            >
              Faculty Learning
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('ADMIN')}
              className="text-[#9D174D] hover:text-[#2D1220] transition"
            >
              Administrator
            </button>
          </div>
        </div>
      </div>

      {/* 2. Sticky Main Navbar (A to AI + JNTU-GV Logos) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#F5D0DE] shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <img
              src="/images/a2ai-logo.png"
              alt="A to AI"
              className="h-10 sm:h-11 w-auto object-contain select-none"
            />
            <span className="h-8 w-px bg-[#F2C4D4]" aria-hidden="true" />
            <img
              src="/images/jntugv-logo.png"
              alt="JNTU-GV Vizianagaram"
              className="h-10 sm:h-11 w-10 sm:w-11 object-contain select-none"
            />
            <div className="hidden sm:block leading-tight border-l border-[#F2C4D4] pl-3">
              <div className="font-kibco-serif font-bold text-sm text-[#4A142C]">A to AI</div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#BE185D] font-bold">
                JNTU-GV Initiative
              </div>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_PORTALS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectRole(item.role)}
                className="px-3 py-2 rounded-lg text-[13px] font-semibold text-[#4A142C] hover:bg-[#FFF0F4] hover:text-[#BE185D] transition"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={openAlbumPage}
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold transition ${
                pageView === 'album'
                  ? 'bg-[#FFF0F4] text-[#BE185D]'
                  : 'text-[#4A142C] hover:bg-[#FFF0F4] hover:text-[#BE185D]'
              }`}
            >
              Album
            </button>
            <button
              type="button"
              onClick={openAboutPage}
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold transition ${
                pageView === 'about'
                  ? 'bg-[#FFF0F4] text-[#BE185D]'
                  : 'text-[#4A142C] hover:bg-[#FFF0F4] hover:text-[#BE185D]'
              }`}
            >
              About
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="text-sm font-semibold text-[#4A142C] hover:text-[#BE185D] transition"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-sm transition"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet scrollable role bar */}
        <div className="xl:hidden border-t border-[#F7DCE6] px-4 py-2 flex items-center gap-1.5 overflow-x-auto bg-white">
          {NAV_PORTALS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectRole(item.role)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#4A142C] bg-[#FFF5F8] border border-[#F5C6D6] whitespace-nowrap shrink-0 hover:border-[#C2185B] hover:text-[#BE185D]"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={openAlbumPage}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#BE185D] bg-[#FFF0F5] border border-[#F2B5CA] whitespace-nowrap shrink-0"
          >
            Album
          </button>
          <button
            type="button"
            onClick={openAboutPage}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#BE185D] bg-[#FFF0F5] border border-[#F2B5CA] whitespace-nowrap shrink-0"
          >
            About
          </button>
        </div>
      </header>

      {pageView === 'album' ? (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-8 py-12 sm:py-16 space-y-10">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setPageView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#F2B5CA] text-xs font-bold text-[#4A142C] hover:bg-[#FFF0F5] hover:text-[#BE185D] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>

            <div className="rounded-3xl bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FDE2EE] border border-[#F5C6D6] p-8 sm:p-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#F2B5CA] text-[#BE185D] text-xs font-bold uppercase tracking-wider">
                <Images className="w-3.5 h-3.5" /> A to AI Album
              </div>
              <h1 className="font-kibco-serif text-3xl sm:text-5xl font-black text-[#4A142C] leading-tight">
                Moments From Our KGBV Journey
              </h1>
              <p className="text-sm sm:text-base text-[#5B384A] max-w-2xl leading-relaxed">
                Highlights from the A to AI Training Programme, campus launches, press coverage, and hands-on lab sessions with JNTU-GV Vizianagaram. Click any photo to enlarge.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {albumPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="text-left group bg-white rounded-3xl border border-[#F3CFD9] overflow-hidden shadow-sm hover:shadow-lg hover:border-[#C2185B]/60 transition flex flex-col"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-[#FFF5F8] to-[#FCE4EC] overflow-hidden border-b border-[#F5C6D6]">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <h2 className="font-kibco-serif text-sm font-bold text-[#4A142C] group-hover:text-[#BE185D] transition">
                    {item.title}
                  </h2>
                  <span className="text-[11px] font-bold text-[#BE185D] shrink-0">View</span>
                </div>
              </button>
            ))}
          </div>

          {lightboxIdx !== null && albumPhotos[lightboxIdx] && (
            <div
              role="dialog"
              aria-modal="true"
              onClick={() => setLightboxIdx(null)}
              className="fixed inset-0 z-50 bg-[#2D1220]/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-[#F3CFD9] shadow-2xl"
              >
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setLightboxIdx(null)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#C2185B] hover:text-white border border-[#F2B5CA] text-[#4A142C] flex items-center justify-center shadow-md transition"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="bg-[#FFF7F9] max-h-[75vh] flex items-center justify-center overflow-hidden">
                  <img
                    src={albumPhotos[lightboxIdx].src}
                    alt={albumPhotos[lightboxIdx].title}
                    className="max-h-[75vh] w-auto object-contain"
                  />
                </div>
                <div className="p-4 sm:p-5 border-t border-[#F5C6D6] flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-kibco-serif text-base sm:text-lg font-bold text-[#4A142C]">
                      {albumPhotos[lightboxIdx].title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5B384A] mt-0.5">
                      {lightboxIdx + 1} / {albumPhotos.length}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + albumPhotos.length) % albumPhotos.length)
                      }
                      className="px-3.5 py-2 rounded-full bg-[#FFF0F5] hover:bg-[#C2185B] hover:text-white border border-[#F2B5CA] text-[#4A142C] text-xs font-bold transition"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % albumPhotos.length)}
                      className="px-3.5 py-2 rounded-full bg-[#C2185B] hover:bg-[#9D174D] text-white text-xs font-bold transition"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      ) : pageView === 'about' ? (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-8 py-12 sm:py-16 space-y-12">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setPageView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#F2B5CA] text-xs font-bold text-[#4A142C] hover:bg-[#FFF0F5] hover:text-[#BE185D] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>

            <div className="rounded-3xl bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FDE2EE] border border-[#F5C6D6] p-8 sm:p-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#F2B5CA] text-[#BE185D] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> About A to AI
              </div>
              <h1 className="font-kibco-serif text-3xl sm:text-5xl font-black text-[#4A142C] leading-tight">
                Empowering Girls Through Practical AI Education
              </h1>
              <p className="text-sm sm:text-base text-[#5B384A] max-w-3xl leading-relaxed">
                <strong>A to AI</strong> is an initiative associated with{' '}
                <strong>JNTU-GV Vizianagaram</strong> connecting 5 partner KGBV schools and mapped engineering colleges with structured AI literacy, hands-on Python &amp; SQL coding labs, multilingual Indian-language tutoring (Telugu, Hindi &amp; Indian English), QR-gated ExamFlow assessments, and verifiable digital certificates.
              </p>
            </div>
          </div>

          {/* 2-Column Developer & Guidance Photo Grid */}
          <section className="space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
                Development &amp; Guidance
              </span>
              <h2 className="font-kibco-serif text-2xl sm:text-3xl font-bold text-[#4A142C]">
                Developed By
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {[
                {
                  id: 'dev-pravallika',
                  name: 'Kundum Pravallika',
                  role: 'Developer',
                  subtitle: 'Full-Stack Design & Development · A to AI',
                  imageSrc: '/images/team/pravallika.jpg',
                },
                {
                  id: 'mentor-jayasuma',
                  name: 'Snr.Prof Dr.G.Jaya Suma',
                  role: 'Under the Guidance of',
                  subtitle: 'Senior Professor & Faculty Mentor · JNTU-GV Vizianagaram',
                  imageSrc: '/images/team/jayasuma.jpg',
                },
              ].map((person) => {
                const showPhoto = !brokenImages[person.id];
                return (
                  <div
                    key={person.id}
                    className="bg-white rounded-3xl border border-[#F3CFD9] overflow-hidden shadow-md hover:shadow-lg transition"
                  >
                    <div className="aspect-[4/3] bg-gradient-to-br from-[#FFF0F5] to-[#FCE4EC] flex items-center justify-center overflow-hidden border-b border-[#F5C6D6]">
                      {showPhoto ? (
                        <img
                          src={person.imageSrc}
                          alt={person.name}
                          onError={() =>
                            setBrokenImages((prev) =>
                              prev[person.id] ? prev : { ...prev, [person.id]: true }
                            )
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#BE185D]">
                          <div className="w-20 h-20 rounded-full bg-white border-2 border-[#F2B5CA] flex items-center justify-center shadow-xs">
                            <User className="w-10 h-10" />
                          </div>
                          <span className="text-[11px] font-semibold text-[#7A5466]">
                            Photo slot ready
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5 text-center space-y-1.5">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] text-[#BE185D] text-[11px] font-bold">
                        {person.role}
                      </span>
                      <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
                        {person.name}
                      </h3>
                      <p className="text-xs text-[#5B384A]">{person.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Partner Schools Summary inside About */}
          <section className="space-y-4">
            <h2 className="font-kibco-serif text-xl sm:text-2xl font-bold text-[#4A142C]">
              Partner KGBV Schools &amp; Mapped Engineering Colleges
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {SCHOOLS.map((sc) => (
                <div
                  key={sc.schoolCode}
                  className="p-4 rounded-2xl bg-white border border-[#F3CFD9] space-y-1.5"
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-[#FFF0F5] text-[#BE185D] font-mono text-[10px] font-bold">
                    {sc.schoolCode}
                  </span>
                  <div className="font-kibco-serif font-bold text-sm text-[#4A142C]">
                    {sc.schoolName}
                  </div>
                  <div className="text-xs font-semibold text-[#BE185D]">{sc.mappedCollege}</div>
                  <div className="text-[11px] text-[#7A5466]">{sc.studentCount} students</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <>

      {/* 3. Light Pink Hero Section with Single Sliding Carousel Frame */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FDE2EE] text-[#2D1220] border-b border-[#F5C6D6]">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-14 sm:py-20 pb-24 sm:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Hero Headline & CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#F2B5CA] text-[#AD1457] text-xs font-bold tracking-wide uppercase shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              {activeSlide.tag}
            </div>

            <h1 className="font-kibco-serif text-3xl sm:text-5xl lg:text-[46px] font-black leading-[1.12] tracking-tight text-[#4A142C]">
              {activeSlide.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#5B384A] leading-relaxed max-w-xl">
              {activeSlide.subtext}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectRole(activeSlide.primaryRole)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-md transition"
              >
                {activeSlide.primaryCta} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={openAboutPage}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-[#FFF0F4] border border-[#E6A4BC] text-[#4A142C] text-sm font-bold shadow-2xs transition"
              >
                About A to AI
              </button>
            </div>
          </div>

          {/* Right: Single Sliding Image Carousel Grid */}
          <div
            className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-white border-2 border-[#F5B8CC] shadow-xl aspect-[16/10]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="flex h-full transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${slideIdx * 100}%)` }}
            >
              {carouselSlides.map((tile) => {
                const showImage = !brokenImages[tile.id];
                return (
                  <div
                    key={tile.id}
                    className={`w-full h-full shrink-0 relative ${
                      tile.isPortrait ? 'bg-white' : 'bg-gradient-to-br from-[#FFF5F8] to-[#FCE4EC]'
                    }`}
                  >
                    {showImage ? (
                      <img
                        src={tile.imageSrc}
                        alt={tile.label}
                        onError={() =>
                          setBrokenImages((prev) =>
                            prev[tile.id] ? prev : { ...prev, [tile.id]: true }
                          )
                        }
                        className={`w-full h-full ${
                          tile.isPortrait ? 'object-contain bg-white' : 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-[#F2B5CA] text-[#BE185D] flex items-center justify-center shadow-sm">
                          {tile.icon}
                        </div>
                        <div className="font-kibco-serif text-xl sm:text-2xl font-bold text-[#4A142C]">
                          {tile.label}
                        </div>
                        <p className="text-xs sm:text-sm text-[#5B384A] max-w-md leading-relaxed">
                          {tile.caption}
                        </p>
                      </div>
                    )}

                    {/* Bottom overlay with Album & About links inside the carousel */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A142C]/85 via-[#4A142C]/45 to-transparent px-5 py-4 flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-bold text-white truncate">
                          {tile.label}
                        </div>
                        {showImage && (
                          <p className="text-[11px] sm:text-xs text-white/85 line-clamp-1">
                            {tile.caption}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={openAlbumPage}
                          className="px-3.5 py-1.5 rounded-full bg-[#C2185B] hover:bg-[#9D174D] text-white text-xs font-bold shadow-xs transition"
                        >
                          Album →
                        </button>
                        <button
                          type="button"
                          onClick={openAboutPage}
                          className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FFF0F5] text-[#BE185D] text-xs font-bold shadow-xs transition"
                        >
                          About →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Floating Rose-Topped Institutional Stats Bar */}
      <section className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-8 -mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl border border-[#F3CFD9] border-t-4 border-t-[#C2185B] shadow-lg overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#F7DCE6]">
          {[
            { value: String(SCHOOLS.length), label: 'Partner KGBV Schools', sub: 'BHP · NLM · VZM · GTD · DNK', icon: <Building2 className="w-5 h-5" /> },
            { value: `${totalSchoolStudents}`, label: 'School Students Ready', sub: 'Class 8th (801+) & 9th (901+)', icon: <Users className="w-5 h-5" /> },
            { value: '7', label: 'Dedicated Role Portals', sub: 'Separate DB per role', icon: <Layers className="w-5 h-5" /> },
            { value: '24/7', label: 'Ask A to AI Tutor', sub: 'Telugu, Hindi & English', icon: <Sparkles className="w-5 h-5" /> },
          ].map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFF0F5] text-[#BE185D] flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-kibco-serif text-2xl sm:text-3xl font-black text-[#4A142C] leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-[#2D1220] mt-1.5">{stat.label}</div>
                <div className="text-[11px] text-[#7A5466] mt-0.5">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Course Search & Filterable Programmes */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-16 sm:py-20 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
              Explore Curriculum
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#4A142C]">
              Find Your AI Programme
            </h2>
            <p className="text-sm sm:text-base text-[#5B384A]">
              Search structured learning tracks spanning School AI Fundamentals, Intermediate, Degree, B.Tech, Faculty Development, and Research.
            </p>
          </div>

          <div className="relative w-full lg:w-96 shrink-0">
            <Search className="w-4 h-4 text-[#9D5673] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Python, SQL, ML, FDP..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F0C4D4] bg-white text-sm text-[#2D1220] focus:outline-none focus:ring-2 focus:ring-[#C2185B]/30"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'SCHOOL', 'INTERMEDIATE', 'DEGREE', 'UNIVERSITY', 'FACULTY', 'RESEARCH'] as const).map(
            (lvl) => {
              const active = levelFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition border ${
                    active
                      ? 'bg-[#C2185B] border-[#C2185B] text-white'
                      : 'bg-white border-[#F0C4D4] text-[#4A142C] hover:border-[#C2185B] hover:text-[#BE185D]'
                  }`}
                >
                  {lvl === 'ALL' ? 'All Tracks' : ACADEMIC_LEVEL_LABELS[lvl]}
                </button>
              );
            }
          )}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.slice(0, 9).map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-[#F3CFD9] p-6 flex flex-col justify-between gap-4 shadow-2xs hover:shadow-md hover:border-[#C2185B]/60 transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#FFF0F5] text-[#BE185D] text-[11px] font-bold uppercase tracking-wide">
                    {ACADEMIC_LEVEL_LABELS[course.academicLevel]}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#7A5466]">
                    {course.classCode}
                  </span>
                </div>
                <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C] leading-snug">
                  {course.title}
                </h3>
                <p className="text-sm text-[#5B384A] leading-relaxed line-clamp-3">
                  {course.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#F7DCE6] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#7A5466]">
                  {course.lessons.length} topic{course.lessons.length === 1 ? '' : 's'} · {course.subject}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectRole(levelToRole(course.academicLevel))}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#4A142C] hover:text-[#BE185D] transition"
                >
                  Open Portal <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 4-Step Learning & Admissions Journey */}
      <section className="bg-white border-y border-[#F3CFD9] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
              How It Works
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#4A142C]">
              Four Clear Steps to Start Learning
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSIONS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#C2185B] text-white font-kibco-serif font-black text-base flex items-center justify-center">
                  {step.num}
                </div>
                <h3 className="font-kibco-serif font-bold text-lg text-[#4A142C]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5B384A] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Partner KGBV Schools & Engineering Colleges (Light Pink Blush Band) */}
      <section className="bg-gradient-to-br from-[#FCE7EF] via-[#FFF0F5] to-[#FBDCE8] border-b border-[#F3CFD9] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
                Partner Campuses
              </span>
              <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#4A142C]">
                5 KGBV Schools &amp; Mapped Engineering Colleges
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shrink-0 shadow-sm transition"
            >
              School Student Sign In <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SCHOOLS.map((sc) => (
              <button
                key={sc.schoolCode}
                type="button"
                onClick={() => onSelectRole('SCHOOL_STUDENT')}
                className="text-left p-5 rounded-2xl bg-white border border-[#F2B5CA] hover:border-[#C2185B] shadow-2xs hover:shadow-md transition space-y-3"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] text-[#BE185D] text-[11px] font-mono font-bold">
                  {sc.schoolCode}
                </span>
                <div>
                  <div className="font-kibco-serif font-bold text-sm text-[#4A142C] leading-snug">
                    {sc.schoolName}
                  </div>
                  <div className="text-xs text-[#BE185D] font-semibold mt-1">
                    {sc.mappedCollege}
                  </div>
                </div>
                <div className="pt-2 border-t border-[#F7DCE6] text-[11px] text-[#5B384A] font-medium">
                  {sc.studentCount} Pre-Provisioned Students
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Virtual Campus Highlights */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-16 sm:py-20 space-y-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
              Virtual Learning Campus
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#4A142C] leading-tight">
              Built for Practical AI Mastery, Assessments &amp; Guidance
            </h2>
            <p className="text-sm sm:text-base text-[#5B384A] leading-relaxed">
              Every portal pairs guided study material with safe coding sandboxes, real-time Indian-language AI tutoring, QR-gated examinations, and verifiable PDF certificates.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectRole('FACULTY')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-sm transition"
              >
                Explore Faculty Learning <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectRole('RESEARCHER')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#F0C4D4] hover:border-[#C2185B] text-[#4A142C] text-sm font-bold transition"
              >
                Researchers Portal
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: <Sparkles className="w-5 h-5" />, title: 'Ask A to AI Tutor', desc: 'Multilingual Gemini guidance grounded in uploaded notes and syllabus PDFs.' },
              { icon: <Code2 className="w-5 h-5" />, title: 'Python & SQL Labs', desc: 'Isolated practice environments to test loops, logic, tables, and queries safely.' },
              { icon: <QrCode className="w-5 h-5" />, title: 'QR ExamFlow', desc: 'Timed camera/token examinations created by Administrators for each portal.' },
              { icon: <Award className="w-5 h-5" />, title: 'Verified Certificates', desc: 'Auto-issued PDF credentials featuring QR codes and token verification.' },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-[#F3CFD9] shadow-2xs space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFF0F5] text-[#BE185D] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-kibco-serif font-bold text-base text-[#4A142C]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5B384A] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Learning Progression Timeline */}
      <section className="bg-white border-t border-[#F3CFD9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D]">
              Curriculum Pathway
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-3xl font-bold text-[#4A142C]">
              From AI Foundations to Research
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {TIMELINE_ITEMS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#FFF7F9] border border-[#F3CFD9] border-t-4 border-t-[#C2185B] space-y-1.5"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#BE185D]">
                  {item.step}
                </span>
                <div className="font-kibco-serif font-bold text-sm text-[#4A142C]">
                  {item.title}
                </div>
                <p className="text-xs text-[#5B384A] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        </>
      )}

      {/* 10. Soft Blush Footer (A to AI + JNTU-GV Logos) */}
      <footer className="bg-[#FCE7EF] text-[#4A142C] border-t border-[#F2C4D4] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-white rounded-xl p-1.5 border border-[#F2C4D4] flex items-center gap-2">
                <img src="/images/a2ai-logo.png" alt="A to AI" className="h-8 w-auto object-contain" />
                <span className="h-6 w-px bg-[#F2C4D4]" aria-hidden="true" />
                <img src="/images/jntugv-logo.png" alt="JNTU-GV Vizianagaram" className="h-8 w-8 object-contain" />
              </div>
            </div>
            <p className="text-xs text-[#5B384A] leading-relaxed">
              Complete AI educational ecosystem for girls across School Students, Intermediate, Degree, B.Tech/University, Faculty, Researchers, and Administrators.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#AD1457]">Learning Portals</h4>
            <ul className="space-y-1.5 text-xs text-[#4A142C]">
              {NAV_PORTALS.slice(0, 5).map((p) => (
                <li key={p.role}>
                  <button
                    type="button"
                    onClick={() => onSelectRole(p.role)}
                    className="hover:text-[#BE185D] transition"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#AD1457]">Research &amp; Admin</h4>
            <ul className="space-y-1.5 text-xs text-[#4A142C]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('RESEARCHER')}
                  className="hover:text-[#BE185D] transition inline-flex items-center gap-1.5"
                >
                  <Microscope className="w-3.5 h-3.5" /> Researchers Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('ADMIN')}
                  className="hover:text-[#BE185D] transition inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Administrator Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('FACULTY')}
                  className="hover:text-[#BE185D] transition inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Faculty Upskilling (FDP)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openAlbumPage}
                  className="hover:text-[#BE185D] transition inline-flex items-center gap-1.5"
                >
                  <Images className="w-3.5 h-3.5" /> A to AI Album
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('UNIVERSITY_STUDENT')}
                  className="hover:text-[#BE185D] transition inline-flex items-center gap-1.5"
                >
                  <GraduationCap className="w-3.5 h-3.5" /> B.Tech / University
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#AD1457]">Partner KGBV Schools</h4>
            <ul className="space-y-1.5 text-xs text-[#5B384A]">
              {SCHOOLS.map((sc) => (
                <li key={sc.schoolCode}>
                  {sc.schoolName} — {sc.mappedCollege}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#F2C4D4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6D1D3B]">
            <span>© {new Date().getFullYear()} A to AI · JNTU-GV Vizianagaram</span>
            <span className="font-semibold text-center sm:text-right">
              Developed by Kundum Pravallika Under the Guidance of Snr.Prof Dr.G.Jaya Suma
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
