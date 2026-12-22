import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  Microscope,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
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
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<AcademicLevel>('ALL');

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const totalSchoolStudents = SCHOOLS.reduce((sum, s) => sum + s.studentCount, 0);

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
    <div className="min-h-screen bg-[#F8F7F4] text-[#0F1D2E] font-kibco-sans flex flex-col">
      {/* 1. Navy Utility Top Bar */}
      <div className="bg-[#071528] text-white/90 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
            <span className="truncate">
              {SCHOOLS.length} Partner KGBV Schools · {totalSchoolStudents} Pre-Provisioned Learners · 7 Independent Portals
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 shrink-0 font-medium">
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="hover:text-[#D4AF37] transition"
            >
              School Code Login
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('FACULTY')}
              className="hover:text-[#D4AF37] transition"
            >
              Faculty Learning
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('ADMIN')}
              className="text-[#E5C76B] hover:text-white transition"
            >
              Administrator
            </button>
          </div>
        </div>
      </div>

      {/* 2. Sticky Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E2DA] shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/images/a2ai-logo.png"
              alt="A to AI"
              className="h-10 sm:h-11 w-auto object-contain select-none"
            />
            <div className="hidden sm:block leading-tight border-l border-[#E5E2DA] pl-3">
              <div className="font-kibco-serif font-bold text-sm text-[#0B1F3A]">A to AI</div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#9A7418] font-bold">
                Education Ecosystem
              </div>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_PORTALS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectRole(item.role)}
                className="px-3 py-2 rounded-lg text-[13px] font-semibold text-[#0B1F3A] hover:bg-[#FBF5E6] hover:text-[#9A7418] transition"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#9A7418] transition"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#C99A2E] hover:bg-[#B38620] text-white text-sm font-bold shadow-sm transition"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet scrollable role bar */}
        <div className="xl:hidden border-t border-[#EFECE5] px-4 py-2 flex items-center gap-1.5 overflow-x-auto bg-white">
          {NAV_PORTALS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectRole(item.role)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#0B1F3A] bg-[#F8F7F4] border border-[#E5E2DA] whitespace-nowrap shrink-0 hover:border-[#C99A2E] hover:text-[#9A7418]"
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* 3. Full-Bleed Hero Carousel (Swappable Campus Photos) */}
      <section
        className="relative overflow-hidden bg-[#0B1F3A] text-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-center">
          {/* Background Slides */}
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIdx;
            const showImage = !brokenImages[slide.id];
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradientClass}`} />
                {showImage && (
                  <img
                    src={slide.imageSrc}
                    alt={slide.headline}
                    onError={() =>
                      setBrokenImages((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                )}
                {/* Dark Navy Scrim for Crisp Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#071528]/92 via-[#0B1F3A]/75 to-[#0B1F3A]/35" />
                {/* Subtle Gold Geometric Accent Lines */}
                <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none overflow-hidden opacity-25">
                  <div className="absolute -right-24 top-12 w-96 h-96 rounded-full border border-[#D4AF37]" />
                  <div className="absolute -right-10 bottom-10 w-72 h-72 rounded-full border border-[#D4AF37]/70" />
                </div>
              </div>
            );
          })}

          {/* Foreground Slide Copy */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 py-16 sm:py-20 pb-28 sm:pb-32">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C99A2E]/20 border border-[#D4AF37]/50 text-[#F3D98B] text-xs font-bold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                {activeSlide.tag}
              </div>

              <h1 className="font-kibco-serif text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.12] tracking-tight text-white">
                {activeSlide.headline}
              </h1>

              <p className="text-sm sm:text-lg text-white/85 leading-relaxed max-w-xl">
                {activeSlide.subtext}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectRole(activeSlide.primaryRole)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C99A2E] hover:bg-[#B38620] text-white text-sm font-bold shadow-lg transition"
                >
                  {activeSlide.primaryCta} <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRole(activeSlide.secondaryRole)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/35 text-white text-sm font-bold backdrop-blur-xs transition"
                >
                  {activeSlide.secondaryCta}
                </button>
              </div>
            </div>
          </div>

          {/* Left / Right Carousel Arrows */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#071528]/55 hover:bg-[#C99A2E] border border-white/25 text-white items-center justify-center transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#071528]/55 hover:bg-[#C99A2E] border border-white/25 text-white items-center justify-center transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Dots */}
          <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === slideIdx
                    ? 'w-9 bg-[#D4AF37]'
                    : 'w-2.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Floating Gold-Topped Institutional Stats Bar */}
      <section className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-8 -mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl border border-[#E5E2DA] border-t-4 border-t-[#C99A2E] shadow-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#EFECE5]">
          {[
            { value: String(SCHOOLS.length), label: 'Partner KGBV Schools', sub: 'BHP · NLM · VZM · GTD · DNK', icon: <Building2 className="w-5 h-5" /> },
            { value: `${totalSchoolStudents}`, label: 'School Students Ready', sub: 'Class 8th (801+) & 9th (901+)', icon: <Users className="w-5 h-5" /> },
            { value: '7', label: 'Dedicated Role Portals', sub: 'Separate DB per role', icon: <Layers className="w-5 h-5" /> },
            { value: '24/7', label: 'Ask A to AI Tutor', sub: 'Telugu, Hindi & English', icon: <Sparkles className="w-5 h-5" /> },
          ].map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FBF5E6] text-[#9A7418] flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-kibco-serif text-2xl sm:text-3xl font-black text-[#0B1F3A] leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-[#0F1D2E] mt-1.5">{stat.label}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Course Search & Filterable Programmes */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-16 sm:py-20 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7418]">
              Explore Curriculum
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Find Your AI Programme
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568]">
              Search structured learning tracks spanning School AI Fundamentals, Intermediate, Degree, B.Tech, Faculty Development, and Research.
            </p>
          </div>

          <div className="relative w-full lg:w-96 shrink-0">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Python, SQL, ML, FDP..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D8D3C8] bg-white text-sm text-[#0F1D2E] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]/40"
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
                      ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                      : 'bg-white border-[#D8D3C8] text-[#0B1F3A] hover:border-[#C99A2E] hover:text-[#9A7418]'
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
              className="bg-white rounded-2xl border border-[#E5E2DA] p-6 flex flex-col justify-between gap-4 shadow-2xs hover:shadow-md hover:border-[#C99A2E]/60 transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#FBF5E6] text-[#9A7418] text-[11px] font-bold uppercase tracking-wide">
                    {ACADEMIC_LEVEL_LABELS[course.academicLevel]}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#64748B]">
                    {course.classCode}
                  </span>
                </div>
                <h3 className="font-kibco-serif text-lg font-bold text-[#0B1F3A] leading-snug">
                  {course.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed line-clamp-3">
                  {course.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#EFECE5] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#64748B]">
                  {course.lessons.length} topic{course.lessons.length === 1 ? '' : 's'} · {course.subject}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectRole(levelToRole(course.academicLevel))}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-[#9A7418] transition"
                >
                  Open Portal <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 4-Step Learning & Admissions Journey */}
      <section className="bg-white border-y border-[#E5E2DA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7418]">
              How It Works
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Four Clear Steps to Start Learning
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSIONS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#E5C76B] font-kibco-serif font-black text-base flex items-center justify-center">
                  {step.num}
                </div>
                <h3 className="font-kibco-serif font-bold text-lg text-[#0B1F3A]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Partner KGBV Schools & Engineering Colleges (Navy Band) */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C76B]">
                Partner Campuses
              </span>
              <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-white">
                5 KGBV Schools &amp; Mapped Engineering Colleges
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectRole('SCHOOL_STUDENT')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C99A2E] hover:bg-[#B38620] text-white text-sm font-bold shrink-0 transition"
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
                className="text-left p-5 rounded-2xl bg-[#112A4C] border border-white/15 hover:border-[#D4AF37] transition space-y-3"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C99A2E]/20 border border-[#D4AF37]/45 text-[#F3D98B] text-[11px] font-mono font-bold">
                  {sc.schoolCode}
                </span>
                <div>
                  <div className="font-kibco-serif font-bold text-sm text-white leading-snug">
                    {sc.schoolName}
                  </div>
                  <div className="text-xs text-[#E5C76B] font-semibold mt-1">
                    {sc.mappedCollege}
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 text-[11px] text-white/75 font-medium">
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
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7418]">
              Virtual Learning Campus
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A] leading-tight">
              Built for Practical AI Mastery, Assessments &amp; Guidance
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
              Every portal pairs guided study material with safe coding sandboxes, real-time Indian-language AI tutoring, QR-gated examinations, and verifiable PDF certificates.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectRole('FACULTY')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B1F3A] hover:bg-[#16325C] text-white text-sm font-bold transition"
              >
                Explore Faculty Learning <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectRole('RESEARCHER')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#D8D3C8] hover:border-[#C99A2E] text-[#0B1F3A] text-sm font-bold transition"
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
                className="p-5 rounded-2xl bg-white border border-[#E5E2DA] shadow-2xs space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FBF5E6] text-[#9A7418] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-kibco-serif font-bold text-base text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Learning Progression Timeline */}
      <section className="bg-white border-t border-[#E5E2DA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7418]">
              Curriculum Pathway
            </span>
            <h2 className="font-kibco-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              From AI Foundations to Research
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {TIMELINE_ITEMS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] border-t-4 border-t-[#0B1F3A] space-y-1.5"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7418]">
                  {item.step}
                </span>
                <div className="font-kibco-serif font-bold text-sm text-[#0B1F3A]">
                  {item.title}
                </div>
                <p className="text-xs text-[#4A5568] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Editorial Navy Footer */}
      <footer className="bg-[#071528] text-white/80 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-white rounded-lg p-1.5">
                <img src="/images/a2ai-logo.png" alt="A to AI" className="h-8 w-auto object-contain" />
              </div>
              <span className="font-kibco-serif font-bold text-lg text-white">A to AI</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Complete AI educational ecosystem bringing together School Students, Intermediate, Degree, B.Tech/University, Faculty, Researchers, and Administrators.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#E5C76B]">Learning Portals</h4>
            <ul className="space-y-1.5 text-xs">
              {NAV_PORTALS.slice(0, 5).map((p) => (
                <li key={p.role}>
                  <button
                    type="button"
                    onClick={() => onSelectRole(p.role)}
                    className="hover:text-[#D4AF37] transition"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#E5C76B]">Research &amp; Admin</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('RESEARCHER')}
                  className="hover:text-[#D4AF37] transition inline-flex items-center gap-1.5"
                >
                  <Microscope className="w-3.5 h-3.5" /> Researchers Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('ADMIN')}
                  className="hover:text-[#D4AF37] transition inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Administrator Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('FACULTY')}
                  className="hover:text-[#D4AF37] transition inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Faculty Upskilling (FDP)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRole('UNIVERSITY_STUDENT')}
                  className="hover:text-[#D4AF37] transition inline-flex items-center gap-1.5"
                >
                  <GraduationCap className="w-3.5 h-3.5" /> B.Tech / University
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-kibco-serif font-bold text-sm text-[#E5C76B]">Partner KGBV Schools</h4>
            <ul className="space-y-1.5 text-xs text-white/75">
              {SCHOOLS.map((sc) => (
                <li key={sc.schoolCode}>
                  {sc.schoolName} — {sc.mappedCollege}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
            <span>© {new Date().getFullYear()} A to AI Educational Ecosystem</span>
            <span>Curiosity In. Intelligence Out.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
