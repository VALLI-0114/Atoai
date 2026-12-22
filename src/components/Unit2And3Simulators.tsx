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

/**
 * Interactive Unit 2 Activities:
 * Activity 3: Mini MS Word blank page with font, size, bold, italic & alignment controls.
 * Activity 4: Mini MS Excel editable spreadsheet with live SUM, AVERAGE & MAX.
 */
export function Unit2InteractiveActivities() {
  const [wordText, setWordText] = useState(
    'School AI & Water Survey Report\nWe surveyed 40 students in Class 8 and 9...',
  );
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('sm');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');

  const [rows, setRows] = useState([
    { label: 'Class 8A', val: 42 },
    { label: 'Class 8B', val: 48 },
    { label: 'Class 9A', val: 39 },
    { label: 'Class 9B', val: 45 },
  ]);

  const nums = rows.map((r) => (Number.isFinite(r.val) ? r.val : 0));
  const sum = nums.reduce((a, b) => a + b, 0);
  const avg = (sum / nums.length).toFixed(1);
  const max = Math.max(...nums);

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {/* Activity 3: Mini MS Word Blank Page */}
      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#4A142C]">
            Activity 3 — Write It in Word (Live Page)
          </h3>
          <p className="text-[11px] text-[#5B384A]">
            Type your 1-page report below and test fonts, size, bold, italic &amp; alignment.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-2 rounded-xl border border-[#F5C6D6]">
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value as 'sans' | 'serif' | 'mono')}
            className="text-[11px] font-semibold px-2 py-1 rounded-lg border border-[#F3CFD9] bg-[#FFF7F9]"
          >
            <option value="sans">Sans</option>
            <option value="serif">Serif</option>
            <option value="mono">Mono</option>
          </select>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value as 'sm' | 'base' | 'lg')}
            className="text-[11px] font-semibold px-2 py-1 rounded-lg border border-[#F3CFD9] bg-[#FFF7F9]"
          >
            <option value="sm">Small</option>
            <option value="base">Normal</option>
            <option value="lg">Large</option>
          </select>
          <button
            type="button"
            onClick={() => setIsBold((v) => !v)}
            className={`px-2 py-1 rounded-lg text-[11px] font-black border ${
              isBold ? 'bg-[#E15B64] text-white border-[#E15B64]' : 'bg-white border-[#F3CFD9]'
            }`}
          >
            B
          </button>
          <button
            type="button"
            onClick={() => setIsItalic((v) => !v)}
            className={`px-2 py-1 rounded-lg text-[11px] italic font-bold border ${
              isItalic ? 'bg-[#E15B64] text-white border-[#E15B64]' : 'bg-white border-[#F3CFD9]'
            }`}
          >
            I
          </button>
          {(['left', 'center', 'right'] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAlign(a)}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold capitalize border ${
                align === a
                  ? 'bg-[#E15B64] text-white border-[#E15B64]'
                  : 'bg-white border-[#F3CFD9]'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
        <textarea
          rows={5}
          value={wordText}
          onChange={(e) => setWordText(e.target.value)}
          style={{ textAlign: align }}
          className={`w-full p-3 rounded-xl bg-white border border-[#F5C6D6] text-[#1D2D35] focus:outline-none focus:border-[#E15B64] ${
            fontFamily === 'serif' ? 'font-serif' : fontFamily === 'mono' ? 'font-mono' : 'font-sans'
          } ${fontSize === 'lg' ? 'text-base' : fontSize === 'base' ? 'text-sm' : 'text-xs'} ${
            isBold ? 'font-bold' : 'font-normal'
          } ${isItalic ? 'italic' : ''}`}
        />
      </div>

      {/* Activity 4: Mini MS Excel Sheet */}
      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#4A142C]">
            Activity 4 — Chart It &amp; Present It (Live Excel Sheet)
          </h3>
          <p className="text-[11px] text-[#5B384A]">
            Edit any cell below to see =SUM, =AVERAGE, and =MAX update live.
          </p>
        </div>
        <div className="rounded-xl overflow-hidden border border-[#F5C6D6] bg-white">
          <div className="grid grid-cols-3 bg-[#FFE4E6] text-[11px] font-extrabold text-[#4A142C] px-2.5 py-1.5">
            <span>Row</span>
            <span>A (Label)</span>
            <span>B (Score)</span>
          </div>
          {rows.map((r, idx) => (
            <div
              key={idx}
              className="grid grid-cols-3 items-center border-t border-[#F3CFD9] text-xs"
            >
              <span className="px-2.5 py-1.5 font-bold text-[#6B7280] bg-[#FFF7F9]">
                {idx + 2}
              </span>
              <input
                type="text"
                value={r.label}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setRows(next);
                }}
                className="px-2 py-1.5 border-l border-[#F3CFD9] focus:outline-none"
              />
              <input
                type="number"
                value={r.val}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = { ...next[idx], val: Number(e.target.value) };
                  setRows(next);
                }}
                className="px-2 py-1.5 border-l border-[#F3CFD9] font-bold focus:outline-none"
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
          <div className="p-2 rounded-xl bg-white border border-[#F5C6D6]">
            =SUM: <span className="text-[#E15B64]">{sum}</span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#F5C6D6]">
            =AVG: <span className="text-[#E15B64]">{avg}</span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#F5C6D6]">
            =MAX: <span className="text-[#E15B64]">{max}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function runMiniPython(code: string): string[] {
  const output: string[] = [];
  const env: Record<string, any> = {};
  const lines = code.split('\n');

  const evalExpr = (expr: string): any => {
    const trimmed = expr.trim();
    if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
      return trimmed.slice(1, -1);
    }
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map((x) => evalExpr(x));
    }
    if (trimmed.startsWith('sum(') && trimmed.endsWith(')')) {
      const arr = evalExpr(trimmed.slice(4, -1));
      return Array.isArray(arr) ? arr.reduce((a: number, b: number) => a + Number(b), 0) : 0;
    }
    if (trimmed.startsWith('len(') && trimmed.endsWith(')')) {
      const arr = evalExpr(trimmed.slice(4, -1));
      return Array.isArray(arr) || typeof arr === 'string' ? arr.length : 0;
    }
    if (trimmed.startsWith('max(') && trimmed.endsWith(')')) {
      const arr = evalExpr(trimmed.slice(4, -1));
      return Array.isArray(arr) ? Math.max(...arr.map(Number)) : 0;
    }
    if (trimmed in env) return env[trimmed];
    try {
      const replaced = trimmed.replace(/\b[a-zA-Z_]\w*\b/g, (m) =>
        m in env ? JSON.stringify(env[m]) : m,
      );
      return Function(`"use strict"; return (${replaced});`)();
    } catch {
      return trimmed;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('print(') && line.endsWith(')')) {
      const inner = line.slice(6, -1);
      const parts = inner.split(/,(?=(?:[^"']*["'][^"']*["'])*[^"']*$)/).map((p) => evalExpr(p));
      output.push(parts.join(' '));
    } else if (line.includes('=') && !line.startsWith('if ') && !line.startsWith('elif ')) {
      const eqIdx = line.indexOf('=');
      const varName = line.slice(0, eqIdx).trim();
      const valExpr = line.slice(eqIdx + 1).trim();
      env[varName] = evalExpr(valExpr);
    }
  }
  return output.length > 0 ? output : ['(Program ran with no print() output)'];
}

/**
 * Interactive Unit 3 Activities:
 * Activity 5 & Activity 6 with live Python code editors & console output.
 */
export function Unit3InteractiveActivities() {
  const [code5, setCode5] = useState(
    'name = "Asha"\nmarks = [85, 92, 78]\ntotal = sum(marks)\navg = total / len(marks)\nprint("Student:", name)\nprint("Total:", total, "Average:", avg)',
  );
  const [out5, setOut5] = useState<string[]>(['Student: Asha', 'Total: 255 Average: 85']);

  const [code6, setCode6] = useState(
    'temp = 32\nhighest = max([28, 32, 25])\nprint("Room Temp:", temp)\nprint("Highest Today:", highest)\nprint("Fan Status: HIGH")',
  );
  const [out6, setOut6] = useState<string[]>([
    'Room Temp: 32',
    'Highest Today: 32',
    'Fan Status: HIGH',
  ]);

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-[#4A142C]">
              Activity 5 — Hello, Python! (Live Compiler)
            </h3>
            <p className="text-[11px] text-[#5B384A]">
              Edit variables, lists, and print() statements, then click Run.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOut5(runMiniPython(code5))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E15B64] hover:bg-[#BE185D] text-white text-xs font-bold shrink-0"
          >
            <Play className="w-3.5 h-3.5" /> Run
          </button>
        </div>
        <textarea
          rows={6}
          value={code5}
          onChange={(e) => setCode5(e.target.value)}
          className="w-full p-3 rounded-xl bg-[#1D2D35] text-emerald-300 font-mono text-xs focus:outline-none"
        />
        <div className="p-2.5 rounded-xl bg-white border border-[#F5C6D6] font-mono text-xs text-[#1D2D35] space-y-0.5">
          <div className="text-[10px] font-bold uppercase text-[#E15B64]">Console Output:</div>
          {out5.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-[#4A142C]">
              Activity 6 — Smart Helper Programs (Live Compiler)
            </h3>
            <p className="text-[11px] text-[#5B384A]">
              Test aggregation functions (max, sum, len) and print() output.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOut6(runMiniPython(code6))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E15B64] hover:bg-[#BE185D] text-white text-xs font-bold shrink-0"
          >
            <Play className="w-3.5 h-3.5" /> Run
          </button>
        </div>
        <textarea
          rows={6}
          value={code6}
          onChange={(e) => setCode6(e.target.value)}
          className="w-full p-3 rounded-xl bg-[#1D2D35] text-emerald-300 font-mono text-xs focus:outline-none"
        />
        <div className="p-2.5 rounded-xl bg-white border border-[#F5C6D6] font-mono text-xs text-[#1D2D35] space-y-0.5">
          <div className="text-[10px] font-bold uppercase text-[#E15B64]">Console Output:</div>
          {out6.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
