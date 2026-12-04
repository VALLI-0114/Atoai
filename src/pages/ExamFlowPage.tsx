import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Play,
  Plus,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EmptyState,
  ErrorBanner,
  QrCodeImage,
  QrScannerModal,
  SoftCard,
  StatusPill,
} from '../components/Common';
import { buildExamQrPayload, generateQrDataUrl, parseQrPayload } from '../lib/qr';
import {
  autoEvaluateExamAttempts,
  autosaveExamAttemptAnswers,
  buildExamResultsCsv,
  findExamByQrOrToken,
  saveManualQuestionMarks,
  startOrResumeExamAttempt,
  submitExamAttempt,
  updateExamStatus,
} from '../services/firestoreService';
import type {
  AcademicLevel,
  Course,
  Exam,
  ExamAttempt,
  ExamDraftQuestion,
  ExamStatus,
  QuestionType,
  StudentQuestionAnswer,
  UserProfile,
} from '../types/models';

export function ExamFlowPage({
  profile,
  courses,
  exams,
  attempts,
  onCreateExam,
  onQuickCreateCourse,
  onGenerateExamQuestions,
}: {
  profile: UserProfile;
  courses: Course[];
  exams: Exam[];
  attempts: ExamAttempt[];
  onCreateExam: (input: {
    course: Course;
    targetLevel?: AcademicLevel;
    title: string;
    description: string;
    instructions: string;
    status: ExamStatus;
    startTimeMillis: number;
    endTimeMillis: number;
    durationMinutes: number;
    passingMarks: number;
    maxAttempts: number;
    negativeMarking: boolean;
    negativeMarksPerWrong: number;
    randomizeQuestions: boolean;
    randomizeOptions: boolean;
    resultsPublished: boolean;
    draftQuestions: ExamDraftQuestion[];
  }) => Promise<string>;
  onQuickCreateCourse: (input: {
    title: string;
    description: string;
    subject: string;
    academicLevel: AcademicLevel;
  }) => Promise<Course>;
  onGenerateExamQuestions: (
    topic: string,
    courseLevel: string,
    count: number
  ) => Promise<ExamDraftQuestion[]>;
}) {
  const isFaculty = profile.role === 'FACULTY';
  const isSchool = profile.role === 'SCHOOL_STUDENT';
  const isUniversity = profile.role === 'UNIVERSITY_STUDENT';

  const [showScanner, setShowScanner] = useState(false);
  const [tokenInput, setTokenInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState(false);

  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [activeAttempt, setActiveAttempt] = useState<ExamAttempt | null>(null);
  const [qrExamModal, setQrExamModal] = useState<Exam | null>(null);
  const [pendingQrExamId, setPendingQrExamId] = useState<string | null>(null);
  const [gradingExam, setGradingExam] = useState<Exam | null>(null);
  const [showCreateExam, setShowCreateExam] = useState(false);

  // Auto-open QR modal right after creating an exam
  useEffect(() => {
    if (!pendingQrExamId) return;
    const found = exams.find((e) => e.id === pendingQrExamId);
    if (found) {
      setQrExamModal(found);
      setPendingQrExamId(null);
    }
  }, [exams, pendingQrExamId]);

  const courseLevelById = new Map<string, AcademicLevel>(
    courses.map((c) => [c.id, c.academicLevel])
  );

  const visibleExams = exams.filter((ex) => {
    if (isFaculty) return true;
    const lvl = ex.targetLevel || courseLevelById.get(ex.courseId) || 'ALL';
    if (isSchool) return lvl === 'SCHOOL' || lvl === 'ALL';
    if (isUniversity) return lvl === 'UNIVERSITY' || lvl === 'ALL';
    return true;
  });

  const handleJoinByQrOrToken = async (raw: string) => {
    setError(null);
    try {
      const parsed = parseQrPayload(raw);
      const exam = parsed
        ? await findExamByQrOrToken(
            parsed.type === 'EXAM' ? parsed.primaryId : null,
            parsed.token
          )
        : await findExamByQrOrToken(null, raw.trim());
      if (!isFaculty) {
        const lvl = exam.targetLevel || courseLevelById.get(exam.courseId) || 'ALL';
        if (isSchool && lvl !== 'SCHOOL' && lvl !== 'ALL') {
          throw new Error('This QR test is for University Students.');
        }
        if (isUniversity && lvl !== 'UNIVERSITY' && lvl !== 'ALL') {
          throw new Error('This QR test is for School Students.');
        }
      }
      const attempt = await startOrResumeExamAttempt(exam, profile, attempts);
      setActiveExam(exam);
      setActiveAttempt(attempt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to open exam.');
    }
  };

  if (activeExam && activeAttempt) {
    return (
      <ExamRunnerView
        exam={activeExam}
        attempt={activeAttempt}
        onFinished={() => {
          setActiveExam(null);
          setActiveAttempt(null);
          setNotice('Exam submitted! Your instructor will publish results soon.');
        }}
        onExit={() => {
          setActiveExam(null);
          setActiveAttempt(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D2D35]">A to AI ExamFlow</h1>
          <p className="text-sm text-[#4B5563]">
            {isFaculty
              ? 'Create QR-code tests, upload directly to School or University portals, auto-grade, and export CSVs'
              : 'Scan Faculty’s QR code (camera or QR image upload) or enter the test token to begin the timed assessment'}
          </p>
        </div>
        <div className="flex gap-2">
          {!isFaculty ? (
            <button
              type="button"
              onClick={() => setShowScanner(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F28B82] text-white text-sm font-bold hover:bg-[#EC756C] shadow-xs transition"
            >
              <QrCode className="w-4 h-4" /> Scan Exam QR
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCreateExam(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F28B82] text-white text-sm font-bold hover:bg-[#EC756C] shadow-xs transition"
            >
              <Plus className="w-4 h-4" /> Create QR Test
            </button>
          )}
        </div>
      </div>

      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
      {notice && (
        <div className="p-4 rounded-2xl bg-[#CCFBF1] text-[#0D9488] text-sm font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {!isFaculty && (
        <SoftCard>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (tokenInput.trim()) void handleJoinByQrOrToken(tokenInput);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Or enter Exam Access Token (e.g. EXAM_...) from Faculty"
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-sm text-[#1D2D35] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/40"
            />
            <button
              type="submit"
              disabled={!tokenInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-[#2D3134] hover:bg-[#1D2D35] text-white text-sm font-bold disabled:opacity-50 transition"
            >
              Start Timed Test
            </button>
          </form>
        </SoftCard>
      )}

      {visibleExams.length === 0 ? (
        <EmptyState
          icon={<QrCode className="w-6 h-6" />}
          title="No Exams Yet"
          subtitle={
            isFaculty
              ? 'Click "Create QR Test" to build a test with QR code and upload it to School or University portals.'
              : 'Live timed exams published by your Faculty will appear here — scan Faculty’s QR code to begin.'
          }
        />
      ) : (
        <div className="flex flex-col gap-3.5">
          {visibleExams.map((exam) => {
            const examAttempts = attempts.filter((a) => a.examId === exam.id);
            const inProg = examAttempts.find(
              (a) => a.status === 'IN_PROGRESS' && a.expiresAtMillis > Date.now()
            );
            const targetLevel = exam.targetLevel || courseLevelById.get(exam.courseId) || 'ALL';
            const leftMins = inProg
              ? Math.max(1, Math.ceil((inProg.expiresAtMillis - Date.now()) / 60000))
              : 0;
            return (
              <SoftCard key={exam.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <StatusPill
                      tone={
                        exam.status === 'LIVE'
                          ? 'mint'
                          : exam.status === 'SCHEDULED'
                            ? 'blue'
                            : 'slate'
                      }
                    >
                      {exam.status}
                    </StatusPill>
                    <StatusPill tone="indigo">
                      {targetLevel === 'SCHOOL'
                        ? 'School Portal'
                        : targetLevel === 'UNIVERSITY'
                          ? 'University Portal'
                          : 'All Portals'}
                    </StatusPill>
                  </div>
                  <span className="text-xs font-semibold text-[#4B5563] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F28B82]" /> Time limit:{' '}
                    {exam.durationMinutes} min • {exam.totalMarks} marks
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-[#1D2D35]">{exam.title}</h3>
                  <p className="text-xs text-[#6B7280]">{exam.courseTitle}</p>
                </div>
                {exam.description && <p className="text-sm text-[#4B5563]">{exam.description}</p>}

                {isFaculty ? (
                  <div className="pt-2 border-t border-[#E5E7EB] space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {exam.status !== 'LIVE' && (
                        <button
                          type="button"
                          onClick={() => void updateExamStatus(exam.id, 'LIVE')}
                          className="px-3 py-1.5 rounded-lg bg-[#CCFBF1] text-[#0D9488] text-xs font-semibold"
                        >
                          Upload Live
                        </button>
                      )}
                      {exam.status === 'LIVE' && (
                        <button
                          type="button"
                          onClick={() => void updateExamStatus(exam.id, 'COMPLETED')}
                          className="px-3 py-1.5 rounded-lg bg-[#FEF3C7] text-[#B45309] text-xs font-semibold"
                        >
                          Close Exam
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setCopiedToken(false);
                          setQrExamModal(exam);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold hover:bg-[#FFE4E6]"
                      >
                        <QrCode className="w-3.5 h-3.5" /> Exam QR
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          setError(null);
                          try {
                            const count = await autoEvaluateExamAttempts(exam, examAttempts);
                            setNotice(`Auto-evaluated ${count} attempt(s).`);
                          } catch (err) {
                            setError(err instanceof Error ? err.message : 'Auto-evaluate failed.');
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#E0F2FE] text-[#2563EB] text-xs font-semibold"
                      >
                        Auto-Grade ({examAttempts.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setGradingExam(exam)}
                        className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E5E7EB] text-[#1D2D35] text-xs font-semibold hover:border-[#F28B82]"
                      >
                        Review Attempts
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const csv = buildExamResultsCsv(exam, examAttempts);
                          const blob = new Blob([csv], { type: 'text/csv' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${exam.title.replace(/\s+/g, '_')}_results.csv`;
                          a.click();
                          URL.revokeObjectURL(url);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-[#1D2D35] text-xs font-semibold hover:border-[#F28B82]"
                      >
                        <Download className="w-3.5 h-3.5" /> CSV
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-[#6B7280]">
                      Attempts: {examAttempts.filter((a) => a.status !== 'IN_PROGRESS' || a.expiresAtMillis <= Date.now()).length}/{exam.maxAttempts} · Scan Faculty QR to begin
                    </div>
                    {inProg ? (
                      <button
                        type="button"
                        onClick={async () => {
                          setError(null);
                          try {
                            const att = await startOrResumeExamAttempt(exam, profile, attempts);
                            setActiveExam(exam);
                            setActiveAttempt(att);
                          } catch (err) {
                            setError(err instanceof Error ? err.message : 'Could not resume exam.');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D3134] text-white text-xs font-bold hover:bg-[#1D2D35]"
                      >
                        <Play className="w-3.5 h-3.5" /> Resume Test ({leftMins}m left)
                      </button>
                    ) : (
                      exam.status === 'LIVE' && (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setCopiedToken(false);
                              setQrExamModal(exam);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-bold hover:bg-[#FFE4E6]"
                          >
                            <QrCode className="w-3.5 h-3.5" /> View Exam QR
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowScanner(true)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-bold hover:bg-[#EC756C]"
                          >
                            <QrCode className="w-3.5 h-3.5" /> Scan QR to Start
                          </button>
                        </div>
                      )
                    )}
                  </div>
                )}
              </SoftCard>
            );
          })}
        </div>
      )}

      {/* Student Attempt Results */}
      {!isFaculty && attempts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#1D2D35]">Your Exam Attempts</h2>
          <div className="flex flex-col gap-3">
            {attempts.map((a) => {
              const displayStatus =
                a.status === 'IN_PROGRESS' && a.expiresAtMillis <= Date.now()
                  ? 'SUBMITTED'
                  : a.status;
              return (
                <SoftCard key={a.id} className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#1D2D35]">{a.examTitle}</div>
                    <div className="text-xs text-[#4B5563]">
                      Attempt #{a.attemptNumber} • {displayStatus}
                    </div>
                  </div>
                  {displayStatus === 'EVALUATED' ? (
                    <StatusPill tone={a.passed ? 'mint' : 'rose'}>
                      {a.score}/{a.totalMarks} ({a.passed ? 'Passed' : 'Not Passed'})
                    </StatusPill>
                  ) : (
                    <StatusPill tone="amber">{displayStatus}</StatusPill>
                  )}
                </SoftCard>
              );
            })}
          </div>
        </div>
      )}

      {showScanner && (
        <QrScannerModal
          title="Scan ExamFlow QR"
          placeholder="atoai://exam/... or EXAM_..."
          onDetected={(raw) => {
            setShowScanner(false);
            void handleJoinByQrOrToken(raw);
          }}
          onClose={() => setShowScanner(false)}
        />
      )}

      {qrExamModal && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-sm p-6 text-center space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#1D2D35]">{qrExamModal.title}</h3>
              <button type="button" onClick={() => setQrExamModal(null)}>
                <X className="w-5 h-5 text-[#4B5563]" />
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              <StatusPill tone="mint">
                {qrExamModal.targetLevel === 'SCHOOL'
                  ? 'Sent to School Students'
                  : qrExamModal.targetLevel === 'UNIVERSITY'
                    ? 'Sent to University Students'
                    : 'Sent to All Students'}
              </StatusPill>
              <StatusPill tone="indigo">
                <Clock className="w-3 h-3" /> {qrExamModal.durationMinutes} min limit
              </StatusPill>
            </div>
            <div className="flex justify-center">
              <QrCodeImage
                value={buildExamQrPayload(qrExamModal.id, qrExamModal.accessToken)}
              />
            </div>
            <div className="text-xs text-[#4B5563]">
              Access Token:{' '}
              <code className="font-bold text-[#E15B64] select-all">
                {qrExamModal.accessToken}
              </code>
            </div>
            {!isFaculty ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const payload = buildExamQrPayload(qrExamModal.id, qrExamModal.accessToken);
                    setQrExamModal(null);
                    void handleJoinByQrOrToken(payload);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-bold"
                >
                  <Play className="w-3.5 h-3.5" /> Start Timed Test
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(qrExamModal.accessToken);
                    setCopiedToken(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedToken ? 'Copied!' : 'Copy Token'}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const dataUrl = await generateQrDataUrl(
                      buildExamQrPayload(qrExamModal.id, qrExamModal.accessToken),
                      600
                    );
                    const a = document.createElement('a');
                    a.href = dataUrl;
                    a.download = `${qrExamModal.title.replace(/\s+/g, '_')}_QR.png`;
                    a.click();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" /> Download QR
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {gradingExam && (
        <FacultyGradingModal
          exam={gradingExam}
          attempts={attempts.filter((a) => a.examId === gradingExam.id)}
          onClose={() => setGradingExam(null)}
        />
      )}

      {showCreateExam && (
        <CreateExamModal
          courses={courses}
          onClose={() => setShowCreateExam(false)}
          onGenerateQuestions={onGenerateExamQuestions}
          onQuickCreateCourse={onQuickCreateCourse}
          onCreateExam={async (input) => {
            const id = await onCreateExam(input);
            setPendingQrExamId(id);
            return id;
          }}
        />
      )}
    </div>
  );
}

function ExamRunnerView({
  exam,
  attempt,
  onFinished,
  onExit,
}: {
  exam: Exam;
  attempt: ExamAttempt;
  onFinished: () => void;
  onExit: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, StudentQuestionAnswer>>(
    attempt.answers || {}
  );
  const answersRef = React.useRef(answers);
  answersRef.current = answers;
  const [remainingSec, setRemainingSec] = useState(() =>
    Math.max(0, Math.floor((attempt.expiresAtMillis - Date.now()) / 1000))
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const sec = Math.max(0, Math.floor((attempt.expiresAtMillis - Date.now()) / 1000));
      setRemainingSec(sec);
      if (sec === 0) {
        clearInterval(timer);
        void submitExamAttempt(attempt.id, answersRef.current).then(onFinished);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [attempt.expiresAtMillis, attempt.id]);

  const updateAnswer = (qId: string, val: StudentQuestionAnswer) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    void autosaveExamAttemptAnswers(attempt.id, next);
  };

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const answeredCount = exam.questions.filter((q) => {
    const a = answers[q.questionId];
    return Boolean(a && (a.selectedIndices.length > 0 || a.textAnswer.trim().length > 0));
  }).length;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <SoftCard className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-extrabold text-[#1D2D35]">{exam.title}</h1>
            <p className="text-xs text-[#4B5563]">
              {exam.questions.length} questions • {exam.totalMarks} total marks • Answered{' '}
              {answeredCount}/{exam.questions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusPill tone={remainingSec < 120 ? 'rose' : 'indigo'}>
              <Clock className="w-3.5 h-3.5" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </StatusPill>
            <button
              type="button"
              onClick={onExit}
              className="px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#1D2D35] hover:border-[#F28B82] transition"
            >
              Save & Exit
            </button>
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-[#F5F6F8] overflow-hidden">
          <div
            className="h-full bg-[#F28B82] rounded-full transition-all duration-300"
            style={{
              width: `${Math.round((answeredCount / Math.max(1, exam.questions.length)) * 100)}%`,
            }}
          />
        </div>
      </SoftCard>

      <div className="space-y-4">
        {exam.questions.map((q, idx) => {
          const cur = answers[q.questionId] || { selectedIndices: [], textAnswer: '' };
          return (
            <SoftCard key={q.questionId} className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#4B5563]">
                <span className="font-bold text-[#E15B64]">Question {idx + 1}</span>
                <span>{q.marks} marks</span>
              </div>
              <p className="text-sm font-semibold text-[#1D2D35]">{q.prompt}</p>

              {(q.type === 'MCQ' || q.type === 'TRUE_FALSE' || q.type === 'MSQ') && (
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const checked = cur.selectedIndices.includes(oIdx);
                    return (
                      <label
                        key={oIdx}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm cursor-pointer ${
                          checked
                            ? 'border-[#F28B82] bg-[#FFF5F5]'
                            : 'border-[#E5E7EB] bg-[#F5F6F8]'
                        }`}
                      >
                        <input
                          type={q.type === 'MSQ' ? 'checkbox' : 'radio'}
                          name={`q_${q.questionId}`}
                          checked={checked}
                          onChange={() => {
                            const nextIndices =
                              q.type === 'MSQ'
                                ? checked
                                  ? cur.selectedIndices.filter((x) => x !== oIdx)
                                  : [...cur.selectedIndices, oIdx]
                                : [oIdx];
                            updateAnswer(q.questionId, { ...cur, selectedIndices: nextIndices });
                          }}
                          className="accent-[#F28B82]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {(q.type === 'SHORT_ANSWER' || q.type === 'DESCRIPTIVE') && (
                <textarea
                  rows={q.type === 'DESCRIPTIVE' ? 4 : 2}
                  value={cur.textAnswer}
                  onChange={(e) =>
                    updateAnswer(q.questionId, { ...cur, textAnswer: e.target.value })
                  }
                  placeholder="Type your answer..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-sm"
                />
              )}
            </SoftCard>
          );
        })}
      </div>

      <button
        type="button"
        disabled={submitting}
        onClick={async () => {
          setSubmitting(true);
          try {
            await submitExamAttempt(attempt.id, answers);
            onFinished();
          } finally {
            setSubmitting(false);
          }
        }}
        className="w-full py-3.5 rounded-2xl bg-[#F28B82] hover:bg-[#EC756C] text-white font-bold text-sm disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Submit Exam'}
      </button>
    </div>
  );
}

function FacultyGradingModal({
  exam,
  attempts,
  onClose,
}: {
  exam: Exam;
  attempts: ExamAttempt[];
  onClose: () => void;
}) {
  const [savingId, setSavingId] = useState<string | null>(null);
  const [scoresByAttempt, setScoresByAttempt] = useState<Record<string, Record<string, number>>>(
    () => Object.fromEntries(attempts.map((a) => [a.id, { ...a.questionScores }]))
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
      <div className="soft-card w-full max-w-2xl p-6 my-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Attempts: {exam.title}</h3>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {attempts.length === 0 ? (
          <p className="text-sm text-[#5B5F7A]">No student attempts yet.</p>
        ) : (
          <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
            {attempts.map((att) => {
              const qScores = scoresByAttempt[att.id] || {};
              return (
                <div
                  key={att.id}
                  className="p-4 rounded-2xl bg-[#FAF9FF] border border-[#E4DFFA] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-sm">
                      {att.studentName} (Attempt #{att.attemptNumber})
                    </div>
                    <StatusPill tone={att.passed ? 'mint' : 'amber'}>
                      {att.score}/{att.totalMarks} • {att.status}
                    </StatusPill>
                  </div>
                  {exam.questions.map((q) => {
                    const ans = att.answers[q.questionId];
                    return (
                      <div
                        key={q.questionId}
                        className="p-2.5 rounded-xl bg-white border border-[#E4DFFA] text-xs space-y-1"
                      >
                        <div className="font-semibold">{q.prompt}</div>
                        <div className="text-[#5B5F7A]">
                          Answer:{' '}
                          {ans?.textAnswer ||
                            (ans?.selectedIndices || [])
                              .map((i) => q.options[i] ?? `#${i}`)
                              .join(', ') ||
                            'No answer'}
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Marks (max {q.marks}):</span>
                          <input
                            type="number"
                            min={0}
                            max={q.marks}
                            value={qScores[q.questionId] ?? 0}
                            onChange={(e) => {
                              setScoresByAttempt((prev) => ({
                                ...prev,
                                [att.id]: {
                                  ...prev[att.id],
                                  [q.questionId]: Number(e.target.value),
                                },
                              }));
                            }}
                            className="w-16 px-2 py-1 rounded border border-[#E4DFFA]"
                          />
                        </div>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    disabled={savingId === att.id}
                    onClick={async () => {
                      setSavingId(att.id);
                      try {
                        await saveManualQuestionMarks(exam, att, qScores);
                      } finally {
                        setSavingId(null);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#5B4CE4] text-white text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {savingId === att.id ? 'Saving...' : 'Save Evaluation'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function CreateExamModal({
  courses,
  onClose,
  onGenerateQuestions,
  onQuickCreateCourse,
  onCreateExam,
}: {
  courses: Course[];
  onClose: () => void;
  onGenerateQuestions: (
    topic: string,
    courseLevel: string,
    count: number
  ) => Promise<ExamDraftQuestion[]>;
  onQuickCreateCourse: (input: {
    title: string;
    description: string;
    subject: string;
    academicLevel: AcademicLevel;
  }) => Promise<Course>;
  onCreateExam: (input: {
    course: Course;
    targetLevel?: AcademicLevel;
    title: string;
    description: string;
    instructions: string;
    status: ExamStatus;
    startTimeMillis: number;
    endTimeMillis: number;
    durationMinutes: number;
    passingMarks: number;
    maxAttempts: number;
    negativeMarking: boolean;
    negativeMarksPerWrong: number;
    randomizeQuestions: boolean;
    randomizeOptions: boolean;
    resultsPublished: boolean;
    draftQuestions: ExamDraftQuestion[];
  }) => Promise<string>;
}) {
  const [targetPortal, setTargetPortal] = useState<AcademicLevel>('UNIVERSITY');
  const matchingCourses = courses.filter(
    (c) => c.academicLevel === targetPortal || targetPortal === 'ALL'
  );
  const [courseId, setCourseId] = useState(matchingCourses[0]?.id || courses[0]?.id || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [passingMarks, setPassingMarks] = useState(5);
  const [aiTopic, setAiTopic] = useState('');
  const [drafts, setDrafts] = useState<ExamDraftQuestion[]>([]);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const firstMatch = courses.find((c) => c.academicLevel === targetPortal);
    if (firstMatch) {
      setCourseId(firstMatch.id);
    } else {
      setCourseId('__auto__');
    }
  }, [targetPortal, courses]);

  // Manual quick-add question
  const [qPrompt, setQPrompt] = useState('');
  const [qType, setQType] = useState<QuestionType>('MCQ');
  const [qOpts, setQOpts] = useState(['', '', '', '']);
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qMarks, setQMarks] = useState(5);

  const addManualQuestion = () => {
    if (!qPrompt.trim()) return;
    const opts =
      qType === 'TRUE_FALSE'
        ? ['True', 'False']
        : qType === 'MCQ' || qType === 'MSQ'
          ? qOpts.filter(Boolean)
          : [];
    setDrafts((prev) => [
      ...prev,
      {
        question: {
          questionId: `q_${prev.length + 1}_${crypto.randomUUID().slice(0, 4)}`,
          prompt: qPrompt.trim(),
          type: qType,
          options: opts,
          marks: qMarks,
        },
        answerKey: {
          correctIndices:
            qType === 'MCQ' || qType === 'TRUE_FALSE' || qType === 'MSQ' ? [qCorrectIdx] : [],
          expectedText: '',
        },
      },
    ]);
    setQPrompt('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
      <div className="soft-card w-full max-w-2xl p-6 my-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Create QR Test & Upload to Student Dashboard</h3>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {err && <ErrorBanner message={err} onDismiss={() => setErr(null)} />}

        {/* Target Student Dashboard Selector */}
        <div className="p-3 rounded-2xl bg-[#FFF5F5] border border-[#FECDD3] space-y-2">
          <div className="text-xs font-bold text-[#1D2D35]">Send QR Exam To Dashboard:</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { val: 'SCHOOL', label: 'School Students' },
                { val: 'UNIVERSITY', label: 'University Students' },
                { val: 'ALL', label: 'Both Portals' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setTargetPortal(opt.val)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition ${
                  targetPortal === opt.val
                    ? 'bg-[#F28B82] text-white shadow-xs'
                    : 'bg-white text-[#4B5563] border border-[#E5E7EB]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
          >
            {matchingCourses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.academicLevel})
              </option>
            ))}
            <option value="__auto__">
              + Auto-create {targetPortal} Course for this test
            </option>
          </select>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Exam Title *"
            className="px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
          />
        </div>

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description / Instructions"
          className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35]"
        />

        <div className="grid grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-semibold text-[#4B5563]">Time Limit (minutes)</span>
            <input
              type="number"
              min={1}
              max={360}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#1D2D35]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-[#4B5563]">Passing Marks</span>
            <input
              type="number"
              min={0}
              value={passingMarks}
              onChange={(e) => setPassingMarks(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#1D2D35]"
            />
          </label>
        </div>

        {/* AI Question Generator */}
        <div className="p-3.5 rounded-2xl bg-[#FFF5F5] border border-[#FECDD3] space-y-2">
          <div className="text-xs font-bold text-[#E15B64] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Generate Questions with Gemini AI
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder={
                targetPortal === 'SCHOOL'
                  ? 'Topic (e.g. Python Loops, AI Foundations, SQL SELECT)'
                  : 'Topic (e.g. Neural Networks, Dijkstra, Window Functions)'
              }
              className="flex-1 px-3 py-2 rounded-xl border border-[#E5E7EB] bg-white text-xs text-[#1D2D35]"
            />
            <button
              type="button"
              disabled={generating || !(aiTopic.trim() || title.trim())}
              onClick={async () => {
                const effectiveTopic = aiTopic.trim() || title.trim();
                if (!effectiveTopic) {
                  setErr('Enter an Exam Title or Topic above before generating.');
                  return;
                }
                setErr(null);
                setGenerating(true);
                try {
                  const generated = await onGenerateQuestions(effectiveTopic, targetPortal, 5);
                  setDrafts((prev) => [...prev, ...generated]);
                } catch (e) {
                  setErr(e instanceof Error ? e.message : 'AI question generation failed.');
                } finally {
                  setGenerating(false);
                }
              }}
              className="px-4 py-2 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-semibold disabled:opacity-50"
            >
              {generating ? 'Generating...' : 'Generate 5'}
            </button>
          </div>
        </div>

        {/* Manual Question Adder */}
        <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
          <div className="text-xs font-bold text-[#1D2D35]">Or Add Question Manually</div>
          <div className="flex gap-2">
            <input
              type="text"
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="Question prompt"
              className="flex-1 px-3 py-1.5 rounded-lg border border-[#E5E7EB] bg-white text-xs"
            />
            <select
              value={qType}
              onChange={(e) => setQType(e.target.value as QuestionType)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-white text-xs"
            >
              <option value="MCQ">MCQ</option>
              <option value="TRUE_FALSE">True/False</option>
              <option value="SHORT_ANSWER">Short Answer</option>
              <option value="DESCRIPTIVE">Descriptive</option>
            </select>
            <input
              type="number"
              min={1}
              max={50}
              value={qMarks}
              onChange={(e) => setQMarks(Number(e.target.value))}
              className="w-16 px-2 py-1.5 rounded-lg border border-[#E5E7EB] bg-white text-xs"
            />
          </div>
          {qType === 'MCQ' && (
            <div className="grid grid-cols-2 gap-2">
              {qOpts.map((opt, idx) => (
                <input
                  key={idx}
                  type="text"
                  value={opt}
                  onChange={(e) => {
                    const copy = [...qOpts];
                    copy[idx] = e.target.value;
                    setQOpts(copy);
                  }}
                  placeholder={`Option ${idx + 1}`}
                  className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-white text-xs"
                />
              ))}
              <label className="text-xs col-span-2">
                Correct Option (1–4):
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={qCorrectIdx + 1}
                  onChange={(e) => setQCorrectIdx(Number(e.target.value) - 1)}
                  className="ml-2 w-14 px-2 py-1 rounded border border-[#E5E7EB] bg-white"
                />
              </label>
            </div>
          )}
          <button
            type="button"
            onClick={addManualQuestion}
            className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-xs font-semibold text-[#E15B64] hover:border-[#F28B82]"
          >
            + Add Question
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#4B5563]">
            Questions added: {drafts.length} (Total marks:{' '}
            {drafts.reduce((s, d) => s + d.question.marks, 0)})
          </div>
          {drafts.length > 0 && (
            <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
              {drafts.map((d, idx) => (
                <div
                  key={d.question.questionId}
                  className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] flex items-start justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-[#E15B64] mr-1.5">Q{idx + 1}.</span>
                    <span className="font-medium text-[#1D2D35]">{d.question.prompt}</span>
                    <span className="ml-2 text-[10px] font-bold text-[#6B7280]">
                      ({d.question.type} · {d.question.marks}m)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDrafts((prev) =>
                        prev.filter((x) => x.question.questionId !== d.question.questionId)
                      )
                    }
                    className="text-[11px] font-semibold text-[#DC2626] hover:underline shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={saving || drafts.length === 0 || title.trim().length < 3}
          onClick={async () => {
            setErr(null);
            setSaving(true);
            try {
              let targetCourse = courses.find((c) => c.id === courseId);
              if (!targetCourse || courseId === '__auto__') {
                targetCourse = await onQuickCreateCourse({
                  title:
                    targetPortal === 'SCHOOL'
                      ? 'School AI Fundamentals Assessments'
                      : targetPortal === 'UNIVERSITY'
                        ? 'University AI & Engineering Assessments'
                        : 'A to AI General Assessments',
                  description: `Course container for ${targetPortal} ExamFlow QR tests.`,
                  subject: 'AI & Computing',
                  academicLevel: targetPortal,
                });
              }

              const now = Date.now();
              await onCreateExam({
                course: targetCourse,
                targetLevel: targetPortal,
                title,
                description,
                instructions: 'Answer all questions carefully before the timer ends.',
                status: 'LIVE',
                startTimeMillis: now,
                endTimeMillis: now + 7 * 86_400_000,
                durationMinutes,
                passingMarks,
                maxAttempts: 2,
                negativeMarking: false,
                negativeMarksPerWrong: 0,
                randomizeQuestions: false,
                randomizeOptions: false,
                resultsPublished: true,
                draftQuestions: drafts,
              });
              onClose();
            } catch (e) {
              setErr(e instanceof Error ? e.message : 'Failed to create exam.');
            } finally {
              setSaving(false);
            }
          }}
          className="w-full py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-sm font-bold disabled:opacity-50"
        >
          {saving ? 'Publishing & Generating QR...' : 'Publish Live Test & Send QR to Students'}
        </button>
      </div>
    </div>
  );
}
