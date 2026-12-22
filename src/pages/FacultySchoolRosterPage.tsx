import React, { useEffect, useState } from 'react';
import {
  Building2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ErrorBanner, SoftCard, StatusPill } from '../components/Common';
import type { SchoolCatalogEntry, SchoolRosterStudent } from '../../shared/schoolRoster.mjs';
import type { UserProfile } from '../types/models';

export function FacultySchoolRosterPage({ profile }: { profile: UserProfile }) {
  const [schools, setSchools] = useState<SchoolCatalogEntry[]>([]);
  const [students, setStudents] = useState<SchoolRosterStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSchoolCode, setSelectedSchoolCode] = useState<string>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | '8th' | '9th'>('ALL');
  const [search, setSearch] = useState('');
  const [showPasswords, setShowPasswords] = useState(true);

  useEffect(() => {
    if (profile.role !== 'ADMIN') return;
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/faculty/school-roster', { credentials: 'include' });
        const data = (await res.json()) as {
          schools?: SchoolCatalogEntry[];
          students?: SchoolRosterStudent[];
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load school roster.');
        }
        if (active) {
          setSchools(data.schools || []);
          setStudents(data.students || []);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to fetch school roster.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [profile.role]);

  if (profile.role !== 'ADMIN') {
    return null;
  }

  const filtered = students.filter((st) => {
    const matchSchool = selectedSchoolCode === 'ALL' || st.schoolCode === selectedSchoolCode;
    const matchClass = classFilter === 'ALL' || st.classGrade.includes(classFilter);
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      st.fullName.toLowerCase().includes(q) ||
      st.username.toLowerCase().includes(q) ||
      st.rollNo.toLowerCase().includes(q) ||
      st.schoolCode.toLowerCase().includes(q) ||
      st.schoolName.toLowerCase().includes(q);
    return matchSchool && matchClass && matchSearch;
  });

  const downloadCsv = () => {
    const headers = [
      'S.No',
      'School Code',
      'School Name',
      'Student Name',
      'Class',
      'Roll No',
      'Username',
      'Password',
      'Recovery Code',
    ];
    const lines = [
      headers.join(','),
      ...filtered.map((st) =>
        [
          st.sno,
          st.schoolCode,
          `"${st.schoolName.replace(/"/g, '""')}"`,
          `"${st.fullName.replace(/"/g, '""')}"`,
          st.classGrade,
          st.rollNo,
          st.username,
          st.defaultPassword,
          st.recoveryCode,
        ].join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const suffix = selectedSchoolCode === 'ALL' ? 'all_schools' : selectedSchoolCode.toLowerCase();
    a.download = `${suffix}_student_credentials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F1] border border-[#FECDD3] text-[#E15B64] text-[11px] font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Administrator Only · Pre-Provisioned School Accounts
          </span>
          <h1 className="text-2xl font-extrabold text-[#1D2D35]">
            School Codes &amp; Student Credentials
          </h1>
          <p className="text-sm text-[#4B5563]">
            Manage unique school codes and distribute assigned usernames &amp; passwords to school students.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowPasswords((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FFF0F1] text-xs font-bold text-[#1D2D35]"
          >
            {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showPasswords ? 'Mask Passwords' : 'Show Passwords'}
          </button>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={downloadCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F28B82] hover:bg-[#EC756C] text-white text-xs font-bold shadow-xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" /> Download CSV ({filtered.length})
          </button>
        </div>
      </div>

      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      {/* 5 School Cards with Unique School Codes */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
        {schools.map((sc) => {
          const active = selectedSchoolCode === sc.schoolCode;
          return (
            <button
              key={sc.schoolCode}
              type="button"
              onClick={() =>
                setSelectedSchoolCode((prev) => (prev === sc.schoolCode ? 'ALL' : sc.schoolCode))
              }
              className={`text-left p-4 rounded-2xl border transition space-y-2 ${
                active
                  ? 'border-[#F28B82] bg-[#FFF5F5] shadow-sm'
                  : 'border-[#E5E7EB] bg-white hover:border-[#FECDD3]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F1] border border-[#FECDD3] text-[#E15B64] text-[11px] font-extrabold font-mono">
                  {sc.schoolCode}
                </span>
                <StatusPill tone={active ? 'indigo' : 'slate'}>{sc.studentCount} students</StatusPill>
              </div>
              <div className="font-bold text-sm text-[#1D2D35] flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#F28B82] shrink-0" />
                <span className="truncate">{sc.schoolName}</span>
              </div>
              <div className="text-[11px] text-[#4B5563] space-y-0.5">
                <div>
                  Format: <code className="font-mono font-bold text-[#1D2D35]">{sc.shortPrefix}801+ / {sc.shortPrefix}901+</code>
                </div>
                {sc.principalName && <div>Principal: {sc.principalName}</div>}
                {sc.mappedCollege && <div>College: {sc.mappedCollege}</div>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Filters & Credentials Table */}
      <SoftCard className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name, username, roll no, or school code..."
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-sm"
            />
          </div>

          <select
            value={selectedSchoolCode}
            onChange={(e) => setSelectedSchoolCode(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-xs font-bold text-[#1D2D35]"
          >
            <option value="ALL">All Schools ({students.length})</option>
            {schools.map((sc) => (
              <option key={sc.schoolCode} value={sc.schoolCode}>
                {sc.schoolName} ({sc.schoolCode})
              </option>
            ))}
          </select>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value as 'ALL' | '8th' | '9th')}
            className="px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-xs font-bold text-[#1D2D35]"
          >
            <option value="ALL">All Classes</option>
            <option value="8th">Class 8th</option>
            <option value="9th">Class 9th</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-[#5B384A]">
          <span className="flex items-center gap-1.5 font-semibold">
            <Users className="w-3.5 h-3.5 text-[#C2185B]" /> Showing {filtered.length} of {students.length} school students
          </span>
          <span className="flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5 text-[#C2185B]" /> Visible to Administrator only
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#4B5563]">Loading school student credentials...</div>
        ) : (
          <div className="max-h-[540px] overflow-auto rounded-2xl border border-[#F3CFD9]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFF0F5] text-[#4A142C] sticky top-0 z-10 border-b border-[#F5C6D6]">
                <tr>
                  <th className="px-3 py-2.5">S.No</th>
                  <th className="px-3 py-2.5">School Code</th>
                  <th className="px-3 py-2.5">School Name</th>
                  <th className="px-3 py-2.5">Student Name</th>
                  <th className="px-3 py-2.5">Class</th>
                  <th className="px-3 py-2.5">Roll No</th>
                  <th className="px-3 py-2.5">Username</th>
                  <th className="px-3 py-2.5">Password</th>
                  <th className="px-3 py-2.5">Recovery Code</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7DCE6] bg-white">
                {filtered.map((st, idx) => (
                  <tr key={st.username} className="hover:bg-[#FFF7F9]">
                    <td className="px-3 py-2 font-mono text-[#7A5466]">{idx + 1}</td>
                    <td className="px-3 py-2 font-mono font-bold text-[#BE185D]">{st.schoolCode}</td>
                    <td className="px-3 py-2 font-medium text-[#5B384A]">{st.schoolName}</td>
                    <td className="px-3 py-2 font-bold text-[#4A142C]">{st.fullName}</td>
                    <td className="px-3 py-2">{st.classGrade}</td>
                    <td className="px-3 py-2 font-mono text-[#5B384A]">{st.rollNo}</td>
                    <td className="px-3 py-2 font-mono font-bold text-[#4A142C]">{st.username}</td>
                    <td className="px-3 py-2 font-mono font-bold text-[#C2185B]">
                      {showPasswords ? st.defaultPassword : '••••••••'}
                    </td>
                    <td className="px-3 py-2 font-mono text-[#7A5466]">{st.recoveryCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SoftCard>
    </div>
  );
}
