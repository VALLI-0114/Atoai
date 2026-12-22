import React, { useState } from 'react';
import { Code2, Database, Play, RotateCcw, Terminal } from 'lucide-react';
import { SoftCard } from '../components/Common';
import type { UserRole } from '../types/models';

const SCHOOL_PYTHON_PRESETS = [
  {
    id: 'hello',
    label: '1 · Say Hello',
    code: `# Simple Greeting\nname = input("Your name: ")\nprint("Hello", name, "Welcome to A to AI!")`,
    stdin: 'Divya\n',
  },
  {
    id: 'add',
    label: '2 · Add Two Numbers',
    code: `# Simple Addition\na = 5\nb = 3\nprint("First number:", a)\nprint("Second number:", b)\nprint("Total =", a + b)`,
    stdin: '',
  },
  {
    id: 'marks',
    label: '3 · Pass or Try Again',
    code: `# Simple If / Else Check\nmarks = int(input("Enter marks: "))\nif marks >= 50:\n    print("Pass! Great job!")\nelse:\n    print("Keep practicing!")`,
    stdin: '85\n',
  },
  {
    id: 'lists',
    label: '4 · My Marks List',
    code: `marks = [80, 90, 75, 95]\ntotal = 0\nfor m in marks:\n    total = total + m\nprint("Marks:", marks)\nprint("Total:", total)\nprint("Highest:", max(marks))\nprint("Average:", total / len(marks))`,
    stdin: '',
  },
];

const ADVANCED_PYTHON_PRESETS = [
  ...SCHOOL_PYTHON_PRESETS,
  {
    id: 'smartfan',
    label: 'Smart Fan (if/elif/else)',
    code: `temp = int(input("Room temp (C): "))\nif temp >= 32:\n    print("Fan Speed: HIGH")\nelif temp >= 25:\n    print("Fan Speed: MEDIUM")\nelse:\n    print("Fan Speed: OFF")`,
    stdin: '34\n',
  },
  {
    id: 'loop_sum',
    label: 'Loop 1 to 5',
    code: `total = 0\nfor i in range(1, 6):\n    print("Number:", i)\n    total = total + i\nprint("Sum =", total)`,
    stdin: '',
  },
];

const SQL_PRESETS = [
  {
    id: 'select_all',
    label: 'Unit 5 · View Students & Books',
    sql: `SELECT * FROM students;\nSELECT * FROM books;`,
  },
  {
    id: 'filter',
    label: 'Unit 5 · Filter (WHERE + ORDER BY)',
    sql: `SELECT name, class_grade, marks\nFROM students\nWHERE marks >= 85\nORDER BY marks DESC;`,
  },
  {
    id: 'create_insert',
    label: 'Unit 5 · CREATE TABLE & INSERT',
    sql: `CREATE TABLE my_ai_notes (\n  id INTEGER PRIMARY KEY,\n  topic TEXT NOT NULL,\n  hours INTEGER\n);\nINSERT INTO my_ai_notes VALUES (1, 'AI Foundations', 4);\nINSERT INTO my_ai_notes VALUES (2, 'Python Basics', 4);\nSELECT * FROM my_ai_notes;`,
  },
  {
    id: 'group_by',
    label: 'Unit 5 · Summaries (COUNT & AVG)',
    sql: `SELECT class_grade, COUNT(*) AS student_count, ROUND(AVG(marks), 1) AS avg_marks\nFROM students\nGROUP BY class_grade;`,
  },
];

interface SqlResultBlock {
  type: 'rows' | 'exec';
  sql: string;
  columns?: string[];
  rows?: Record<string, unknown>[];
  message?: string;
}

/**
 * Lightweight safe browser-side Python runner for beginner lessons.
 * Works 100% locally in the browser even on serverless hosts like Vercel.
 */
