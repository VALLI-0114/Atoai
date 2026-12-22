import { useState } from 'react';
import { Brain, Database, Play, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * Interactive Unit 4 Activities:
 * Activity 7: No-Code Image/Leaf Classifier (collect samples & test).
 * Activity 8: Accuracy & Overfitting checker.
 */
export function Unit4InteractiveActivities() {
  const [mlChoices, setMlChoices] = useState<Record<string, string>>({});
  const [diagChoices, setDiagChoices] = useState<Record<string, string>>({});

  const mlItems = [
    { id: 'spam', text: 'Email Spam Filter (labelled Spam / Not Spam)', ans: 'Supervised' },
    { id: 'cluster', text: 'Grouping shoppers with similar habits (no labels)', ans: 'Unsupervised' },
    { id: 'game', text: 'Robot learning to walk by reward & penalty', ans: 'Reinforcement' },
  ];

  const diagItems = [
    {
      id: 'overfit',
      text: '100% on training photos, but only 45% on new test photos',
      ans: 'Overfitting',
      opts: ['Overfitting', 'Good Model'],
    },
    {
      id: 'bias',
      text: 'Trained only on sunny-day road photos, fails in rain',
      ans: 'Missing / Unfair Data',
      opts: ['Missing / Unfair Data', 'Perfect Data'],
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <h3 className="text-sm font-extrabold text-[#4A142C]">
          Activity 7 — Match the Kind of Machine Learning
        </h3>
        <div className="space-y-2.5">
          {mlItems.map((item) => {
            const picked = mlChoices[item.id];
            return (
              <div key={item.id} className="p-3 rounded-xl bg-white border border-[#F5C6D6] space-y-2">
                <div className="text-xs font-bold text-[#1D2D35]">{item.text}</div>
                <div className="flex flex-wrap gap-1.5">
                  {(['Supervised', 'Unsupervised', 'Reinforcement'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMlChoices((p) => ({ ...p, [item.id]: opt }))}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        picked === opt
                          ? picked === item.ans
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600'
                          : 'bg-[#FFF7F9] border-[#F3CFD9] text-[#1D2D35]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-3">
        <h3 className="text-sm font-extrabold text-[#4A142C]">
          Activity 8 — Spot Overfitting &amp; Data Problems
        </h3>
        <div className="space-y-2.5">
          {diagItems.map((item) => {
            const picked = diagChoices[item.id];
            return (
              <div key={item.id} className="p-3 rounded-xl bg-white border border-[#F5C6D6] space-y-2">
                <div className="text-xs font-bold text-[#1D2D35]">{item.text}</div>
                <div className="flex flex-wrap gap-1.5">
                  {item.opts.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDiagChoices((p) => ({ ...p, [item.id]: opt }))}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        picked === opt
                          ? picked === item.ans
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600'
                          : 'bg-[#FFF7F9] border-[#F3CFD9] text-[#1D2D35]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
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
