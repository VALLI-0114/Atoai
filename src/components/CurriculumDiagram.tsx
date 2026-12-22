import React from 'react';
import { ArrowRight, ChevronsDown } from 'lucide-react';
import { SCHOOL_SYLLABUS_UNITS } from '../data/curriculumCatalog';

export function CurriculumDiagram({
  onOpenCourses,
}: {
  onSelectUnit?: (unitNumber: number) => void;
  onOpenCourses: () => void;
}) {

  return (
    <div className="soft-card p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-[#1D2D35]">
            A to AI · Learning Roadmap Diagram
          </h2>
          <p className="text-xs text-[#4B5563]">
            Live animated learning journey across all 5 units
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCourses}
          className="text-xs font-bold text-[#BE185D] hover:underline"
        >
          Open Courses →
        </button>
      </div>

      {/* Top Connected 5-Stage Spine Flow */}
      <div className="hidden lg:flex items-center justify-between gap-1 p-3 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9]">
        {SCHOOL_SYLLABUS_UNITS.map((unit, idx) => {
          const isActive = false;
          return (
            <React.Fragment key={unit.unitNumber}>
              <div
                className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-500 text-left select-none ${
                  isActive
                    ? 'bg-[#FFF0F5] border-[#BE185D] ring-2 ring-[#BE185D]/30 scale-[1.02]'
                    : 'bg-white border-[#F3CFD9] opacity-80'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? 'bg-[#BE185D] text-white' : 'bg-[#FCE7F3] text-[#BE185D]'
                  }`}
                >
                  {unit.unitNumber}
                </span>
                <span className="text-xs font-bold text-[#1D2D35] truncate">
                  {unit.title.replace(/^Unit \d+:\s*/, '')}
                </span>
              </div>
              {idx < SCHOOL_SYLLABUS_UNITS.length - 1 && (
                <div className="relative w-6 h-5 flex items-center shrink-0 overflow-visible">
                  <span className="absolute top-1/2 -translate-y-1/2 text-xs font-black leading-none text-[#BE185D] animate-arrow-flow pointer-events-none select-none drop-shadow-[0_0_6px_rgba(190,24,93,0.45)]">
                    »
                  </span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Branching Mind-Map Diagram: Unit Hub -> Topic Nodes */}
      <div className="relative space-y-3">
        {SCHOOL_SYLLABUS_UNITS.map((unit, uIdx) => {
          const shortTitle = unit.title.replace(/^Unit \d+:\s*/, '');
          const isLast = uIdx === SCHOOL_SYLLABUS_UNITS.length - 1;
          return (
            <div key={unit.unitNumber} className="relative">
              <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-0">
                {/* Left Unit Hub Node */}
                <div className="md:w-52 shrink-0 flex flex-col items-center md:items-stretch justify-center relative">
                  <button
                    type="button"
                    
                    style={{
                      backgroundColor: unit.bgHex,
                      borderColor: unit.borderHex,
                    }}
                    className="w-full p-3.5 rounded-2xl border-2 text-left flex items-center gap-2.5 hover:shadow-sm transition relative z-10"
                  >
                    <span
                      className="w-8 h-8 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 bg-white shadow-2xs"
                      style={{ color: unit.colorHex }}
                    >
                      U{unit.unitNumber}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#1D2D35] leading-tight">
                      {shortTitle}
                    </span>
                  </button>

                  {!isLast && (
                    <div className="hidden md:flex justify-center py-0.5 text-[#EC4899]">
                      <div className="relative w-4 h-6 flex items-center justify-center overflow-visible">
                        <ChevronsDown className="w-4 h-4 animate-down-flow drop-shadow-[0_0_6px_rgba(236,72,153,0.55)]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Horizontal Connector Branch */}
                <div className="hidden md:flex items-center px-1 shrink-0">
                  <div className="relative w-10 h-6 flex items-center overflow-visible">
                    <div
                      className="absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: unit.borderHex }}
                    />
                    <div
                      className="absolute right-0 top-1/2 w-2.5 h-2.5 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: unit.colorHex }}
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 text-xs font-black leading-none animate-arrow-flow pointer-events-none select-none"
                      style={{
                        color: unit.colorHex,
                        textShadow: `0 0 8px ${unit.colorHex}`,
                      }}
                    >
                      »
                    </span>
                  </div>
                </div>

                {/* Right Connected Topic Nodes Grid (Equal Sized) */}
                <div
                  className="flex-1 p-3 rounded-2xl border bg-[#FAFAFC] grid grid-cols-2 sm:grid-cols-3 gap-2 auto-rows-fr"
                  style={{ borderColor: unit.borderHex }}
                >
                  {unit.topics.map((topic) => (
                    <button
                      key={topic.title}
                      type="button"
                      
                      className="h-full min-h-[46px] px-3 py-2 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#F28B82] hover:bg-[#FFF5F5] flex items-center gap-2 text-left transition"
                    >
                      <span
                        className="text-xs font-black shrink-0"
                        style={{ color: unit.colorHex }}
                      >
                        →
                      </span>
                      <span className="text-xs font-semibold text-[#1D2D35] leading-snug">
                        {topic.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
