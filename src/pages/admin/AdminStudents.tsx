import React, { useEffect, useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Mail, 
  Building, 
  Calendar, 
  Award, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Compass, 
  Filter, 
  Layers, 
  Clock, 
  ChevronDown, 
  ArrowUpDown, 
  CheckSquare, 
  UserCheck, 
  Edit3, 
  MoreVertical, 
  Download,
  Flame,
  Shield,
  BookOpen
} from 'lucide-react';
import { StudentProfile, Enrollment, Cohort, StudentApplication } from '../../types';
import { 
  fetchAllStudents, 
  fetchAllEnrollments, 
  fetchAllCohorts, 
  fetchAllApplications, 
  adminApproveApplication, 
  adminRejectApplication 
} from '../../lib/adminData';
import { updateStudentProfile, resendVerificationEmail } from '../../lib/studentData';
import { StudentDetailModal } from '../../components/admin/StudentDetailModal';

export const AdminStudents: React.FC = () => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Search, Filters & Sorting state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatchFilter, setSelectedBatchFilter] = useState('ALL');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState('ALL');
  const [selectedTrackFilter, setSelectedTrackFilter] = useState<'ALL' | 'Free' | 'Verified'>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'ALL' | 'Active' | 'Completed' | 'Suspended'>('ALL');
  const [selectedVerifyFilter, setSelectedVerifyFilter] = useState<'ALL' | 'Verified' | 'Pending'>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'candidate_id' | 'recent' | 'progress'>('recent');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Modal inspection state
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const [s, e, c, a] = await Promise.all([
      fetchAllStudents(),
      fetchAllEnrollments(),
      fetchAllCohorts(),
      fetchAllApplications()
    ]);
    setStudents(s);
    setEnrollments(e);
    setCohorts(c);
    setApplications(a);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter & Sort Logic
  const filteredAndSortedStudents = useMemo(() => {
    return students
      .filter((st) => {
        // Text Search
        const matchesSearch = 
          !searchQuery.trim() ||
          st.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          st.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          st.college?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          st.candidate_id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          st.selected_domain?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          st.phone?.includes(searchQuery);

        if (!matchesSearch) return false;

        // Batch Filter
        if (selectedBatchFilter !== 'ALL') {
          if (st.batch_id !== selectedBatchFilter && st.batch_name !== selectedBatchFilter) {
            return false;
          }
        }

        // Domain Filter
        if (selectedDomainFilter !== 'ALL') {
          if (st.selected_domain !== selectedDomainFilter) {
            return false;
          }
        }

        // Student Enrollment match
        const studentEnrollment = enrollments.find(e => e.student_id === st.id);

        // Track Filter
        if (selectedTrackFilter !== 'ALL') {
          const track = studentEnrollment?.track || 'Verified';
          if (track !== selectedTrackFilter) return false;
        }

        // Status Filter
        if (selectedStatusFilter !== 'ALL') {
          const status = studentEnrollment?.status || 'Active';
          if (status !== selectedStatusFilter) return false;
        }

        // Verification Filter
        if (selectedVerifyFilter !== 'ALL') {
          const isVerified = st.email_verified !== false;
          if (selectedVerifyFilter === 'Verified' && !isVerified) return false;
          if (selectedVerifyFilter === 'Pending' && isVerified) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          const valA = (a.full_name || '').toLowerCase();
          const valB = (b.full_name || '').toLowerCase();
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        if (sortBy === 'candidate_id') {
          const valA = a.candidate_id || '';
          const valB = b.candidate_id || '';
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        if (sortBy === 'progress') {
          const enrA = enrollments.find(e => e.student_id === a.id)?.progress || 0;
          const enrB = enrollments.find(e => e.student_id === b.id)?.progress || 0;
          return sortOrder === 'asc' ? enrA - enrB : enrB - enrA;
        }
        // recent
        const dateA = new Date(a.created_at || 0).getTime();
        const dateB = new Date(b.created_at || 0).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      });
  }, [
    students,
    enrollments,
    searchQuery,
    selectedBatchFilter,
    selectedDomainFilter,
    selectedTrackFilter,
    selectedStatusFilter,
    selectedVerifyFilter,
    sortBy,
    sortOrder
  ]);

  // Quick Inline Actions
  const handleToggleVerification = async (st: StudentProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = !st.email_verified;
    await updateStudentProfile(st.id, { 
      email_verified: newStatus,
      email_verified_at: newStatus ? new Date().toISOString() : undefined 
    });
    
    setStudents(prev => prev.map(s => s.id === st.id ? { ...s, email_verified: newStatus } : s));
    setActionSuccess(`Email verification status updated for ${st.full_name}.`);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  const handleResendVerification = async (st: StudentProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    await resendVerificationEmail(st.email, st.full_name, st.candidate_id);
    setActionSuccess(`Verification email dispatched to ${st.email}.`);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  // KPI Metrics Calculation
  const totalStudents = students.length;
  const verifiedCount = students.filter(s => s.email_verified !== false).length;
  const activeCount = enrollments.filter(e => e.status === 'Active').length;
  const completedCount = enrollments.filter(e => e.status === 'Completed').length;
  const suspendedCount = enrollments.filter(e => e.status === 'Suspended').length;

  const domainsList = [
    'Full-Stack Web Engineering',
    'Artificial Intelligence & Machine Learning',
    'Data Science & Analytics',
    'Cloud Computing & DevOps',
    'Cybersecurity & Ethical Hacking',
    'Mobile Application Engineering',
    'UI/UX & Product Design'
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Loading Student Records &amp; Audits...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* PAGE HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Student Management</h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {totalStudents} Candidates
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Search, filter, assign cohorts, evaluate submissions, verify hours, and execute audited administrative operations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={loadData}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Refresh database records"
          >
            <RefreshCw className="w-4 h-4 text-indigo-400" /> Refresh
          </button>
        </div>
      </div>

      {/* ACTION BANNER */}
      {actionSuccess && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold rounded-2xl flex items-center gap-2 shadow-lg shadow-emerald-950/40">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* KPI METRIC TILES */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Registered</div>
          <div className="text-2xl font-bold text-white mt-1">{totalStudents}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Across all cohorts</div>
        </div>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Verified Identity</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{verifiedCount}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">{((verifiedCount / (totalStudents || 1)) * 100).toFixed(0)}% verification rate</div>
        </div>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Active Interns</div>
          <div className="text-2xl font-bold text-indigo-400 mt-1">{activeCount}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">In current sprint cycle</div>
        </div>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Completed Interns</div>
          <div className="text-2xl font-bold text-purple-400 mt-1">{completedCount}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Graduated with credentials</div>
        </div>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl col-span-2 sm:col-span-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Suspended / Paused</div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{suspendedCount}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Pending remediation</div>
        </div>
      </div>

      {/* FILTER & SEARCH CONTROL BAR */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, Candidate ID (e.g. SG26-FS-000120), email, college..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
              <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="recent">Most Recent</option>
                <option value="name">Name (A-Z)</option>
                <option value="candidate_id">Candidate ID</option>
                <option value="progress">Roadmap Progress</option>
              </select>
              <button
                onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                className="ml-1 text-[10px] font-bold px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded"
              >
                {sortOrder.toUpperCase()}
              </button>
            </div>
          </div>
        </div>

        {/* Multifaceted Filter Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1 text-xs">
          {/* Batch Selector */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Batch / Cohort</label>
            <select
              value={selectedBatchFilter}
              onChange={(e) => setSelectedBatchFilter(e.target.value)}
              className="w-full p-2 bg-slate-900 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Batches</option>
              {cohorts.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Domain Selector */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Domain Track</label>
            <select
              value={selectedDomainFilter}
              onChange={(e) => setSelectedDomainFilter(e.target.value)}
              className="w-full p-2 bg-slate-900 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Domains</option>
              {domainsList.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Track Filter */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Track Tier</label>
            <select
              value={selectedTrackFilter}
              onChange={(e) => setSelectedTrackFilter(e.target.value as any)}
              className="w-full p-2 bg-slate-900 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Tracks</option>
              <option value="Verified">Verified Track</option>
              <option value="Free">Free Track</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Enrollment Status</label>
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value as any)}
              className="w-full p-2 bg-slate-900 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          {/* Email Verification Filter */}
          <div className="col-span-2 sm:col-span-1">
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Identity Verification</label>
            <select
              value={selectedVerifyFilter}
              onChange={(e) => setSelectedVerifyFilter(e.target.value as any)}
              className="w-full p-2 bg-slate-900 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Identity States</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* STUDENTS TABLE & LIST VIEW */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="p-4">Candidate &amp; Reference ID</th>
                <th className="p-4">Domain &amp; Cohort</th>
                <th className="p-4">College &amp; Degree</th>
                <th className="p-4">Identity &amp; Track</th>
                <th className="p-4">Roadmap Progress</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredAndSortedStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-500">
                    <Users className="w-8 h-8 mx-auto mb-2 text-slate-600 opacity-50" />
                    <p className="font-semibold">No students found matching your filters.</p>
                    <p className="text-[11px] text-slate-600 mt-1">Try resetting the search terms or cohort selectors.</p>
                  </td>
                </tr>
              ) : (
                filteredAndSortedStudents.map((st) => {
                  const studentEnrollment = enrollments.find(e => e.student_id === st.id);
                  const isVerified = st.email_verified !== false;
                  const progress = studentEnrollment?.progress || 0;
                  const track = studentEnrollment?.track || 'Verified';
                  const status = studentEnrollment?.status || 'Active';

                  return (
                    <tr 
                      key={st.id}
                      onClick={() => setSelectedStudentId(st.id)}
                      className="hover:bg-slate-900/50 transition-colors cursor-pointer group"
                    >
                      {/* Candidate Column */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-sm shrink-0">
                            {st.full_name?.charAt(0) || 'S'}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors">
                              {st.full_name}
                            </div>
                            <div className="font-mono text-[11px] text-indigo-400 font-bold mt-0.5">
                              {st.candidate_id || 'SG26-FS-000120'}
                            </div>
                            <div className="text-[11px] text-slate-500">{st.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Domain & Batch Column */}
                      <td className="p-4">
                        <div className="text-slate-200 font-semibold text-xs truncate max-w-[200px]">
                          {st.selected_domain || 'Full-Stack Web Engineering'}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          <span>{st.batch_name || 'Batch 2026-A1'}</span>
                        </div>
                      </td>

                      {/* College Column */}
                      <td className="p-4">
                        <div className="text-slate-300 font-medium truncate max-w-[180px]">
                          {st.college || 'Engineering Institute'}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {st.degree || 'B.Tech'} {st.branch ? `• ${st.branch}` : ''}
                        </div>
                      </td>

                      {/* Identity & Track Column */}
                      <td className="p-4 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isVerified 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {isVerified ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                            {isVerified ? 'Verified' : 'Pending'}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                            {track}
                          </span>
                        </div>
                        <div>
                          <span className={`text-[10px] font-semibold ${
                            status === 'Completed' ? 'text-purple-400' : status === 'Suspended' ? 'text-red-400' : 'text-indigo-400'
                          }`}>
                            Status: {status}
                          </span>
                        </div>
                      </td>

                      {/* Roadmap Progress Column */}
                      <td className="p-4">
                        <div className="w-36 space-y-1">
                          <div className="flex justify-between text-[11px] font-bold">
                            <span className="text-slate-400">Roadmap</span>
                            <span className="text-indigo-400">{progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-linear-to-r from-indigo-500 to-emerald-500"
                              style={{ width: `${Math.min(100, progress)}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Action Column */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => setSelectedStudentId(st.id)}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-all"
                          >
                            Manage Profile
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPREHENSIVE TABBED STUDENT PROFILE MODAL */}
      {selectedStudentId && (
        <StudentDetailModal
          isOpen={Boolean(selectedStudentId)}
          onClose={() => setSelectedStudentId(null)}
          studentId={selectedStudentId}
          cohorts={cohorts}
          onDataUpdated={loadData}
          adminName="Lead Admin Operations"
        />
      )}
    </div>
  );
};
