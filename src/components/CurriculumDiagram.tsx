import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SCHOOL_SYLLABUS_UNITS } from '../data/curriculumCatalog';

export function CurriculumDiagram({
  onSelectUnit,
  onOpenCourses,
}: {
  onSelectUnit: (unitNumber: number) => void;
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
            Click any unit or topic node below to start studying
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCourses}
          className="text-xs font-bold text-[#E15B64] hover:underline"
        >
          Open Courses →
        </button>
      </div>

      {/* Top Connected 5-Stage Spine Flow */}
      <div className="hidden lg:flex items-center justify-between gap-1 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB]">
        {SCHOOL_SYLLABUS_UNITS.map((unit, idx) => (
          <React.Fragment key={unit.unitNumber}>
            <button
              type="button"
              onClick={() => onSelectUnit(unit.unitNumber)}
              className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-white border hover:shadow-xs transition text-left"
              style={{ borderColor: unit.borderHex }}
            >
              <span
                className="w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0"
                style={{ backgroundColor: unit.bgHex, color: unit.colorHex }}
              >
                {unit.unitNumber}
              </span>
              <span className="text-xs font-bold text-[#1D2D35] truncate">
                {unit.title.replace(/^Unit \d+:\s*/, '')}
              </span>
            </button>
            {idx < SCHOOL_SYLLABUS_UNITS.length - 1 && (
              <ArrowRight className="w-4 h-4 text-[#F28B82] shrink-0" />
            )}
          </React.Fragment>
        ))}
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
                    onClick={() => onSelectUnit(unit.unitNumber)}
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
                    <div className="hidden md:flex justify-center py-0.5 text-[#F28B82]">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Horizontal Connector Branch */}
                <div className="hidden md:flex items-center px-1 shrink-0">
                  <div className="flex items-center">
                    <div
                      className="w-6 h-0.5 rounded-full"
                      style={{ backgroundColor: unit.borderHex }}
                    />
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: unit.colorHex }}
                    />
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
                      onClick={() => onSelectUnit(unit.unitNumber)}
                      className="h-full min-h-[46px] px-3 py-2 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#F28B82] hover:bg-[#FFF5F5] flex items-center gap-2 text-left transition"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: unit.colorHex }}
                      />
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
