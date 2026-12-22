import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface RoadData {
  id: 'A' | 'B' | 'C' | 'D';
  name: string;
  vehicles: number;
  waitSec: number;
  density: 'High' | 'Medium' | 'Low';
  color: string;
}

const SIM_ROADS: RoadData[] = [
  { id: 'A', name: 'Road A (Main Market)', vehicles: 25, waitSec: 80, density: 'High', color: '#EF4444' },
  { id: 'B', name: 'Road B (School Lane)', vehicles: 8, waitSec: 25, density: 'Low', color: '#10B981' },
  { id: 'C', name: 'Road C (Bus Stand)', vehicles: 18, waitSec: 60, density: 'Medium', color: '#F59E0B' },
  { id: 'D', name: 'Road D (Park Road)', vehicles: 5, waitSec: 15, density: 'Low', color: '#10B981' },
];

const MISSIONS = [
  'Welcome',
  '1. Problem',
  '2. Data',
  '3. Explore',
  '4. AI Brain',
  '5. Control',
  '6. Evaluate',
  '7. Deploy',
  '8. Ethics',
  '9. Challenge',
];

export function SmartTrafficSimulator({ onComplete }: { onComplete?: () => void }) {
  const [mission, setMission] = useState(0);
  const [muted, setMuted] = useState(false);

  // Mission 1 quiz
  const [m1Choice, setM1Choice] = useState<number | null>(null);
  // Mission 3 GIGO toggle
  const [clearCam, setClearCam] = useState(true);
  // Mission 5 live junction
  const [greenRoad, setGreenRoad] = useState<'A' | 'B' | 'C' | 'D'>('B');
  const [aiScanning, setAiScanning] = useState(false);
  const [aiDecision, setAiDecision] = useState<string | null>(null);
  const [carOffset, setCarOffset] = useState(0);
  // Mission 9 final challenge
  const [challengePick, setChallengePick] = useState<'A' | 'B' | 'C' | 'D' | null>(null);

  useEffect(() => {
    const t = window.setInterval(() => {
      setCarOffset((p) => (p + 1) % 100);
    }, 90);
    return () => window.clearInterval(t);
  }, []);

  const playTone = (freq: number) => {
    if (muted || typeof window === 'undefined') return;
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {
      // ignore audio context restrictions
    }
  };

  const runAiControl = () => {
    setAiScanning(true);
    setAiDecision(null);
    playTone(520);
    window.setTimeout(() => {
      setAiScanning(false);
      setGreenRoad('A');
      setAiDecision('Road A has the highest traffic density (25 vehicles) and waiting time (80s). Give Road A priority!');
      playTone(760);
    }, 1100);
  };

  return (
    <div className="rounded-3xl border-2 border-[#F2B5CA] bg-gradient-to-br from-[#FFF7F9] via-[#FFF0F5] to-[#E0F2FE] p-4 sm:p-6 space-y-5 shadow-md">
      {/* Top Game Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C2185B] to-[#7C3AED] text-white flex items-center justify-center shadow-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C2185B]">
              Unit 1 Live Simulation · AI Project Cycle
            </div>
            <h2 className="font-kibco-serif text-lg sm:text-xl font-black text-[#4A142C]">
              SMART TRAFFIC AI — Become a Traffic Controller!
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="p-2 rounded-xl bg-white border border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]"
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setMission(0);
              setM1Choice(null);
              setAiDecision(null);
              setChallengePick(null);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#F2B5CA] text-xs font-bold text-[#4A142C] hover:bg-[#FCE7EF]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Replay
          </button>
        </div>
      </div>

      {/* Mission Stepper */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {MISSIONS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setMission(idx)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition ${
              mission === idx
                ? 'bg-[#C2185B] border-[#C2185B] text-white shadow-xs'
                : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* MISSION 0: WELCOME */}
      {mission === 0 && (
        <div className="rounded-2xl bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#DCFCE7] border border-[#93C5FD] p-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0369A1] text-xs font-extrabold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" /> Meet T-Rex (Traffic Robot Explorer)
          </div>
          <h3 className="font-kibco-serif text-2xl sm:text-3xl font-black text-[#1E3A8A]">
            WELCOME TO SMART CITY!
          </h3>
          <p className="text-sm text-[#1E40AF] max-w-xl mx-auto font-medium">
            Can you help our AI robot control traffic and reduce traffic jams across the 4-way city intersection?
          </p>
          {/* Animated miniature road preview */}
          <div className="relative h-24 max-w-lg mx-auto rounded-2xl bg-[#334155] overflow-hidden border-2 border-[#64748B] flex items-center">
            <div className="w-full border-t-2 border-dashed border-yellow-300" />
            <div
              className="absolute top-3 px-2.5 py-1 rounded-lg bg-[#EF4444] text-white text-xs font-bold shadow"
              style={{ left: `${carOffset}%` }}
            >
              🚗 Car
            </div>
            <div
              className="absolute bottom-3 px-2.5 py-1 rounded-lg bg-[#F59E0B] text-white text-xs font-bold shadow"
              style={{ left: `${(carOffset + 45) % 90}%` }}
            >
              🚌 Bus
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playTone(620);
              setMission(1);
            }}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 text-white font-black text-sm shadow-lg transition"
          >
            <Play className="w-4 h-4 fill-current" /> START MISSION
          </button>
        </div>
      )}

      {/* MISSION 1: THE PROBLEM */}
      {mission === 1 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
            Mission 1 — The Traffic Problem (AI vs Automation)
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-1.5">
              <div className="text-xs font-extrabold text-[#DC2626]">Automation (Fixed Timer)</div>
              <p className="text-xs text-[#4A142C]">
                Gives every road the exact same 60 seconds, even when Road A has 25 vehicles and Road D has only 5!
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1.5">
              <div className="text-xs font-extrabold text-[#059669]">AI (Learns &amp; Decides)</div>
              <p className="text-xs text-[#4A142C]">
                Watches real-time traffic and gives longer green lights to the busiest road.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-2.5">
            <div className="text-xs font-bold text-[#4A142C]">
              Quick Check: What should the smart traffic system observe?
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {['Number of vehicles', 'Traffic density', 'Waiting time', 'All of the above'].map(
                (opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setM1Choice(i);
                      playTone(i === 3 ? 740 : 320);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border text-left transition ${
                      m1Choice === i
                        ? i === 3
                          ? 'bg-[#CCFBF1] border-[#0D9488] text-[#0D9488]'
                          : 'bg-[#FEE2E2] border-[#DC2626] text-[#DC2626]'
                        : 'bg-white border-[#F2B5CA] text-[#4A142C]'
                    }`}
                  >
                    {opt}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* MISSION 2: DATA ACQUISITION */}
      {mission === 2 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C] flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#C2185B]" /> Mission 2 — Data Acquisition (Simulated Sensors)
            </h3>
            <span className="px-2.5 py-1 rounded-full bg-[#FFF0F5] text-[#C2185B] text-[11px] font-bold">
              Simulated Data
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#5B384A]">
            AI needs data to understand what is happening around it. Smart cameras count vehicles, pedestrians, and waiting time.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SIM_ROADS.map((r) => (
              <div key={r.id} className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F2B5CA] text-center">
                <div className="text-xs font-bold text-[#5B384A]">{r.name}</div>
                <div className="text-2xl font-black text-[#C2185B] mt-1">{r.vehicles}</div>
                <div className="text-[11px] text-[#7A5466]">vehicles · {r.waitSec}s wait</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MISSION 3: DATA EXPLORATION & GIGO */}
      {mission === 3 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
            Mission 3 — Data Exploration &amp; Garbage In, Garbage Out
          </h3>
          <div className="space-y-2.5">
            {SIM_ROADS.map((r) => (
              <div key={r.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#4A142C]">
                  <span>{r.name}</span>
                  <span>{r.vehicles} vehicles ({r.density})</span>
                </div>
                <div className="h-3 rounded-full bg-[#FCE7EF] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(r.vehicles / 25) * 100}%`, backgroundColor: r.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F2B5CA] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-[#C2185B]">
                Garbage In, Garbage Out: {clearCam ? 'Clear Camera Image' : 'Blurry Camera Image'}
              </div>
              <p className="text-xs text-[#5B384A]">
                {clearCam
                  ? 'Clear data → AI accurately counts 25 vehicles on Road A.'
                  : 'Blurry/bad data → AI miscounts only 12 vehicles and gives wrong signal!'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setClearCam((c) => !c)}
              className="px-4 py-2 rounded-xl bg-[#C2185B] text-white text-xs font-bold shrink-0"
            >
              Switch to {clearCam ? 'Blurry' : 'Clear'} Camera
            </button>
          </div>
        </div>
      )}

      {/* MISSION 4: MODELLING */}
      {mission === 4 && (
        <div className="rounded-2xl bg-gradient-to-r from-[#EEF2FF] via-[#FCE7EF] to-[#ECFDF5] border border-[#F2B5CA] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#C2185B]" /> Mission 4 — AI Brain (Modelling)
          </h3>
          <div className="grid sm:grid-cols-3 gap-3 items-center text-center">
            <div className="p-4 rounded-2xl bg-white border border-[#F2B5CA]">
              <div className="text-xs font-extrabold text-[#C2185B]">INPUT</div>
              <p className="text-xs text-[#4A142C] mt-1">Traffic images + Vehicle count + Waiting time</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#C2185B] text-white shadow-md">
              <div className="text-xs font-extrabold">AI MODEL</div>
              <p className="text-xs mt-1">Learns traffic patterns (Machine Learning + Computer Vision)</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#F2B5CA]">
              <div className="text-xs font-extrabold text-[#059669]">PREDICTION</div>
              <p className="text-xs text-[#4A142C] mt-1">Road A needs green light priority!</p>
            </div>
          </div>
        </div>
      )}

      {/* MISSION 5: INTERACTIVE SMART TRAFFIC CONTROL */}
      {mission === 5 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
                Mission 5 — Interactive Smart Traffic Control
              </h3>
              <p className="text-xs text-[#5B384A]">
                Click a road to switch its signal, or click &ldquo;LET AI CONTROL TRAFFIC&rdquo;.
              </p>
            </div>
            <button
              type="button"
              onClick={runAiControl}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C2185B] to-[#7C3AED] text-white text-xs font-black shadow-md hover:opacity-95 transition"
            >
              {aiScanning ? 'AI Scanning Roads...' : 'LET AI CONTROL TRAFFIC'}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SIM_ROADS.map((r) => {
              const isGreen = greenRoad === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setGreenRoad(r.id);
                    playTone(580);
                  }}
                  className={`p-4 rounded-2xl border-2 text-left transition space-y-2 ${
                    isGreen
                      ? 'bg-[#ECFDF5] border-[#10B981] shadow-md'
                      : 'bg-[#FFF7F9] border-[#F2B5CA] hover:border-[#C2185B]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#4A142C]">{r.name}</span>
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        isGreen ? 'bg-[#10B981] animate-pulse' : 'bg-[#EF4444]'
                      }`}
                    />
                  </div>
                  <div className="text-xs text-[#5B384A]">
                    {r.vehicles} vehicles · {r.waitSec}s wait
                  </div>
                  <div className={`text-[11px] font-extrabold ${isGreen ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
                    {isGreen ? 'GREEN — Traffic Moving' : 'RED — Waiting'}
                  </div>
                </button>
              );
            })}
          </div>

          {aiDecision && (
            <div className="p-4 rounded-2xl bg-[#CCFBF1] border border-[#99F6E4] text-[#0D9488] text-xs sm:text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>AI DECISION: {aiDecision}</span>
            </div>
          )}
          <p className="text-[11px] text-[#7A5466]">
            Disclaimer: Simplified educational simulation, not a real-world traffic controller.
          </p>
        </div>
      )}

      {/* MISSION 6: EVALUATION */}
      {mission === 6 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
            Mission 6 — Evaluation (Simulated Before vs After AI)
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-1">
              <div className="text-xs font-extrabold text-[#DC2626]">BEFORE AI (Fixed Timer)</div>
              <div className="text-xl font-black text-[#4A142C]">Avg Wait: 80 sec</div>
              <div className="text-xs text-[#5B384A]">Max Queue: 25 cars · Uneven flow</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
              <div className="text-xs font-extrabold text-[#059669]">AFTER AI (Smart &amp; Adaptive)</div>
              <div className="text-xl font-black text-[#4A142C]">Avg Wait: 32 sec</div>
              <div className="text-xs text-[#5B384A]">Max Queue: 12 cars · Balanced flow</div>
            </div>
          </div>
        </div>
      )}

      {/* MISSION 7: DEPLOYMENT */}
      {mission === 7 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-3">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
            Mission 7 — Deployment in the City
          </h3>
          <p className="text-xs sm:text-sm text-[#5B384A]">
            After testing, the Smart Traffic AI connects city cameras, road sensors, and intersections to a central dashboard—with **Human-in-the-Loop** traffic engineers supervising important decisions.
          </p>
        </div>
      )}

      {/* MISSION 8: RESPONSIBLE AI */}
      {mission === 8 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C2185B]" /> Mission 8 — Responsible AI
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { title: '1. Privacy', desc: 'Cameras must respect people’s privacy and not store personal faces.' },
              { title: '2. Bias & Fairness', desc: 'Do not unfairly prioritise one road without a valid traffic reason.' },
              { title: '3. Safety', desc: 'Traffic signals must follow safe rules—never conflicting green lights.' },
              { title: '4. Human Control', desc: 'Human operators must be able to supervise and override the AI.' },
            ].map((item) => (
              <div key={item.title} className="p-3.5 rounded-2xl bg-[#FFF7F9] border border-[#F2B5CA]">
                <div className="text-xs font-extrabold text-[#C2185B]">{item.title}</div>
                <p className="text-xs text-[#4A142C] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MISSION 9: FINAL CHALLENGE */}
      {mission === 9 && (
        <div className="rounded-2xl bg-white border border-[#F3CFD9] p-5 space-y-4">
          <h3 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
            Final Challenge — Become the Smart City Controller!
          </h3>
          <p className="text-xs sm:text-sm text-[#5B384A]">
            New traffic alert: <strong>Road A has 28 vehicles</strong>, Road B has 10, Road C has 14, Road D has 6. Which road should get the green light?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(['A', 'B', 'C', 'D'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setChallengePick(r);
                  if (r === 'A') {
                    playTone(840);
                    onComplete?.();
                  } else {
                    playTone(280);
                  }
                }}
                className={`py-3 rounded-xl font-bold text-xs border transition ${
                  challengePick === r
                    ? r === 'A'
                      ? 'bg-[#CCFBF1] border-[#0D9488] text-[#0D9488]'
                      : 'bg-[#FEE2E2] border-[#DC2626] text-[#DC2626]'
                    : 'bg-[#FFF7F9] border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                }`}
              >
                Road {r}
              </button>
            ))}
          </div>

          {challengePick === 'A' && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FEF3C7] to-[#CCFBF1] border border-[#10B981] flex items-center gap-3">
              <Award className="w-8 h-8 text-[#D97706] shrink-0" />
              <div>
                <div className="text-sm font-black text-[#065F46]">
                  🏆 SMART TRAFFIC AI EXPLORER!
                </div>
                <p className="text-xs text-[#047857]">
                  Correct! Road A has the highest traffic (28 vehicles) and should get the green light.
                </p>
              </div>
            </div>
          )}
          {challengePick && challengePick !== 'A' && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] text-[#DC2626] text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Not quite! Road A has 28 vehicles—try choosing the busiest road.
            </div>
          )}
        </div>
      )}

      {/* Bottom Prev / Next Mission Controls */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={mission === 0}
          onClick={() => setMission((m) => Math.max(0, m - 1))}
          className="px-4 py-2 rounded-xl bg-white border border-[#F2B5CA] text-xs font-bold text-[#4A142C] disabled:opacity-40"
        >
          ← Previous Scene
        </button>
        <button
          type="button"
          disabled={mission === MISSIONS.length - 1}
          onClick={() => setMission((m) => Math.min(MISSIONS.length - 1, m + 1))}
          className="px-4 py-2 rounded-xl bg-[#C2185B] text-white text-xs font-bold disabled:opacity-40"
        >
          Next Scene →
        </button>
      </div>
    </div>
  );
}