function runSimplePython(code: string, stdinText: string): { stdout: string; stderr: string } {
  const inputLines = stdinText.replace(/\r/g, '').split('\n');
  let inputIdx = 0;
  const output: string[] = [];
  const env: Record<string, unknown> = {};

  const splitTopLevelCommas = (expr: string): string[] => {
    const parts: string[] = [];
    let current = '';
    let depth = 0;
    let quote: string | null = null;
    for (let i = 0; i < expr.length; i += 1) {
      const ch = expr[i];
      if (quote) {
        current += ch;
        if (ch === quote && expr[i - 1] !== '\\') quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        current += ch;
      } else if (ch === '(' || ch === '[') {
        depth += 1;
        current += ch;
      } else if (ch === ')' || ch === ']') {
        depth -= 1;
        current += ch;
      } else if (ch === ',' && depth === 0) {
        parts.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) parts.push(current.trim());
    return parts;
  };

  const formatPyValue = (val: unknown): string => {
    if (Array.isArray(val)) return `[${val.map(formatPyValue).join(', ')}]`;
    if (val === true) return 'True';
    if (val === false) return 'False';
    if (val === null || val === undefined) return 'None';
    return String(val);
  };

  const evalExpr = (raw: string): unknown => {
    let expr = raw.trim();
    if (!expr) return '';
    if (
      (expr.startsWith('"') && expr.endsWith('"')) ||
      (expr.startsWith("'") && expr.endsWith("'"))
    ) {
      return expr.slice(1, -1);
    }
    if (expr.startsWith('f"') && expr.endsWith('"')) {
      return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner) => formatPyValue(evalExpr(inner)));
    }
    if (expr === 'True') return true;
    if (expr === 'False') return false;
    if (expr.startsWith('[') && expr.endsWith(']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelCommas(inner).map((item) => evalExpr(item));
    }

    // Handle input(), int(), float(), str(), len(), sum(), max(), min()
    const fnCallMatch = expr.match(/^([a-zA-Z_]\w*)\((.*)\)$/);
    if (fnCallMatch) {
      const [, fnName, argsRaw] = fnCallMatch;
      const args = argsRaw.trim() ? splitTopLevelCommas(argsRaw) : [];
      if (fnName === 'input') {
        const val = inputLines[inputIdx] ?? '';
        inputIdx += 1;
        return val;
      }
      if (fnName === 'int') return Math.trunc(Number(evalExpr(args[0] || '0')));
      if (fnName === 'float') return Number(evalExpr(args[0] || '0'));
      if (fnName === 'str') return formatPyValue(evalExpr(args[0] || ''));
      if (fnName === 'len') {
        const v = evalExpr(args[0] || '[]');
        return Array.isArray(v) || typeof v === 'string' ? v.length : 0;
      }
      if (fnName === 'sum') {
        const v = evalExpr(args[0] || '[]');
        return Array.isArray(v) ? v.reduce((a: number, b) => a + Number(b), 0) : 0;
      }
      if (fnName === 'max') {
        const vals = args.length === 1 && Array.isArray(evalExpr(args[0]))
          ? (evalExpr(args[0]) as number[])
          : args.map((a) => Number(evalExpr(a)));
        return Math.max(...vals);
      }
      if (fnName === 'min') {
        const vals = args.length === 1 && Array.isArray(evalExpr(args[0]))
          ? (evalExpr(args[0]) as number[])
          : args.map((a) => Number(evalExpr(a)));
        return Math.min(...vals);
      }
      if (fnName === 'range') {
        const nums = args.map((a) => Math.trunc(Number(evalExpr(a))));
        const start = nums.length === 1 ? 0 : nums[0];
        const end = nums.length === 1 ? nums[0] : nums[1];
        const step = nums.length >= 3 ? nums[2] : 1;
        const arr: number[] = [];
        if (step > 0) {
          for (let n = start; n < end && arr.length < 500; n += step) arr.push(n);
        }
        return arr;
      }
    }

    // Replace Python keywords and evaluate safely via Function with explicit env
    const jsExpr = expr
      .replace(/\band\b/g, '&&')
      .replace(/\bor\b/g, '||')
      .replace(/\bnot\b/g, '!')
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\/\/(?!=)/g, '/');

    const keys = Object.keys(env);
    const values = Object.values(env);
    try {
      const fn = new Function(...keys, `"use strict"; return (${jsExpr});`);
      return fn(...values);
    } catch {
      if (expr in env) return env[expr];
      throw new Error(`Could not understand: ${expr}`);
    }
  };

  const rawLines = code.replace(/\r/g, '').split('\n');
  const lines = rawLines
    .map((line, i) => ({
      num: i + 1,
      indent: (line.match(/^\s*/) || [''])[0].length,
      text: line.trim(),
    }))
    .filter((l) => l.text && !l.text.startsWith('#'));

  let steps = 0;
  const execBlock = (startIdx: number, minIndent: number): number => {
    let i = startIdx;
    while (i < lines.length) {
      if ((steps += 1) > 800) throw new Error('Program stopped (too many steps).');
      const line = lines[i];
      if (line.indent < minIndent) break;

      if (line.text.startsWith('if ') && line.text.endsWith(':')) {
        let matched = false;
        let cur = i;
        while (cur < lines.length) {
          const branch = lines[cur];
          if (branch.indent !== line.indent) break;
          if (branch.text.startsWith('if ') && branch.text.endsWith(':')) {
            const cond = Boolean(evalExpr(branch.text.slice(3, -1)));
            const bodyStart = cur + 1;
            const bodyIndent = lines[bodyStart]?.indent ?? branch.indent + 4;
            if (cond) {
              matched = true;
              cur = execBlock(bodyStart, bodyIndent);
            } else {
              cur = bodyStart;
              while (cur < lines.length && lines[cur].indent >= bodyIndent) cur += 1;
            }
          } else if (branch.text.startsWith('elif ') && branch.text.endsWith(':')) {
            const bodyStart = cur + 1;
            const bodyIndent = lines[bodyStart]?.indent ?? branch.indent + 4;
            if (!matched && Boolean(evalExpr(branch.text.slice(5, -1)))) {
              matched = true;
              cur = execBlock(bodyStart, bodyIndent);
            } else {
              cur = bodyStart;
              while (cur < lines.length && lines[cur].indent >= bodyIndent) cur += 1;
            }
          } else if (branch.text === 'else:') {
            const bodyStart = cur + 1;
            const bodyIndent = lines[bodyStart]?.indent ?? branch.indent + 4;
            if (!matched) {
              matched = true;
              cur = execBlock(bodyStart, bodyIndent);
            } else {
              cur = bodyStart;
              while (cur < lines.length && lines[cur].indent >= bodyIndent) cur += 1;
            }
            break;
          } else {
            break;
          }
        }
        i = cur;
        continue;
      }

      if (line.text.startsWith('for ') && line.text.endsWith(':')) {
        const m = line.text.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+):$/);
        if (!m) throw new Error(`Line ${line.num}: Invalid for loop.`);
        const [, varName, iterExpr] = m;
        const iterable = evalExpr(iterExpr);
        const bodyStart = i + 1;
        const bodyIndent = lines[bodyStart]?.indent ?? line.indent + 4;
        let nextIdx = bodyStart;
        if (Array.isArray(iterable)) {
          for (const item of iterable) {
            env[varName] = item;
            nextIdx = execBlock(bodyStart, bodyIndent);
          }
        }
        while (nextIdx < lines.length && lines[nextIdx].indent >= bodyIndent) nextIdx += 1;
        i = nextIdx;
        continue;
      }

      if (line.text.startsWith('print(') && line.text.endsWith(')')) {
        const argsRaw = line.text.slice(6, -1);
        const parts = argsRaw.trim() ? splitTopLevelCommas(argsRaw) : [];
        output.push(parts.map((p) => formatPyValue(evalExpr(p))).join(' '));
        i += 1;
        continue;
      }

      const augMatch = line.text.match(/^([a-zA-Z_]\w*)\s*\+=\s*(.+)$/);
      if (augMatch) {
        const [, name, rhs] = augMatch;
        env[name] = Number(env[name] ?? 0) + Number(evalExpr(rhs));
        i += 1;
        continue;
      }

      const assignMatch = line.text.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assignMatch && !line.text.includes('==')) {
        const [, name, rhs] = assignMatch;
        env[name] = evalExpr(rhs);
        i += 1;
        continue;
      }

      evalExpr(line.text);
      i += 1;
    }
    return i;
  };

  try {
    execBlock(0, 0);
    return { stdout: output.join('\n'), stderr: '' };
  } catch (err) {
    return {
      stdout: output.join('\n'),
      stderr: err instanceof Error ? err.message : 'Syntax error.',
    };
  }
}

