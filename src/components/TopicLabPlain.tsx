import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  Puzzle,
  RefreshCw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  getTopicExperience,
  type IndianLanguageCode,
  type TopicExperience,
} from '../data/topicExperiences';
import { getSimAndHunt } from '../data/topicSimAndWordHunt';
import { playIndianVoice, stopIndianVoice } from '../lib/indianVoice';
import { buildWordHuntBoard } from '../lib/wordHunt';

const INDIAN_LANGUAGES: { code: IndianLanguageCode; short: string }[] = [
  { code: 'te-IN', short: 'తెలుగు (Indian)' },
  { code: 'en-IN', short: 'Indian English' },
  { code: 'hi-IN', short: 'हिन्दी (Indian)' },
];

export function TopicLabPlain({
  topicTitle,
  unitNumber,
}: {
  topicTitle: string;
  unitNumber: number;
}) {
  const exp: TopicExperience = useMemo(
    () => getTopicExperience(topicTitle, unitNumber),
    [topicTitle, unitNumber]
  );
  const simAndHunt = useMemo(() => getSimAndHunt(exp.topicKey), [exp.topicKey]);

  const [lang, setLang] = useState<IndianLanguageCode>('te-IN');
  const [activeTab, setActiveTab] = useState<'sim' | 'puzzle' | 'quiz'>('sim');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Auto-moving simulation state (moves smoothly on its own Point 1 -> Point 2 -> Point 3 -> Point 4)
  const [simPlaying, setSimPlaying] = useState(true);
  const [simStep, setSimStep] = useState(0);

  // Word Hunt Puzzle state
  const board = useMemo(
    () => buildWordHuntBoard(simAndHunt.words, exp.topicKey, 8),
    [simAndHunt.words, exp.topicKey]
  );
  const [selectedCells, setSelectedCells] = useState<string[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [hintCell, setHintCell] = useState<string | null>(null);

  // 5-Question Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Clean up & stop any speaking audio on topic switch or unmount
  useEffect(() => {
    stopIndianVoice();
    setIsSpeaking(false);
    setSimStep(0);
    setSimPlaying(true);
    setSelectedCells([]);
    setFoundWords([]);
    setHintCell(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [exp.topicKey]);

  useEffect(() => {
    return () => stopIndianVoice();
  }, []);

  // Self-moving timer for Live Example Simulation
  useEffect(() => {
    if (!simPlaying || activeTab !== 'sim') return;
    const id = window.setInterval(() => {
      setSimStep((prev) => (prev + 1) % simAndHunt.steps.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [simPlaying, activeTab, simAndHunt.steps.length]);

  const handleToggleVoice = () => {
    if (isSpeaking) {
      stopIndianVoice();
      setIsSpeaking(false);
      return;
    }
    const text = exp.explanation[lang] || exp.explanation['en-IN'];
    setIsSpeaking(true);
    playIndianVoice(text, lang, () => setIsSpeaking(false));
  };

  // Word Hunt locked green cells for already-found words
  const foundCellSet = useMemo(() => {
    const s = new Set<string>();
    for (const pl of board.placements) {
      if (foundWords.includes(pl.word)) {
        pl.cells.forEach((c) => s.add(c));
      }
    }
    return s;
  }, [board.placements, foundWords]);

  const handleCellClick = (r: number, c: number) => {
    const key = `${r},${c}`;
    setHintCell(null);
    const nextSelected = selectedCells.includes(key)
      ? selectedCells.filter((x) => x !== key)
      : [...selectedCells, key];

    // Check if the tapped letters match any target word (exact placement or spelled sequence)
    const spelled = nextSelected
      .map((k) => {
        const [rr, cc] = k.split(',').map(Number);
        return board.grid[rr]?.[cc] || '';
      })
      .join('');

    const matchedPlacement = board.placements.find(
      (pl) =>
        !foundWords.includes(pl.word) &&
        (pl.word === spelled ||
          pl.word === spelled.split('').reverse().join('') ||
          (nextSelected.length === pl.cells.length &&
            pl.cells.every((cellKey) => nextSelected.includes(cellKey))))
    );

    if (matchedPlacement) {
      setFoundWords((prev) => [...prev, matchedPlacement.word]);
      setSelectedCells([]);
    } else {
      setSelectedCells(nextSelected);
    }
  };

  const revealWordHint = () => {
    const nextMissing = board.placements.find((pl) => !foundWords.includes(pl.word));
    if (nextMissing && nextMissing.cells[0]) {
      setHintCell(nextMissing.cells[0]);
    }
  };

  const quizScore = exp.quizQuestions.filter(
    (q, idx) => quizAnswers[idx] === q.correctIndex
  ).length;

  const progressPct = Math.round((simStep / Math.max(1, simAndHunt.steps.length - 1)) * 100);

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5 space-y-4">
      {/* Uniform Plain Header + All Indian Language Selector + Instant Stop Voice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E7EB]">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#E15B64]">
            Topic Lesson
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-[#1D2D35]">{exp.title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 rounded-xl bg-[#F5F6F8] border border-[#E5E7EB]">
            {INDIAN_LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  stopIndianVoice();
                  setIsSpeaking(false);
                  setLang(item.code);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                  lang === item.code
                    ? 'bg-white text-[#1D2D35] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#1D2D35]'
                }`}
              >
                {item.short}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleVoice}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              isSpeaking
                ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                : 'bg-[#F28B82] hover:bg-[#EC756C] text-white'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" /> Stop Voice
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" /> Speak
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean Plain Summary with Small Side Thumbnail */}
      <div className="p-4 rounded-xl bg-[#FFF7F9] border border-[#F3CFD9] flex flex-col sm:flex-row items-start gap-4">
        <p className="flex-1 text-xs sm:text-sm text-[#4A142C] leading-relaxed font-medium whitespace-pre-line">
          {exp.explanation[lang]}
        </p>
        <div className="w-28 sm:w-36 h-24 sm:h-28 rounded-xl overflow-hidden border border-[#F2B5CA] bg-white shrink-0 shadow-2xs">
          <img
            src={simAndHunt.image}
            alt={exp.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Uniform Equal-Width 3 Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('sim')}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
            activeTab === 'sim'
              ? 'bg-[#1D2D35] border-[#1D2D35] text-white'
              : 'bg-[#F5F6F8] border-[#E5E7EB] text-[#4B5563] hover:text-[#1D2D35]'
          }`}
        >
          <Play className="w-3.5 h-3.5 shrink-0" /> Live Simulation
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('puzzle')}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
            activeTab === 'puzzle'
              ? 'bg-[#1D2D35] border-[#1D2D35] text-white'
              : 'bg-[#F5F6F8] border-[#E5E7EB] text-[#4B5563] hover:text-[#1D2D35]'
          }`}
        >
          <Puzzle className="w-3.5 h-3.5 shrink-0" /> Word Hunt ({foundWords.length}/
          {board.placements.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('quiz')}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
            activeTab === 'quiz'
              ? 'bg-[#1D2D35] border-[#1D2D35] text-white'
              : 'bg-[#F5F6F8] border-[#E5E7EB] text-[#4B5563] hover:text-[#1D2D35]'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0" /> 5-Question Quiz
        </button>
      </div>

      {/* TAB 1: SELF-MOVING POINT-TO-POINT REAL EXAMPLE SIMULATION */}
      {activeTab === 'sim' && (
        <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#E15B64]">
                Self-Moving Simulation
              </div>
              <div className="text-sm font-extrabold text-[#1D2D35]">
                {simAndHunt.exampleHeading}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSimPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5E7EB] text-xs font-bold text-[#1D2D35] hover:border-[#F28B82]"
            >
              {simPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {simPlaying ? 'Pause' : 'Auto Play'}
            </button>
          </div>

          {/* Animated Motion Track (Moving Packet from Point 1 -> Point 4 automatically) */}
          <div className="relative pt-7 pb-2 px-4 bg-white rounded-2xl border border-[#E5E7EB]">
            <div className="relative h-2 bg-[#F5F6F8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F28B82] rounded-full transition-all duration-700 ease-in-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Traveling Packet Badge moving across the bar */}
            <div
              className="absolute top-1.5 -translate-x-1/2 transition-all duration-700 ease-in-out flex flex-col items-center pointer-events-none"
              style={{ left: `calc(${8 + (progressPct * 84) / 100}%)` }}
            >
              <span className="px-2.5 py-0.5 rounded-full bg-[#1D2D35] text-white text-[10px] font-bold shadow-sm whitespace-nowrap">
                {simAndHunt.steps[simStep].emoji} {simAndHunt.packetLabel}
              </span>
            </div>

            {/* 4 Uniform Equal-Height Nodes along the pipeline */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 auto-rows-fr">
              {simAndHunt.steps.map((step, idx) => {
                const isActive = idx === simStep;
                const isPassed = idx < simStep;
                return (
                  <button
                    key={step.point}
                    type="button"
                    onClick={() => {
                      setSimStep(idx);
                      setSimPlaying(false);
                    }}
                    className={`h-full flex flex-col justify-between p-3.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-[#FFF5F5] border-[#F28B82] shadow-sm scale-[1.02]'
                        : isPassed
                          ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                          : 'bg-[#F5F6F8] border-[#E5E7EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full text-xs font-extrabold text-[#1D2D35]">
                      <span>{step.point}</span>
                      <span className="text-base shrink-0">{step.emoji}</span>
                    </div>
                    <p className="text-xs text-[#4B5563] mt-2 leading-snug font-medium">
                      {step.exampleText}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE TOPIC WORD HUNT PUZZLE */}
      {activeTab === 'puzzle' && (
        <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-extrabold text-[#1D2D35]">Topic Word Hunt Puzzle</div>
              <p className="text-xs text-[#4B5563]">
                Click the letters on the board to spell and collect all words for this topic!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={revealWordHint}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E5E7EB] text-xs font-bold text-[#1D2D35] hover:border-[#F28B82]"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#D97706]" /> Hint
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCells([]);
                  setFoundWords([]);
                  setHintCell(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E5E7EB] text-xs font-semibold text-[#4B5563]"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 items-stretch">
            {/* 8x8 Word Hunt Grid */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex items-center justify-center">
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${board.size}, minmax(0, 1fr))` }}
              >
                {board.grid.map((row, rIdx) =>
                  row.map((letter, cIdx) => {
                    const key = `${rIdx},${cIdx}`;
                    const isFound = foundCellSet.has(key);
                    const isPicked = selectedCells.includes(key);
                    const isHint = hintCell === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCellClick(rIdx, cIdx)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg font-mono font-extrabold text-xs sm:text-sm flex items-center justify-center transition ${
                          isPicked
                            ? 'bg-[#F28B82] text-white scale-105 shadow-xs'
                            : isFound
                              ? 'bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]'
                              : isHint
                                ? 'bg-[#FEF3C7] text-[#B45309] ring-2 ring-[#F59E0B]'
                                : 'bg-[#F5F6F8] text-[#1D2D35] hover:bg-[#FFF0F1]'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Word List to Find */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex flex-col justify-between space-y-3">
              <div className="text-xs font-extrabold text-[#1D2D35]">
                Words to Find ({foundWords.length} / {board.placements.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {board.placements.map((pl) => {
                  const done = foundWords.includes(pl.word);
                  return (
                    <span
                      key={pl.word}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                        done
                          ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D] line-through'
                          : 'bg-[#F5F6F8] border-[#E5E7EB] text-[#1D2D35]'
                      }`}
                    >
                      {done ? `✓ ${pl.word}` : pl.word}
                    </span>
                  );
                })}
              </div>
              {selectedCells.length > 0 && (
                <div className="flex items-center justify-between pt-2 border-t border-[#E5E7EB]">
                  <span className="text-xs font-mono font-bold text-[#E15B64]">
                    Selected:{' '}
                    {selectedCells
                      .map((k) => {
                        const [rr, cc] = k.split(',').map(Number);
                        return board.grid[rr]?.[cc] || '';
                      })
                      .join('')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCells([])}
                    className="text-[11px] font-semibold text-[#4B5563] hover:underline"
                  >
                    Clear Selection
                  </button>
                </div>
              )}
              {foundWords.length === board.placements.length && board.placements.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#CCFBF1] text-[#0D9488] text-xs font-bold">
                  All {board.placements.length} words found! Great job!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SEPARATE 5-QUESTION QUIZ FOR EVERY TOPIC */}
      {activeTab === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-extrabold text-[#1D2D35]">
              Topic Quiz (5 Questions)
            </div>
            {quizSubmitted && (
              <span className="px-3 py-1 rounded-full bg-[#FFF0F1] text-[#E15B64] text-xs font-extrabold">
                Score: {quizScore} / {exp.quizQuestions.length}
              </span>
            )}
          </div>

          <div className="space-y-3">
            {exp.quizQuestions.map((q, qIdx) => {
              const selected = quizAnswers[qIdx];
              const isRight = selected === q.correctIndex;
              return (
                <div
                  key={q.question}
                  className="p-3.5 rounded-xl bg-[#F5F6F8] border border-[#E5E7EB] space-y-2"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#1D2D35]">{q.question}</div>
                  <div className="grid sm:grid-cols-2 gap-2.5 auto-rows-fr">
                    {q.options.map((opt, oIdx) => {
                      const picked = selected === oIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (quizSubmitted) return;
                            setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                          }}
                          className={`h-full text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition ${
                            quizSubmitted
                              ? oIdx === q.correctIndex
                                ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D] font-bold'
                                : picked
                                  ? 'bg-[#FEE2E2] border-[#DC2626] text-[#DC2626]'
                                  : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                              : picked
                                ? 'bg-[#FFF0F1] border-[#F28B82] text-[#1D2D35] font-bold'
                                : 'bg-white border-[#E5E7EB] text-[#1D2D35] hover:border-[#F28B82]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div
                      className={`flex items-start gap-1.5 text-[11px] font-semibold pt-1 ${
                        isRight ? 'text-[#0D9488]' : 'text-[#DC2626]'
                      }`}
                    >
                      {isRight ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      )}
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuizSubmitted(true)}
              className="px-5 py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold"
            >
              Check 5-Question Quiz
            </button>
            {quizSubmitted && (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#4B5563]"
              >
                Retry Quiz
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
