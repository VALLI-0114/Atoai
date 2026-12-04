import React, { useState } from 'react';
import { CheckCircle2, ClipboardList, FileText, Plus, X } from 'lucide-react';
import { EmptyState, SoftCard, StatusPill } from '../components/Common';
import type {
  Assignment,
  AssignmentSubmission,
  Course,
  UserProfile,
} from '../types/models';

export function AssignmentsPage({
  profile,
  courses,
  assignments,
  submissions,
  onCreateAssignment,
  onSubmitAssignment,
  onGradeSubmission,
}: {
  profile: UserProfile;
  courses: Course[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  onCreateAssignment: (input: {
    course: Course;
    title: string;
    description: string;
    instructions: string;
    dueDateMillis: number;
    maxMarks: number;
    allowedFileTypes: string;
  }) => Promise<void>;
  onSubmitAssignment: (input: {
    assignment: Assignment;
    answerText: string;
    attachmentName: string;
    attachmentUri: string;
  }) => Promise<void>;
  onGradeSubmission: (
    submissionId: string,
    marks: number,
    maxMarks: number,
    feedback: string
  ) => Promise<void>;
}) {
  const isFaculty = profile.role === 'FACULTY';
  const [showCreate, setShowCreate] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [maxMarks, setMaxMarks] = useState(100);
  const [daysUntilDue, setDaysUntilDue] = useState(7);
  const [allowedFileTypes, setAllowedFileTypes] = useState('PDF, TXT, DOCX');

  const [submitTarget, setSubmitTarget] = useState<Assignment | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentUri, setAttachmentUri] = useState('');

  const [gradeTarget, setGradeTarget] = useState<AssignmentSubmission | null>(null);
  const [gradeMarks, setGradeMarks] = useState(0);
  const [gradeFeedback, setGradeFeedback] = useState('');
  const [busy, setBusy] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === selectedCourseId) || courses[0];
    if (!course) return;
    setBusy(true);
    try {
      await onCreateAssignment({
        course,
        title,
        description,
        instructions,
        dueDateMillis: Date.now() + daysUntilDue * 86_400_000,
        maxMarks,
        allowedFileTypes,
      });
      setShowCreate(false);
      setTitle('');
      setDescription('');
      setInstructions('');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitTarget) return;
    setBusy(true);
    try {
      await onSubmitAssignment({
        assignment: submitTarget,
        answerText,
        attachmentName,
        attachmentUri,
      });
      setSubmitTarget(null);
      setAnswerText('');
      setAttachmentName('');
      setAttachmentUri('');
    } finally {
      setBusy(false);
    }
  };

  const handleGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeTarget) return;
    setBusy(true);
    try {
      await onGradeSubmission(gradeTarget.id, gradeMarks, gradeTarget.maxMarks, gradeFeedback);
      setGradeTarget(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1E1B4B]">Assignments</h1>
          <p className="text-sm text-[#5B5F7A]">
            {isFaculty
              ? 'Publish coursework and grade student submissions'
              : 'Submit coursework answers and review instructor feedback'}
          </p>
        </div>
        {isFaculty && courses.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setSelectedCourseId(courses[0].id);
              setShowCreate(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA]"
          >
            <Plus className="w-4 h-4" /> Create Assignment
          </button>
        )}
      </div>

      {assignments.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="w-6 h-6" />}
          title="No Assignments Yet"
          subtitle={
            isFaculty
              ? 'Create an assignment for one of your courses.'
              : 'Assignments published by your instructors will show up here.'
          }
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {assignments.map((asg) => {
            const mySubmission = submissions.find((s) => s.assignmentId === asg.id);
            const dueStr = asg.dueDateMillis
              ? new Date(asg.dueDateMillis).toLocaleDateString()
              : 'Flexible';
            return (
              <SoftCard key={asg.id} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <StatusPill tone="indigo">{asg.courseTitle}</StatusPill>
                  <span className="text-xs font-semibold text-[#5B5F7A]">
                    Due {dueStr} • {asg.maxMarks} pts
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1E1B4B]">{asg.title}</h3>
                {asg.description && <p className="text-sm text-[#5B5F7A]">{asg.description}</p>}
                {asg.instructions && (
                  <div className="p-3 rounded-xl bg-[#FAF9FF] border border-[#E4DFFA] text-xs text-[#5B5F7A]">
                    <span className="font-semibold text-[#1E1B4B]">Instructions: </span>
                    {asg.instructions}
                  </div>
                )}

                {!isFaculty && (
                  <div className="pt-2 border-t border-[#E4DFFA] flex items-center justify-between gap-3">
                    {mySubmission ? (
                      <div className="text-xs">
                        <StatusPill tone={mySubmission.status === 'GRADED' ? 'mint' : 'blue'}>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {mySubmission.status === 'GRADED'
                            ? `Graded: ${mySubmission.marks}/${mySubmission.maxMarks}`
                            : 'Submitted'}
                        </StatusPill>
                        {mySubmission.feedback && (
                          <p className="text-[#5B5F7A] mt-1">Feedback: {mySubmission.feedback}</p>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-[#5B5F7A]">Not submitted yet</span>
                    )}

                    {mySubmission?.status !== 'GRADED' && (
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitTarget(asg);
                          setAnswerText(mySubmission?.answerText || '');
                          setAttachmentName(mySubmission?.attachmentName || '');
                          setAttachmentUri(mySubmission?.attachmentUri || '');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#5B4CE4] text-white text-xs font-semibold hover:bg-[#4338CA]"
                      >
                        {mySubmission ? 'Update Submission' : 'Submit Work'}
                      </button>
                    )}
                  </div>
                )}
              </SoftCard>
            );
          })}
        </div>
      )}

      {isFaculty && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#1E1B4B]">Student Submissions</h2>
          {submissions.length === 0 ? (
            <SoftCard className="text-sm text-[#5B5F7A] text-center py-8">
              No student submissions received yet.
            </SoftCard>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {submissions.map((sub) => (
                <SoftCard key={sub.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm text-[#1E1B4B]">{sub.studentName}</div>
                      <div className="text-xs text-[#5B5F7A]">{sub.assignmentTitle}</div>
                    </div>
                    <StatusPill tone={sub.status === 'GRADED' ? 'mint' : 'amber'}>
                      {sub.status === 'GRADED'
                        ? `${sub.marks}/${sub.maxMarks}`
                        : 'Needs Grading'}
                    </StatusPill>
                  </div>
                  {sub.answerText && (
                    <p className="text-xs text-[#1E1B4B] bg-[#FAF9FF] p-3 rounded-xl border border-[#E4DFFA] whitespace-pre-wrap">
                      {sub.answerText}
                    </p>
                  )}
                  {sub.attachmentName && (
                    <div className="flex items-center gap-1.5 text-xs text-[#5B4CE4]">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{sub.attachmentName}</span>
                      {sub.attachmentUri && (
                        <a
                          href={sub.attachmentUri}
                          target="_blank"
                          rel="noreferrer"
                          className="underline ml-1"
                        >
                          Open link
                        </a>
                      )}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setGradeTarget(sub);
                      setGradeMarks(sub.marks);
                      setGradeFeedback(sub.feedback);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#F3F0FF] text-[#5B4CE4] text-xs font-semibold hover:bg-[#EDE9FE]"
                  >
                    {sub.status === 'GRADED' ? 'Edit Grade' : 'Grade Submission'}
                  </button>
                </SoftCard>
              ))}
            </div>
          )}
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">New Assignment</h3>
              <button type="button" onClick={() => setShowCreate(false)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Course</label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Instructions
                </label>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Max Marks
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    value={maxMarks}
                    onChange={(e) => setMaxMarks(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Due (days)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={daysUntilDue}
                    onChange={(e) => setDaysUntilDue(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Allowed Files
                  </label>
                  <input
                    type="text"
                    value={allowedFileTypes}
                    onChange={(e) => setAllowedFileTypes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
              >
                {busy ? 'Creating...' : 'Publish Assignment'}
              </button>
            </form>
          </div>
        </div>
      )}

      {submitTarget && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Submit: {submitTarget.title}</h3>
              <button type="button" onClick={() => setSubmitTarget(null)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <form onSubmit={handleSubmitWork} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Written Response
                </label>
                <textarea
                  rows={5}
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Write your solution or explanation..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Attachment Filename (optional)
                  </label>
                  <input
                    type="text"
                    value={attachmentName}
                    onChange={(e) => setAttachmentName(e.target.value)}
                    placeholder="e.g. report.pdf"
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                    Link / Google Drive URL (optional)
                  </label>
                  <input
                    type="url"
                    value={attachmentUri}
                    onChange={(e) => setAttachmentUri(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
              >
                {busy ? 'Submitting...' : 'Submit Assignment'}
              </button>
            </form>
          </div>
        </div>
      )}

      {gradeTarget && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Grade {gradeTarget.studentName}</h3>
              <button type="button" onClick={() => setGradeTarget(null)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <form onSubmit={handleGrade} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                  Marks (out of {gradeTarget.maxMarks})
                </label>
                <input
                  type="number"
                  min={0}
                  max={gradeTarget.maxMarks}
                  value={gradeMarks}
                  onChange={(e) => setGradeMarks(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Feedback</label>
                <textarea
                  rows={3}
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
              >
                {busy ? 'Saving...' : 'Save Grade'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
