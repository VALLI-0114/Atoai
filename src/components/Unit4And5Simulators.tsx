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
  const [trained, setTrained] = useState(false);
  const [testFruit, setTestFruit] = useState<'red_round' | 'yellow_long' | 'green_round'>('red_round');

  const prediction =
    testFruit === 'yellow_long'
      ? { label: 'Banana 🍌', conf: '95%', note: 'Yellow + Long shape matches Banana examples.' }
      : testFruit === 'red_round'
        ? { label: 'Apple 🍎', conf: '97%', note: 'Red + Round shape matches Apple examples.' }
        : { label: 'Apple 🍎', conf: '74%', note: 'Round shape matches Apple, lower confidence (unseen colour).' };

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
            Unit 4 Live Simulation · Machine Learning
          </span>
          <h3 className="text-lg font-extrabold text-[#1D2D35]">
            Fruit Classifier: Features → Model → Prediction
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setTrained(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
        >
          <Brain className="w-4 h-4" /> {trained ? '✓ Model Trained' : '1. Train ML Model'}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#1D2D35]">2. Pick a New Test Fruit (Features):</div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'red_round', label: '🔴 Red & Round' },
              { id: 'yellow_long', label: '🟡 Yellow & Long' },
              { id: 'green_round', label: '🟢 Green & Round' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTestFruit(f.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  testFruit === f.id
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-rose-200 text-[#1D2D35]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-rose-200 space-y-1.5">
          <div className="text-[11px] font-bold uppercase text-rose-600">Model Prediction</div>
          {trained ? (
            <>
              <div className="text-xl font-black text-[#1D2D35]">
                {prediction.label} · <span className="text-emerald-600">{prediction.conf}</span>
              </div>
              <div className="text-xs text-[#4B5563]">{prediction.note}</div>
            </>
          ) : (
            <div className="text-xs text-[#6B7280]">
              Click <strong>1. Train ML Model</strong> first so the model learns from examples!
            </div>
          )}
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

      <div className="p-3.5 rounded-2xl bg-white border border-rose-200 text-xs space-y-1.5">
        <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
          SQL Output Preview
        </div>
        {stage === 'create' && (
          <div className="font-mono text-[#1D2D35]">
            Table <strong>students</strong> created with columns: <code>id (INT)</code>,{' '}
            <code>name (VARCHAR)</code>, <code>marks (INT)</code>. (0 rows)
          </div>
        )}
        {stage === 'insert' && (
          <div className="font-mono text-[#1D2D35]">
            2 rows inserted: (1, Asha, 92) and (2, Divya, 78).
          </div>
        )}
        {stage === 'select' && (
          <div className="font-mono text-[#1D2D35]">
            Result (1 row where marks &gt;= 80): <strong>Asha — 92</strong>
          </div>
        )}
        {stage === 'csv' && (
          <pre className="font-mono text-[11px] text-[#1D2D35] bg-rose-50/50 p-2 rounded-lg">
            {`id,name,marks\n1,Asha,92\n2,Divya,78`}
          </pre>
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
