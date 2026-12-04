import React, { useState } from 'react';
import { Code2, Database, Play, RotateCcw, Terminal } from 'lucide-react';
import { SoftCard } from '../components/Common';
import type { UserRole } from '../types/models';

const PYTHON_PRESETS = [
  {
    id: 'profile',
    label: 'Unit 3 · Profile & Input',
    code: `# Activity 5: Profile Maker\nname = input("Enter name: ")\ngrade = input("Class: ")\nprint("Hello", name, "- Welcome to A to AI", grade)`,
    stdin: 'Aarav\nClass 9\n',
  },
  {
    id: 'smartfan',
    label: 'Unit 3 · Smart Fan (if/else)',
    code: `# Activity 6: Smart Fan Helper\ntemp = int(input("Room temp (C): "))\nif temp >= 32:\n    print("Fan Speed: HIGH")\nelif temp >= 25:\n    print("Fan Speed: MEDIUM")\nelse:\n    print("Fan Speed: OFF")`,
    stdin: '34\n',
  },
  {
    id: 'lists',
    label: 'Unit 3 · Lists & Loops Average',
    code: `marks = [82, 91, 76, 95, 88]\ntotal = 0\nfor m in marks:\n    total += m\nprint("Marks:", marks)\nprint("Highest:", max(marks))\nprint("Average:", total / len(marks))`,
    stdin: '',
  },
  {
    id: 'uni_dsa',
    label: 'Uni · Binary Search (DSA)',
    code: `def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nnums = [12, 24, 35, 48, 61, 79, 92]\nprint("Index of 61:", binary_search(nums, 61))`,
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

export function PracticePlaygroundPage({ role }: { role: UserRole }) {
  const [mode, setMode] = useState<'python' | 'sql'>('python');

  // Python state
  const defaultPy = role === 'UNIVERSITY_STUDENT' ? PYTHON_PRESETS[3] : PYTHON_PRESETS[0];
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
      const res = await fetch('/api/sandbox/python', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: pyCode, stdin: pyStdin }),
      });
      const data = (await res.json()) as { ok?: boolean; stdout?: string; stderr?: string };
      setPyOutput(data.stdout || '');
      if (!data.ok || data.stderr) setPyError(data.stderr || 'Execution failed.');
    } catch {
      setPyError('Backend sandbox server unavailable. Run npm run server to execute Python.');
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
      setSqlError('Backend SQL sandbox unavailable. Run npm run server to execute SQL.');
    } finally {
      setSqlRunning(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D2D35]">Coding & SQL Sandbox Lab</h1>
          <p className="text-sm text-[#4B5563]">
            Safe isolated Python runtime (2.5s cap) & in-memory SQL practice playground
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-white border border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => setMode('python')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'python' ? 'bg-[#F28B82] text-white' : 'text-[#4B5563]'
            }`}
          >
            <Code2 className="w-4 h-4" /> Python Sandbox
          </button>
          <button
            type="button"
            onClick={() => setMode('sql')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'sql' ? 'bg-[#F28B82] text-white' : 'text-[#4B5563]'
            }`}
          >
            <Database className="w-4 h-4" /> SQL Playground
          </button>
        </div>
      </div>

      {mode === 'python' ? (
        <SoftCard className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {PYTHON_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPyCode(p.code);
                  setPyStdin(p.stdin);
                  setPyOutput('');
                  setPyError('');
                }}
                className="px-3 py-1.5 rounded-full bg-[#F5F6F8] border border-[#E5E7EB] hover:border-[#F28B82] text-xs font-semibold text-[#1D2D35]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1D2D35]">Python Editor</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPyCode(defaultPy.code);
                      setPyStdin(defaultPy.stdin);
                      setPyOutput('');
                      setPyError('');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#4B5563]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    disabled={pyRunning}
                    onClick={() => void runPython()}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" /> {pyRunning ? 'Running...' : 'Run Code'}
                  </button>
                </div>
              </div>
              <textarea
                rows={12}
                value={pyCode}
                onChange={(e) => setPyCode(e.target.value)}
                spellCheck={false}
                className="w-full p-4 rounded-2xl bg-[#1D2D35] text-[#F8FAFC] font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#F28B82]"
              />
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1">
                  Program Inputs (one per line for <code>input()</code> calls):
                </label>
                <textarea
                  rows={2}
                  value={pyStdin}
                  onChange={(e) => setPyStdin(e.target.value)}
                  placeholder="Optional stdin lines..."
                  className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] font-mono text-xs text-[#1D2D35]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-[#1D2D35] flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-[#F28B82]" /> Output Console
              </div>
              <div className="min-h-[260px] p-4 rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] font-mono text-xs space-y-2">
                {pyOutput && <pre className="whitespace-pre-wrap text-[#1D2D35]">{pyOutput}</pre>}
                {pyError && <pre className="whitespace-pre-wrap text-[#DC2626]">{pyError}</pre>}
                {!pyOutput && !pyError && (
                  <span className="text-[#9CA3AF]">Click "Run Code" to see live output here.</span>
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
                  className="px-3 py-1.5 rounded-full bg-[#F5F6F8] border border-[#E5E7EB] hover:border-[#F28B82] text-xs font-semibold text-[#1D2D35]"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#6B7280]">
              Pre-loaded tables: <code>books</code>, <code>students</code>
            </span>
          </div>

          <div className="space-y-3">
            <textarea
              rows={6}
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              spellCheck={false}
              className="w-full p-4 rounded-2xl bg-[#1D2D35] text-[#F8FAFC] font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#F28B82]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSqlText(SQL_PRESETS[0].sql);
                  setSqlResults([]);
                  setSqlError('');
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#4B5563]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                disabled={sqlRunning}
                onClick={() => void runSql()}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold disabled:opacity-50"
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
            <div key={idx} className="space-y-2 border border-[#E5E7EB] rounded-2xl p-3 bg-[#FAFAFC]">
              <code className="block text-[11px] text-[#E15B64] font-semibold">{block.sql};</code>
              {block.type === 'exec' ? (
                <div className="text-xs font-semibold text-[#0D9488]">{block.message}</div>
              ) : block.rows && block.rows.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FFF0F1] text-[#1D2D35]">
                      <tr>
                        {(block.columns || []).map((col) => (
                          <th key={col} className="py-2 px-3 font-bold">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] bg-white">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {(block.columns || []).map((col) => (
                            <td key={col} className="py-2 px-3 text-[#1D2D35]">
                              {String(row[col] ?? 'NULL')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-xs text-[#6B7280]">0 rows returned.</div>
              )}
            </div>
          ))}
        </SoftCard>
      )}
    </div>
  );
}
