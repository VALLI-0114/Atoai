import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  GraduationCap,
  PlayCircle,
} from 'lucide-react';
import {
  SCHOOL_JOURNEY_MAP,
  SCHOOL_SYLLABUS_UNITS,
} from '../data/curriculumCatalog';
import { SoftCard, StatusPill } from './Common';
import { TopicLabPlain } from './TopicLabPlain';

export function SchoolSyllabusSection({
  onOpenUnitCourse,
  enrolledUnitNumbers = [],
  onEnrollUnitCourse,
  compact = false,
}: {
  onOpenUnitCourse?: (unitNumber: number) => void;
  enrolledUnitNumbers?: number[];
  onEnrollUnitCourse?: (unitNumber: number) => void;
  compact?: boolean;
}) {
  const [selectedUnitNumber, setSelectedUnitNumber] = useState<number | null>(null);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(0);
  const [showJourneyMap, setShowJourneyMap] = useState(false);

  const selectedUnit =
    selectedUnitNumber !== null
      ? SCHOOL_SYLLABUS_UNITS.find((u) => u.unitNumber === selectedUnitNumber) || null
      : null;

  // Dedicated Plain Topic Explorer (Live Simulation + Topic Puzzle + 5-Question Quiz + Indian Languages)
  if (selectedUnit) {
    const activeTopic =
      selectedUnit.topics[Math.min(selectedTopicIdx, selectedUnit.topics.length - 1)] ||
      selectedUnit.topics[0];

    return (
      <div className="space-y-4">
        <SoftCard className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedUnitNumber(null);
                setSelectedTopicIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F6F8] border border-[#E5E7EB] text-xs font-bold text-[#1D2D35] hover:border-[#F28B82] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Units
            </button>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FFF0F1] text-[#E15B64] text-xs font-bold">
                UNIT {selectedUnit.unitNumber} · {selectedUnit.sessions} · {selectedUnit.hours} hrs
              </span>
              {onOpenUnitCourse && (
                <button
                  type="button"
                  onClick={() => onOpenUnitCourse(selectedUnit.unitNumber)}
                  className="inline-flex items-center gap-1.5 py-2 px-4 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold shadow-xs transition"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Open Full Course
                </button>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-[#1D2D35]">
              {selectedUnit.title} — {selectedUnit.subtitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] mt-1">{selectedUnit.outcome}</p>
          </div>

          {/* Topic Selector Pills for this Unit */}
          <div className="flex flex-wrap gap-2">
            {selectedUnit.topics.map((topic, idx) => (
              <button
                key={topic.title}
                type="button"
                onClick={() => setSelectedTopicIdx(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  idx === selectedTopicIdx
                    ? 'bg-[#F28B82] text-white shadow-xs'
                    : 'bg-[#F5F6F8] border border-[#E5E7EB] text-[#1D2D35] hover:border-[#F28B82]'
                }`}
              >
                {idx + 1}. {topic.title}
              </button>
            ))}
          </div>

          {/* Plain Live Simulation, Topic Puzzle, 5-Question Quiz, and Indian Language Audio */}
          {activeTopic && (
            <TopicLabPlain
              topicTitle={activeTopic.title}
              unitNumber={selectedUnit.unitNumber}
            />
          )}
        </SoftCard>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SoftCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill tone="indigo">
                <GraduationCap className="w-3.5 h-3.5" /> A2AI · 20-Hour School Syllabus
              </StatusPill>
              <StatusPill tone="slate">
                <Clock className="w-3.5 h-3.5" /> 5 Units · 10 Sessions
              </StatusPill>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1D2D35] mt-2">
              AI Fundamentals — Units
            </h2>
          </div>
          {!compact && (
            <button
              type="button"
              onClick={() => setShowJourneyMap((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold hover:bg-[#FFE4E6] shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              {showJourneyMap ? 'Hide 20-Hour Journey Map' : 'View 20-Hour Journey Map'}
            </button>
          )}
        </div>

        {/* 5 Units listed one by one vertically down */}
        <div className="flex flex-col gap-3">
          {SCHOOL_SYLLABUS_UNITS.map((unit) => (
            <div
              key={unit.unitNumber}
              className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition hover:border-rose-300"
            >
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700">
                    UNIT {unit.unitNumber} · {unit.sessions}
                  </span>
                  <span className="text-[#6B7280] font-semibold">{unit.hours} hrs</span>
                </div>
                <h3 className="font-extrabold text-base text-[#1D2D35]">
                  {unit.title.replace(/^Unit \d+:\s*/, '')}
                </h3>
                <p className="text-xs text-[#4B5563] leading-relaxed">{unit.outcome}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onEnrollUnitCourse && (
                  <button
                    type="button"
                    disabled={enrolledUnitNumbers.includes(unit.unitNumber)}
                    onClick={() => onEnrollUnitCourse(unit.unitNumber)}
                    className={`inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl text-xs font-bold transition ${
                      enrolledUnitNumbers.includes(unit.unitNumber)
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                        : 'bg-white border border-[#F2B5CA] text-[#BE185D] hover:bg-[#FFF0F5]'
                    }`}
                  >
                    {enrolledUnitNumbers.includes(unit.unitNumber) ? '✓ Enrolled' : 'Enroll'}
                  </button>
                )}
                {onOpenUnitCourse && (
                  <button
                    type="button"
                    onClick={() => onOpenUnitCourse(unit.unitNumber)}
                    className="inline-flex items-center gap-1.5 py-2 px-4 rounded-xl bg-[#BE185D] hover:bg-[#9D174D] text-white text-xs font-bold shadow-xs transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Study
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Optional 10-Session Journey Map Table (Courses view) */}
        {!compact && showJourneyMap && (
          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFF0F1] text-[#1D2D35]">
                <tr>
                  <th className="py-2.5 px-3 font-bold">#</th>
                  <th className="py-2.5 px-3 font-bold">Session / Unit</th>
                  <th className="py-2.5 px-3 font-bold">Activity (Topic)</th>
                  <th className="py-2.5 px-3 font-bold">What You Will Do or Make</th>
                  <th className="py-2.5 px-3 font-bold text-right">Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {SCHOOL_JOURNEY_MAP.map((row) => (
                  <tr key={row.number} className="hover:bg-[#F5F6F8]">
                    <td className="py-2 px-3 font-bold text-[#E15B64]">{row.number}</td>
                    <td className="py-2 px-3 font-semibold text-[#1D2D35]">
                      Session {row.session} · Unit {row.unitNumber}
                    </td>
                    <td className="py-2 px-3 font-medium text-[#1D2D35]">{row.topic}</td>
                    <td className="py-2 px-3 text-[#4B5563]">{row.deliverable}</td>
                    <td className="py-2 px-3 text-right font-semibold text-[#1D2D35]">
                      {row.hours}h
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SoftCard>
    </div>
  );
}
