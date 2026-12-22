import { useState } from 'react';
import {
  FileText,
  Table2,
  Presentation,
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Cpu,
  Sparkles,
} from 'lucide-react';

/**
 * Interactive Office Skills Simulator (Unit 2):
 * Lets students step through Word Report -> Excel Formulas & Chart -> PowerPoint Slides.
 */
export function OfficeSkillsSimulator() {
  const [step, setStep] = useState<'word' | 'excel' | 'ppt'>('word');
  const [docTitle, setDocTitle] = useState('School Water Survey Report');
  const [formulaMode, setFormulaMode] = useState<'SUM' | 'AVERAGE' | 'MAX'>('SUM');
  const [slideTheme, setSlideTheme] = useState<'rose' | 'sky' | 'emerald'>('rose');

  const marks = [42, 48, 39, 45];
  const total = marks.reduce((a, b) => a + b, 0);
  const avg = (total / marks.length).toFixed(1);
  const maxVal = Math.max(...marks);
  const formulaResult = formulaMode === 'SUM' ? total : formulaMode === 'AVERAGE' ? avg : maxVal;

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
            Unit 2 Live Simulation · Office Skills
          </span>
          <h3 className="text-lg font-extrabold text-[#1D2D35]">
            Word → Excel → PowerPoint Studio
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStep('word')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              step === 'word'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white border border-rose-200 text-[#1D2D35] hover:bg-rose-50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> 1. MS Word
          </button>
          <button
            type="button"
            onClick={() => setStep('excel')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              step === 'excel'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white border border-rose-200 text-[#1D2D35] hover:bg-rose-50'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" /> 2. MS Excel
          </button>
          <button
            type="button"
            onClick={() => setStep('ppt')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              step === 'ppt'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white border border-rose-200 text-[#1D2D35] hover:bg-rose-50'
            }`}
          >
            <Presentation className="w-3.5 h-3.5" /> 3. PowerPoint
          </button>
        </div>
      </div>

      {step === 'word' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="space-y-3">
            <label className="block text-xs font-bold text-[#1D2D35]">
              Edit Report Heading (MS Word):
            </label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-rose-200 bg-white text-sm text-[#1D2D35] focus:outline-none focus:border-rose-500"
            />
            <p className="text-xs text-[#4B5563] leading-relaxed">
              In MS Word, use <strong>Headings</strong>, <strong>Tables</strong>,{' '}
              <strong>Page Numbers</strong>, and <strong>Export to PDF</strong> to build a clean
              1-page survey report.
            </p>
            <button
              type="button"
              onClick={() => setStep('excel')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
            >
              Next: Analyse Data in Excel →
            </button>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500">
              Word Page Preview · A4 Portrait
            </div>
            <div className="text-base font-extrabold text-[#1D2D35] border-b border-rose-100 pb-2">
              {docTitle || 'Untitled Report'}
            </div>
            <div className="grid grid-cols-3 gap-1 text-[11px] bg-rose-50/60 p-2 rounded-lg font-semibold text-[#1D2D35]">
              <span>Class</span>
              <span>Responses</span>
              <span>Status</span>
              <span>8th</span>
              <span>42</span>
              <span className="text-emerald-600">Done</span>
            </div>
            <div className="text-[10px] text-right text-[#6B7280] pt-1">Footer · Page 1 of 1</div>
          </div>
        </div>
      )}

      {step === 'excel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="space-y-3">
            <div className="text-xs font-bold text-[#1D2D35]">
              Click an Excel Formula to test it live:
            </div>
            <div className="flex flex-wrap gap-2">
              {(['SUM', 'AVERAGE', 'MAX'] as const).map((fn) => (
                <button
                  key={fn}
                  type="button"
                  onClick={() => setFormulaMode(fn)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    formulaMode === fn
                      ? 'bg-rose-600 text-white'
                      : 'bg-white border border-rose-200 text-[#1D2D35]'
                  }`}
                >
                  ={fn}(B2:B5)
                </button>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
              Formula Result: <code>={formulaMode}(B2:B5)</code> →{' '}
              <span className="text-base">{formulaResult}</span>
            </div>
            <button
              type="button"
              onClick={() => setStep('ppt')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
            >
              Next: Present in PowerPoint →
            </button>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500">
              Excel Bar Chart Preview
            </div>
            <div className="space-y-2 pt-1">
              {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((label, idx) => (
                <div key={label} className="flex items-center gap-2 text-xs">
                  <span className="w-14 font-semibold text-[#4B5563]">{label}</span>
                  <div className="flex-1 h-4 bg-rose-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all"
                      style={{ width: `${(marks[idx] / 50) * 100}%` }}
                    />
                  </div>
                  <span className="w-7 text-right font-bold text-[#1D2D35]">{marks[idx]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'ppt' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="space-y-3">
            <div className="text-xs font-bold text-[#1D2D35]">
              Choose Slide Theme (6-line rule, readable colours):
            </div>
            <div className="flex gap-2">
              {(['rose', 'sky', 'emerald'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSlideTheme(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border ${
                    slideTheme === t
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-[#1D2D35] border-rose-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#4B5563]">
              Press <strong>F5</strong> to start Slide Show, keep <strong>one idea per slide</strong>
              , and save as <strong>PPTX</strong> and <strong>PDF</strong>.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4" /> Office Skills Workflow Complete!
            </div>
          </div>
          <div
            className={`rounded-2xl border p-5 shadow-xs space-y-2 ${
              slideTheme === 'rose'
                ? 'bg-rose-600 text-white border-rose-700'
                : slideTheme === 'sky'
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'bg-emerald-600 text-white border-emerald-700'
            }`}
          >
            <div className="text-[10px] uppercase tracking-wider opacity-80">
              Slide 1 of 3 · F5 Presentation View
            </div>
            <div className="text-lg font-extrabold">{docTitle || 'Survey Report'}</div>
            <ul className="text-xs space-y-1 opacity-95 list-disc pl-4">
              <li>Total Responses: {total}</li>
              <li>Average Score: {avg}</li>
              <li>Highest Week: {maxVal}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Python Basics Simulator (Unit 3):
 * Lets students test input(), int()/float() conversion, and if/elif/else decisions live.
 */
export function PythonBasicsSimulator() {
  const [temp, setTemp] = useState(32);
  const [hasRun, setHasRun] = useState(false);

  const fanDecision =
    temp >= 30
      ? { speed: 'HIGH', color: 'text-rose-600 bg-rose-50 border-rose-200', branch: 'if temp >= 30:' }
      : temp >= 22
        ? {
            speed: 'MEDIUM',
            color: 'text-amber-700 bg-amber-50 border-amber-200',
            branch: 'elif temp >= 22:',
          }
        : {
            speed: 'OFF / LOW',
            color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
            branch: 'else:',
          };

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
            Unit 3 Live Simulation · Python Basics
          </span>
          <h3 className="text-lg font-extrabold text-[#1D2D35]">
            Smart Fan Decision Simulator (if / elif / else)
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setTemp(25);
            setHasRun(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-xs font-bold text-[#1D2D35] hover:bg-rose-50"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-3">
          <label className="block text-xs font-bold text-[#1D2D35]">
            Simulated <code>int(input("Room Temp (°C): "))</code> →{' '}
            <span className="text-rose-600 font-extrabold">{temp}°C</span>
          </label>
          <input
            type="range"
            min={15}
            max={40}
            value={temp}
            onChange={(e) => {
              setTemp(Number(e.target.value));
              setHasRun(true);
            }}
            className="w-full accent-rose-600"
          />
          <div className="rounded-2xl bg-[#1D2D35] text-white p-4 font-mono text-xs space-y-1">
            <div className="text-rose-300"># Smart Fan Controller</div>
            <div>temp = int(input("Temp: "))  # {temp}</div>
            <div className={temp >= 30 ? 'text-emerald-300 font-bold' : 'opacity-70'}>
              if temp &gt;= 30:
            </div>
            <div className={temp >= 30 ? 'text-emerald-300 font-bold pl-4' : 'opacity-70 pl-4'}>
              print("Fan Speed: HIGH")
            </div>
            <div className={temp >= 22 && temp < 30 ? 'text-emerald-300 font-bold' : 'opacity-70'}>
              elif temp &gt;= 22:
            </div>
            <div
              className={
                temp >= 22 && temp < 30 ? 'text-emerald-300 font-bold pl-4' : 'opacity-70 pl-4'
              }
            >
              print("Fan Speed: MEDIUM")
            </div>
            <div className={temp < 22 ? 'text-emerald-300 font-bold' : 'opacity-70'}>else:</div>
            <div className={temp < 22 ? 'text-emerald-300 font-bold pl-4' : 'opacity-70 pl-4'}>
              print("Fan Speed: OFF / LOW")
            </div>
          </div>
          <button
            type="button"
            onClick={() => setHasRun(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
          >
            <Play className="w-3.5 h-3.5" /> Run Python Program
          </button>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-white p-5 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-600">
            <Terminal className="w-4 h-4" /> Python Output Console
          </div>
          <div className={`p-4 rounded-xl border ${fanDecision.color} space-y-1`}>
            <div className="text-[11px] font-bold uppercase tracking-wider">
              Matched Branch: <code>{fanDecision.branch}</code>
            </div>
            <div className="text-xl font-extrabold flex items-center gap-2">
              <Cpu className="w-5 h-5" /> Fan Speed: {fanDecision.speed}
            </div>
          </div>
          <div className="text-xs text-[#4B5563] flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span>
              Notice how <code>int()</code> converts text from <code>input()</code> into a number
              so Python can compare <code>temp &gt;= 30</code>!
            </span>
          </div>
          {hasRun && (
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4" /> Program executed cleanly!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
