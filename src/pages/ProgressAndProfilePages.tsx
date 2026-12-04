import React, { useState } from 'react';
import { Bell, Check, LogOut, ShieldCheck, TrendingUp, User } from 'lucide-react';
import { SoftCard, StatusPill } from '../components/Common';
import type {
  AppNotification,
  CourseCertificate,
  Enrollment,
  ExamAttempt,
  UserProfile,
} from '../types/models';
import { USER_ROLE_META } from '../types/models';

export function ProgressPage({
  profile,
  enrollments,
  attempts,
  certificates,
}: {
  profile: UserProfile;
  enrollments: Enrollment[];
  attempts: ExamAttempt[];
  certificates: CourseCertificate[];
}) {
  const isFaculty = profile.role === 'FACULTY';
  const passedExams = attempts.filter((a) => a.passed).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1E1B4B]">Progress & Analytics</h1>
        <p className="text-sm text-[#5B5F7A]">
          {isFaculty
            ? 'Student enrollment progress, exam pass rates, and issued certificates'
            : 'Track your lesson mastery, quiz averages, and exam performance'}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <SoftCard>
          <div className="text-xs text-[#5B5F7A] font-medium">Enrollments</div>
          <div className="text-2xl font-extrabold text-[#1E1B4B] mt-1">{enrollments.length}</div>
        </SoftCard>
        <SoftCard>
          <div className="text-xs text-[#5B5F7A] font-medium">Exam Attempts Passed</div>
          <div className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {passedExams} / {attempts.length}
          </div>
        </SoftCard>
        <SoftCard>
          <div className="text-xs text-[#5B5F7A] font-medium">Certificates</div>
          <div className="text-2xl font-extrabold text-[#5B4CE4] mt-1">{certificates.length}</div>
        </SoftCard>
      </div>

      <SoftCard className="space-y-4">
        <h2 className="text-base font-bold text-[#1E1B4B] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#5B4CE4]" /> Course Completion Breakdown
        </h2>
        {enrollments.length === 0 ? (
          <p className="text-sm text-[#5B5F7A]">No enrollments to display yet.</p>
        ) : (
          <div className="space-y-3">
            {enrollments.map((enr) => (
              <div
                key={enr.id}
                className="p-3.5 rounded-2xl bg-[#FAF9FF] border border-[#E4DFFA] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-[#1E1B4B]">{enr.courseTitle}</div>
                    <div className="text-xs text-[#5B5F7A]">
                      {isFaculty ? `Student: ${enr.studentName} • ` : ''}
                      Lessons completed: {enr.completedLessonIds.length} • Avg quiz:{' '}
                      {enr.averageQuizScore}%
                    </div>
                  </div>
                  <StatusPill tone={enr.courseCompleted ? 'mint' : 'indigo'}>
                    {enr.courseCompleted ? 'Completed' : `${enr.progressPercent}%`}
                  </StatusPill>
                </div>
                <div className="w-full h-2 rounded-full bg-[#EDE9FE] overflow-hidden">
                  <div
                    className="h-full bg-[#5B4CE4] rounded-full"
                    style={{ width: `${enr.progressPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </SoftCard>
    </div>
  );
}

export function NotificationsPage({
  notifications,
  onMarkRead,
}: {
  notifications: AppNotification[];
  onMarkRead: (id: string) => Promise<void>;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1E1B4B]">Notifications</h1>
        <p className="text-sm text-[#5B5F7A]">Course enrollments, certificates, and updates</p>
      </div>

      {notifications.length === 0 ? (
        <SoftCard className="py-12 text-center space-y-2">
          <Bell className="w-7 h-7 text-[#5B4CE4] mx-auto" />
          <p className="text-sm text-[#5B5F7A]">You're all caught up!</p>
        </SoftCard>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <SoftCard
              key={n.id}
              className={`flex items-start justify-between gap-4 ${
                n.read ? '' : 'border-[#C4B5FD] bg-[#F3F0FF]/50'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <StatusPill tone="indigo">{n.category}</StatusPill>
                  <h3 className="text-sm font-bold text-[#1E1B4B]">{n.title}</h3>
                </div>
                <p className="text-sm text-[#5B5F7A]">{n.body}</p>
              </div>
              {!n.read && (
                <button
                  type="button"
                  onClick={() => void onMarkRead(n.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E4DFFA] text-xs font-semibold text-[#5B4CE4] hover:bg-[#F3F0FF] shrink-0"
                >
                  <Check className="w-3.5 h-3.5" /> Mark Read
                </button>
              )}
            </SoftCard>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfilePage({
  profile,
  onUpdateProfile,
  onSignOut,
}: {
  profile: UserProfile;
  onUpdateProfile: (input: {
    fullName: string;
    institution: string;
    academicLevel: string;
    department: string;
    bio: string;
  }) => Promise<void>;
  onSignOut: () => void;
}) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [institution, setInstitution] = useState(profile.institution);
  const [academicLevel, setAcademicLevel] = useState(profile.academicLevel);
  const [department, setDepartment] = useState(profile.department);
  const [bio, setBio] = useState(profile.bio);
  const [saving, setSaving] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D2D35]">
            {profile.role === 'FACULTY' ? 'Profile & Role' : 'Profile'}
          </h1>
          <p className="text-sm text-[#4B5563]">
            {USER_ROLE_META[profile.role].label} • {profile.institution}
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#FCA5A5] bg-[#FEE2E2] text-xs font-semibold text-[#DC2626] hover:bg-[#FECACA]"
        >
          <LogOut className="w-4 h-4" />{' '}
          {profile.role === 'FACULTY' ? 'Switch Role / Sign Out' : 'Sign Out'}
        </button>
      </div>

      <SoftCard className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0F1] text-[#E15B64] flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-[#1D2D35]">{profile.fullName}</div>
            <div className="text-xs text-[#5B5F7A]">
              {USER_ROLE_META[profile.role].label}
              {profile.rollNumber ? ` • Roll No: ${profile.rollNumber}` : ''}
              {profile.institution ? ` • ${profile.institution}` : ''}
            </div>
          </div>
        </div>
        {profile.role === 'FACULTY' && profile.facultyVerified && (
          <StatusPill tone="mint">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Faculty
          </StatusPill>
        )}
      </SoftCard>

      <SoftCard>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            try {
              await onUpdateProfile({ fullName, institution, academicLevel, department, bio });
            } finally {
              setSaving(false);
            }
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Full Name</label>
            <input
              type="text"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                Institution
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">
                Academic Level
              </label>
              <input
                type="text"
                value={academicLevel}
                onChange={(e) => setAcademicLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5B5F7A] mb-1">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </SoftCard>
    </div>
  );
}