export function PracticePlaygroundPage({ role }: { role: UserRole }) {
  const isSchool = role === 'SCHOOL_STUDENT';
  const presets = isSchool ? SCHOOL_PYTHON_PRESETS : ADVANCED_PYTHON_PRESETS;
  const [mode, setMode] = useState<'python' | 'sql'>('python');

  // Python state
  const defaultPy = presets[0];
  const [pyCode, setPyCode] = useState(defaultPy.code);
  const [pyStdin, setPyStdin] = useState(defaultPy.stdin);
  const [pyOutput, setPyOutput] = useState('');
  const [pyError, setPyError] = useState('');
  const [pyRunning, setPyRunning] = useState(false);

  // SQL state
  const [sqlText, setSqlText] = useState(SQL_PRESETS[0].sql);
  const [sqlResults, setSqlResults] = useState<SqlResultBlock[]>([]);
  const [sqlError, setSqlError] = useState('');
  const [sqlRunning, setSqlRunning] = useState(false);

  const runPython = async () => {
    setPyRunning(true);
    setPyError('');
    setPyOutput('');
    try {
      const win = window as unknown as {
        loadPyodide?: (opts: { indexURL: string }) => Promise<{
          runPythonAsync: (code: string) => Promise<unknown>;
          globals: { set: (k: string, v: unknown) => void };
        }>;
        __atoaiPyodide?: {
          runPythonAsync: (code: string) => Promise<unknown>;
          globals: { set: (k: string, v: unknown) => void };
        };
      };

      if (!win.__atoaiPyodide) {
        if (!win.loadPyodide) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Pyodide CDN unavailable'));
            document.head.appendChild(script);
          });
        }
        if (win.loadPyodide) {
          win.__atoaiPyodide = await win.loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
          });
        }
      }

      if (win.__atoaiPyodide) {
        const py = win.__atoaiPyodide;
        py.globals.set('__user_code', pyCode);
        py.globals.set('__user_stdin', pyStdin.replace(/\r/g, ''));
        const wrapped = `
import sys, io, builtins
_out = io.StringIO()
_err = io.StringIO()
_lines = __user_stdin.split("\\n")
_idx = [0]
def _custom_input(prompt=""):
    if prompt:
        _out.write(str(prompt))
    val = _lines[_idx[0]] if _idx[0] < len(_lines) else ""
    _idx[0] += 1
    return val
_orig_stdout, _orig_stderr, _orig_input = sys.stdout, sys.stderr, builtins.input
sys.stdout, sys.stderr, builtins.input = _out, _err, _custom_input
try:
    exec(compile(__user_code, "<student_code>", "exec"), {})
except Exception as e:
    import traceback
    _err.write(traceback.format_exc())
finally:
    sys.stdout, sys.stderr, builtins.input = _orig_stdout, _orig_stderr, _orig_input
(_out.getvalue(), _err.getvalue())
`;
        const res = (await py.runPythonAsync(wrapped)) as { toJs?: () => [string, string] };
        const [outStr, errStr] = res?.toJs ? res.toJs() : ['', ''];
        setPyOutput(outStr || '');
        if (errStr) setPyError(errStr);
        return;
      }

      const localResult = runSimplePython(pyCode, pyStdin);
      setPyOutput(localResult.stdout);
      if (localResult.stderr) setPyError(localResult.stderr);
    } catch {
      const localResult = runSimplePython(pyCode, pyStdin);
      setPyOutput(localResult.stdout);
      if (localResult.stderr) setPyError(localResult.stderr);
    } finally {
      setPyRunning(false);
    }
  };

  const runSql = async () => {
    setSqlRunning(true);
    setSqlError('');
    setSqlResults([]);
    try {
      const res = await fetch('/api/sandbox/sql', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: sqlText }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        results?: SqlResultBlock[];
        error?: string;
      };
      if (!data.ok) {
        setSqlError(data.error || 'SQL execution failed.');
      } else {
        setSqlResults(data.results || []);
      }
    } catch {
      setSqlError('SQL sandbox unavailable right now. Please try again.');
    } finally {
      setSqlRunning(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#4A142C]">
            {isSchool ? 'Simple Python & SQL Practice' : 'Coding & SQL Sandbox Lab'}
          </h1>
          <p className="text-sm text-[#5B384A]">
            {isSchool
              ? 'Try easy Python programs and SQL queries right in your browser.'
              : 'Safe in-browser Python runner & SQL practice playground'}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-white border border-[#F3CFD9]">
          <button
            type="button"
            onClick={() => setMode('python')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'python' ? 'bg-[#C2185B] text-white' : 'text-[#4A142C] hover:bg-[#FFF0F5]'
            }`}
          >
            <Code2 className="w-4 h-4" /> Python Lab
          </button>
          <button
            type="button"
            onClick={() => setMode('sql')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'sql' ? 'bg-[#C2185B] text-white' : 'text-[#4A142C] hover:bg-[#FFF0F5]'
            }`}
          >
            <Database className="w-4 h-4" /> SQL Playground
          </button>
        </div>
      </div>

      {mode === 'python' ? (
        <SoftCard className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPyCode(p.code);
                  setPyStdin(p.stdin);
                  setPyOutput('');
                  setPyError('');
                }}
                className="px-3.5 py-1.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] hover:bg-[#FCE7EF] hover:border-[#C2185B] text-xs font-semibold text-[#4A142C] transition"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#4A142C]">Python Editor</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPyCode(defaultPy.code);
                      setPyStdin(defaultPy.stdin);
                      setPyOutput('');
                      setPyError('');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#F2B5CA] text-xs font-semibold text-[#4A142C] hover:bg-[#FFF0F5]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    disabled={pyRunning}
                    onClick={() => void runPython()}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-xs font-bold disabled:opacity-50 transition"
                  >
                    <Play className="w-3.5 h-3.5" /> {pyRunning ? 'Running...' : 'Run Code'}
                  </button>
                </div>
              </div>
              <textarea
                rows={10}
                value={pyCode}
                onChange={(e) => setPyCode(e.target.value)}
                spellCheck={false}
                className="w-full p-4 rounded-2xl bg-[#2D1220] text-[#FFF7F9] font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
              />
              <div>
                <label className="block text-xs font-semibold text-[#5B384A] mb-1">
                  Program Inputs (one per line for <code>input()</code> calls):
                </label>
                <textarea
                  rows={2}
                  value={pyStdin}
                  onChange={(e) => setPyStdin(e.target.value)}
                  placeholder="Optional input lines..."
                  className="w-full p-2.5 rounded-xl border border-[#F2B5CA] bg-[#FFF7F9] font-mono text-xs text-[#4A142C]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-[#4A142C] flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-[#C2185B]" /> Output Console
              </div>
              <div className="min-h-[240px] p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] font-mono text-xs space-y-2">
                {pyOutput && <pre className="whitespace-pre-wrap text-[#4A142C]">{pyOutput}</pre>}
                {pyError && <pre className="whitespace-pre-wrap text-[#DC2626]">{pyError}</pre>}
                {!pyOutput && !pyError && (
                  <span className="text-[#9D5673]">Click "Run Code" to see live output here.</span>
                )}
              </div>
            </div>
          </div>
        </SoftCard>
      ) : (
        <SoftCard className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {SQL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSqlText(p.sql);
                    setSqlResults([]);
                    setSqlError('');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] hover:bg-[#FCE7EF] hover:border-[#C2185B] text-xs font-semibold text-[#4A142C] transition"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#7A5466]">
              Pre-loaded tables: <code>books</code>, <code>students</code>
            </span>
          </div>

          <div className="space-y-3">
            <textarea
              rows={6}
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              spellCheck={false}
              className="w-full p-4 rounded-2xl bg-[#2D1220] text-[#FFF7F9] font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSqlText(SQL_PRESETS[0].sql);
                  setSqlResults([]);
                  setSqlError('');
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#F2B5CA] text-xs font-semibold text-[#4A142C] hover:bg-[#FFF0F5]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                disabled={sqlRunning}
                onClick={() => void runSql()}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-xs font-bold disabled:opacity-50 transition"
              >
                <Play className="w-3.5 h-3.5" /> {sqlRunning ? 'Executing...' : 'Run SQL'}
              </button>
            </div>
          </div>

          {sqlError && (
            <div className="p-3.5 rounded-xl bg-[#FEE2E2] text-[#DC2626] text-xs font-mono">
              SQL Error: {sqlError}
            </div>
          )}

          {sqlResults.map((block, idx) => (
            <div key={idx} className="space-y-2 border border-[#F3CFD9] rounded-2xl p-3 bg-[#FFF7F9]">
              <code className="block text-[11px] text-[#BE185D] font-semibold">{block.sql};</code>
              {block.type === 'exec' ? (
                <div className="text-xs font-semibold text-[#0D9488]">{block.message}</div>
              ) : block.rows && block.rows.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-[#F3CFD9]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FFF0F5] text-[#4A142C]">
                      <tr>
                        {(block.columns || []).map((col) => (
                          <th key={col} className="py-2 px-3 font-bold">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F7DCE6] bg-white">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {(block.columns || []).map((col) => (
                            <td key={col} className="py-2 px-3 text-[#4A142C]">
                              {String(row[col] ?? 'NULL')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-xs text-[#7A5466]">0 rows returned.</div>
              )}
            </div>
          ))}
        </SoftCard>
      )}
    </div>
  );
}
