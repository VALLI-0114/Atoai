import { useState } from 'react';
import { Brain, Database, Play, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * Interactive Unit 4 Activities:
 * Activity 7: No-Code Image/Leaf Classifier (collect samples & test).
 * Activity 8: Accuracy & Overfitting checker.
 */
export function Unit4InteractiveActivities() {
  const [healthyCount, setHealthyCount] = useState(5);
  const [diseasedCount, setDiseasedCount] = useState(5);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [correct, setCorrect] = useState(45);
  const total = 50;
  const accuracy = Math.round((correct / total) * 100);

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <h3 className="text-sm font-extrabold text-[#4A142C]">
          Activity 7 — No-Code Leaf Classifier
        </h3>
        <p className="text-[11px] text-[#5B384A]">
          Collect balanced training samples for Healthy vs Diseased leaves, then test!
        </p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-white border border-[#F5C6D6] text-center space-y-1">
            <div className="font-bold text-emerald-700">Healthy Samples: {healthyCount}</div>
            <button
              type="button"
              onClick={() => setHealthyCount((c) => c + 1)}
              className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-[11px]"
            >
              + Add Sample
            </button>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-[#F5C6D6] text-center space-y-1">
            <div className="font-bold text-rose-700">Diseased Samples: {diseasedCount}</div>
            <button
              type="button"
              onClick={() => setDiseasedCount((c) => c + 1)}
              className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 font-bold text-[11px]"
            >
              + Add Sample
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            setTestResult(
              Math.abs(healthyCount - diseasedCount) <= 2
                ? 'Balanced dataset! Model confidence: 94% on unseen leaf.'
                : 'Unbalanced dataset! Add more samples to the smaller class for fair predictions.',
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E15B64] text-white text-xs font-bold"
        >
          <Play className="w-3.5 h-3.5" /> Train &amp; Test Model
        </button>
        {testResult && (
          <div className="p-2.5 rounded-xl bg-white border border-[#F5C6D6] text-xs font-semibold text-[#1D2D35]">
            {testResult}
          </div>
        )}
      </div>

      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <h3 className="text-sm font-extrabold text-[#4A142C]">
          Activity 8 — Evaluate Accuracy ({correct}/{total})
        </h3>
        <p className="text-[11px] text-[#5B384A]">
          Slide to see how correct predictions affect Accuracy % on the Test Set.
        </p>
        <input
          type="range"
          min={10}
          max={50}
          value={correct}
          onChange={(e) => setCorrect(Number(e.target.value))}
          className="w-full accent-rose-600"
        />
        <div className="p-3 rounded-xl bg-white border border-[#F5C6D6] flex items-center justify-between">
          <span className="text-xs font-bold text-[#4A142C]">Test Accuracy:</span>
          <span className="text-lg font-black text-[#E15B64]">{accuracy}%</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Unit 4 Simulation: ML Model Training & Evaluation
 */
export function Unit4Simulator() {
  const [algo, setAlgo] = useState<'supervised' | 'unsupervised' | 'reinforcement'>('supervised');
  const [samples, setSamples] = useState(40);
  const estAcc = Math.min(96, Math.round(62 + (samples / 100) * 34));

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
            Unit 4 Live Simulation · Machine Learning
          </span>
          <h3 className="text-lg font-extrabold text-[#1D2D35]">
            ML Learning &amp; Accuracy Explorer
          </h3>
        </div>
        <div className="flex gap-1.5">
          {(['supervised', 'unsupervised', 'reinforcement'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setAlgo(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize ${
                algo === k
                  ? 'bg-rose-600 text-white'
                  : 'bg-white border border-rose-200 text-[#1D2D35]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <div className="space-y-3">
          <label className="block text-xs font-bold text-[#1D2D35]">
            Training Examples: <span className="text-rose-600">{samples} samples</span>
          </label>
          <input
            type="range"
            min={10}
            max={100}
            value={samples}
            onChange={(e) => setSamples(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
          <p className="text-xs text-[#4B5563]">
            {algo === 'supervised'
              ? 'Supervised Learning uses labelled examples (Features → Label) to classify or predict.'
              : algo === 'unsupervised'
                ? 'Unsupervised Learning discovers natural clusters in unlabelled data.'
                : 'Reinforcement Learning learns through trial, reward, and penalty.'}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-rose-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-600">
            <Brain className="w-4 h-4" /> Simulated Model Evaluation
          </div>
          <div className="text-2xl font-black text-[#1D2D35]">{estAcc}% Accuracy</div>
          <div className="text-xs text-emerald-700 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-4 h-4" /> Tested on unseen Test Set
          </div>
        </div>
      </div>
    </div>
  );
}

const SAMPLE_STUDENTS = [
  { id: 1, name: 'Asha', className: '8th', marks: 92 },
  { id: 2, name: 'Divya', className: '8th', marks: 78 },
  { id: 3, name: 'Kiran', className: '9th', marks: 88 },
  { id: 4, name: 'Priya', className: '9th', marks: 95 },
];

/**
 * Interactive Unit 5 Activities: Live SQL Query Runner
 */
export function Unit5InteractiveActivities() {
  const [queryType, setQueryType] = useState<'all' | 'where' | 'avg' | 'top'>('all');

  const filtered =
    queryType === 'where'
      ? SAMPLE_STUDENTS.filter((s) => s.marks >= 85)
      : queryType === 'top'
        ? [...SAMPLE_STUDENTS].sort((a, b) => b.marks - a.marks).slice(0, 2)
        : SAMPLE_STUDENTS;

  const avgMarks = (
    SAMPLE_STUDENTS.reduce((a, b) => a + b.marks, 0) / SAMPLE_STUDENTS.length
  ).toFixed(1);

  return (
    <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-[#4A142C]">
            Activities 9 &amp; 10 — Live SQL Query Lab
          </h3>
          <p className="text-[11px] text-[#5B384A]">
            Click a SQL query to run it on the <code>students</code> table!
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'SELECT *' },
            { id: 'where', label: 'WHERE marks >= 85' },
            { id: 'top', label: 'ORDER BY DESC LIMIT 2' },
            { id: 'avg', label: 'SELECT AVG(marks)' },
          ].map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setQueryType(q.id as any)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold ${
                queryType === q.id
                  ? 'bg-[#E15B64] text-white'
                  : 'bg-white border border-[#F5C6D6] text-[#1D2D35]'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {queryType === 'avg' ? (
        <div className="p-3 rounded-xl bg-white border border-[#F5C6D6] font-mono text-xs font-bold text-[#1D2D35]">
          AVG(marks) = <span className="text-[#E15B64]">{avgMarks}</span> | COUNT(*) = 4
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden border border-[#F5C6D6] bg-white text-xs">
          <div className="grid grid-cols-4 bg-[#FFE4E6] font-bold text-[#4A142C] px-3 py-1.5">
            <span>id</span>
            <span>name</span>
            <span>class</span>
            <span>marks</span>
          </div>
          {filtered.map((s) => (
            <div key={s.id} className="grid grid-cols-4 px-3 py-1.5 border-t border-[#F3CFD9]">
              <span>{s.id}</span>
              <span className="font-semibold">{s.name}</span>
              <span>{s.className}</span>
              <span className="font-bold text-[#E15B64]">{s.marks}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Unit 5 Simulation: SQL Pipeline (CREATE -> INSERT -> SELECT -> CSV)
 */
export function Unit5Simulator() {
  const [stage, setStage] = useState<'create' | 'insert' | 'select' | 'csv'>('create');

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
            Unit 5 Live Simulation · SQL &amp; Databases
          </span>
          <h3 className="text-lg font-extrabold text-[#1D2D35]">
            Database to AI Pipeline
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['create', 'insert', 'select', 'csv'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase ${
                stage === s
                  ? 'bg-rose-600 text-white'
                  : 'bg-white border border-rose-200 text-[#1D2D35]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#1D2D35] text-emerald-300 font-mono text-xs space-y-1">
        {stage === 'create' && (
          <div>CREATE TABLE students (id INT PRIMARY KEY, name VARCHAR(50), marks INT);</div>
        )}
        {stage === 'insert' && (
          <div>INSERT INTO students VALUES (1, "Asha", 92), (2, "Divya", 78);</div>
        )}
        {stage === 'select' && (
          <div>SELECT name, marks FROM students WHERE marks &gt;= 80 ORDER BY marks DESC;</div>
        )}
        {stage === 'csv' && (
          <div>-- Exported clean students.csv (ready for Machine Learning!)</div>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-[#4B5563]">
        <Database className="w-4 h-4 text-rose-500" />
        <Sparkles className="w-4 h-4 text-rose-500" />
        <span>SQL stores, cleans, and summarises data before exporting CSV for AI models.</span>
      </div>
    </div>
  );
}
