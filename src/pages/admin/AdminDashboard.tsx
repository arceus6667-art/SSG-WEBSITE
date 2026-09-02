import React, { useEffect, useState, useMemo } from 'react';
import { 
  Users, 
  BookOpen, 
  ClipboardList, 
  CreditCard, 
  FileCheck, 
  Award, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Search,
  Filter,
  RefreshCw,
  X,
  ExternalLink,
  Github,
  Mail,
  FileText,
  Calendar,
  Layers,
  ChevronRight,
  Check,
  AlertCircle,
  Clock4,
  GraduationCap,
  Sparkles,
  Send,
  UserCheck,
  Eye,
  SlidersHorizontal,
  FolderGit2
} from 'lucide-react';
import { PageRoute } from '../../types';
import { 
  fetchAdminDashboardData,
  AdminDashboardMetrics,
  BatchStatistic,
  DomainStatistic,
  ActivityFeedItem,
  AtRiskStudent,
  LOREligibilityRequest,
  AdminDashboardFilters,
  evaluateSubmission,
  evaluateProjectSubmission,
  updatePaymentStatus,
  generateCredential,
  approveLOREligibility,
  nudgeAtRiskStudent,
  extendSubmissionDeadline
} from '../../lib/adminData';

interface AdminDashboardProps {
  onNavigate: (route: PageRoute) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<{
    metrics: AdminDashboardMetrics;
    batchStats: BatchStatistic[];
    domainStats: DomainStatistic[];
    actionCenter: {
      pendingReviews: {
        taskSubmissions: any[];
        projectSubmissions: any[];
      };
      overdueSubmissions: any[];
      certificateRequests: any[];
      lorRequests: LOREligibilityRequest[];
      studentIssues: AtRiskStudent[];
      paymentIssues: any[];
    };
    activityFeed: ActivityFeedItem[];
    allBatches: string[];
    allDomains: string[];
  } | null>(null);

  // Filters State
  const [filters, setFilters] = useState<AdminDashboardFilters>({
    batch: 'all',
    domain: 'all',
    status: 'all',
    timeframe: 'all',
    searchQuery: ''
  });

  // Action Center Active Tab
  const [activeActionTab, setActiveActionTab] = useState<
    'pending_reviews' | 'overdue_tasks' | 'certificates' | 'lor_requests' | 'student_issues' | 'payment_issues'
  >('pending_reviews');

  // Modal State for In-Dashboard Operations
  const [selectedSubmissionForReview, setSelectedSubmissionForReview] = useState<{
    id: string;
    type: 'task' | 'project';
    title: string;
    studentName?: string;
    studentId: string;
    githubUrl?: string;
    liveUrl?: string;
    notes?: string;
  } | null>(null);

  const [reviewScore, setReviewScore] = useState<number>(90);
  const [reviewFeedback, setReviewFeedback] = useState<string>('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  // Nudge Modal State
  const [nudgeTarget, setNudgeTarget] = useState<AtRiskStudent | null>(null);
  const [nudgeMessage, setNudgeMessage] = useState<string>('');
  const [nudgeActionType, setNudgeActionType] = useState<'email_reminder' | 'mentor_checkin' | 'deadline_extension'>('email_reminder');

  // Toast / Status Notification
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4500);
  };

  const loadDashboardData = async (currentFilters: AdminDashboardFilters = filters, isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);

    try {
      const result = await fetchAdminDashboardData(currentFilters);
      setData(result);
    } catch (err) {
      showNotification('Failed to load dashboard data. Please retry.', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData(filters);
  }, [filters]);

  const handleFilterChange = (key: keyof AdminDashboardFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      batch: 'all',
      domain: 'all',
      status: 'all',
      timeframe: 'all',
      searchQuery: ''
    });
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.batch && filters.batch !== 'all') count++;
    if (filters.domain && filters.domain !== 'all') count++;
    if (filters.status && filters.status !== 'all') count++;
    if (filters.timeframe && filters.timeframe !== 'all') count++;
    if (filters.searchQuery && filters.searchQuery.trim().length > 0) count++;
    return count;
  }, [filters]);

  // Action Center Handler: Submit Evaluation
  const handleExecuteEvaluation = async (status: 'approved' | 'revision_requested' | 'rejected') => {
    if (!selectedSubmissionForReview) return;
    setReviewSubmitting(true);
    try {
      if (selectedSubmissionForReview.type === 'task') {
        await evaluateSubmission(
          selectedSubmissionForReview.id,
          status,
          reviewScore,
          reviewFeedback || (status === 'approved' ? 'Great implementation and clean code structure.' : 'Please address requirements.')
        );
      } else {
        await evaluateProjectSubmission(
          selectedSubmissionForReview.id,
          status === 'revision_requested' ? 'changes_requested' : status,
          reviewScore,
          reviewFeedback || (status === 'approved' ? 'Capstone project approved with distinction.' : 'Please fix the noted issues.')
        );
      }
      showNotification(`Submission ${selectedSubmissionForReview.id} successfully marked as ${status.replace('_', ' ')}.`);
      setSelectedSubmissionForReview(null);
      setReviewFeedback('');
      loadDashboardData(filters, true);
    } catch (e: any) {
      showNotification(e?.message || 'Failed to update evaluation.', 'error');
    } finally {
      setReviewSubmitting(false);
    }
  };

  // Action Center Handler: Verify Payment
  const handleVerifyPayment = async (paymentId: string, status: 'verified' | 'rejected') => {
    try {
      await updatePaymentStatus(paymentId, status);
      showNotification(`Payment ${paymentId} has been ${status}.`);
      loadDashboardData(filters, true);
    } catch {
      showNotification('Failed to update payment status.', 'error');
    }
  };

  // Action Center Handler: Issue Credential
  const handleIssueCredential = async (student: any, enrollment: any) => {
    try {
      await generateCredential({
        student_id: student.id,
        student_name: student.full_name,
        internship_title: enrollment.internship_title,
        domain: enrollment.domain,
        grade: 'Grade A+ (Distinction)',
        final_score: 96
      });
      showNotification(`Official verified credential generated for ${student.full_name}.`);
      loadDashboardData(filters, true);
    } catch {
      showNotification('Failed to issue credential.', 'error');
    }
  };

  // Action Center Handler: Approve LOR
  const handleApproveLOR = async (requestId: string, studentId: string) => {
    try {
      await approveLOREligibility(requestId, studentId);
      showNotification(`Letter of Recommendation approved and queued for issuance.`);
      loadDashboardData(filters, true);
    } catch {
      showNotification('Failed to approve LOR request.', 'error');
    }
  };

  // Action Center Handler: Student Academic Nudge
  const handleSendNudge = async () => {
    if (!nudgeTarget) return;
    try {
      await nudgeAtRiskStudent(nudgeTarget.studentId, nudgeActionType, nudgeMessage);
      showNotification(`Academic intervention dispatched to ${nudgeTarget.studentName}.`);
      setNudgeTarget(null);
      setNudgeMessage('');
      loadDashboardData(filters, true);
    } catch {
      showNotification('Failed to dispatch nudge.', 'error');
    }
  };

  // Action Center Handler: Extend Deadline
  const handleExtendDeadline = async (submissionId: string) => {
    try {
      await extendSubmissionDeadline(submissionId, 3);
      showNotification(`Granted 3-day deadline extension for submission ${submissionId}.`);
      loadDashboardData(filters, true);
    } catch {
      showNotification('Failed to extend deadline.', 'error');
    }
  };

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-4">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 text-sm font-medium">Aggregating live operational metrics from database...</p>
      </div>
    );
  }

  const { metrics, batchStats, domainStats, actionCenter, activityFeed, allBatches, allDomains } = data;

  const totalActionItemsCount = 
    actionCenter.pendingReviews.taskSubmissions.length +
    actionCenter.pendingReviews.projectSubmissions.length +
    actionCenter.overdueSubmissions.length +
    actionCenter.certificateRequests.length +
    actionCenter.lorRequests.length +
    actionCenter.studentIssues.length +
    actionCenter.paymentIssues.length;

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl border text-sm font-semibold transition-all ${
          notification.type === 'error'
            ? 'bg-rose-950/90 text-rose-200 border-rose-800 backdrop-blur-md'
            : notification.type === 'info'
            ? 'bg-blue-950/90 text-blue-200 border-blue-800 backdrop-blur-md'
            : 'bg-emerald-950/90 text-emerald-200 border-emerald-800 backdrop-blur-md'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5 text-rose-400" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-2 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER BANNER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
              <ShieldAlert className="w-3.5 h-3.5" /> High-Level Operations & Governance Hub
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Skillset Go Executive Operations
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
              Real-time synchronization across candidate admissions, batch milestones, multi-domain evaluation queues, academic risk detection, and official credential verification.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => loadDashboardData(filters, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all shadow-sm active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-indigo-400' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Live Sync'}
            </button>
            <button
              onClick={() => onNavigate('admin-cohorts')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5" /> Manage Cohorts
            </button>
          </div>
        </div>
      </div>

      {/* GLOBAL FILTER CONSOLE */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/60">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Operational Filters</h2>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                {activeFiltersCount} Active
              </span>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-semibold transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search Candidate, ID, Email..."
              value={filters.searchQuery || ''}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Batch Selector */}
          <div>
            <select
              value={filters.batch || 'all'}
              onChange={(e) => handleFilterChange('batch', e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 capitalize transition-colors"
            >
              <option value="all">All Batches & Cohorts</option>
              {allBatches.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Domain Selector */}
          <div>
            <select
              value={filters.domain || 'all'}
              onChange={(e) => handleFilterChange('domain', e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="all">All Domains ({allDomains.length})</option>
              {allDomains.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Status Selector */}
          <div>
            <select
              value={filters.status || 'all'}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="all">All Enrollment Statuses</option>
              <option value="Active">Active Interns Only</option>
              <option value="Completed">Completed Interns</option>
              <option value="Pending Payment">Pending Payment Approval</option>
              <option value="At Risk">At Risk Flags Only</option>
            </select>
          </div>

          {/* Timeframe Selector */}
          <div>
            <select
              value={filters.timeframe || 'all'}
              onChange={(e) => handleFilterChange('timeframe', e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="all">All Time Records</option>
              <option value="today">Today (Last 24h)</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="this_month">This Month</option>
            </select>
          </div>
        </div>
      </div>

      {/* 12 PRIMARY OPERATIONAL KPI MATRIX */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" /> Operational Metrics & Capacity Matrix
          </h2>
          <span className="text-xs text-slate-500">100% database computed</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
          {/* 1. Total Applications */}
          <div 
            onClick={() => onNavigate('admin-applications')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-indigo-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Total Intake</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Total Applications</span>
              <h3 className="text-xl font-bold text-white mt-0.5">{metrics.totalApplications.toLocaleString()}</h3>
            </div>
          </div>

          {/* 2. Selected Candidates */}
          <div 
            onClick={() => onNavigate('admin-applications')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-emerald-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <UserCheck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Selected</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Selected Candidates</span>
              <h3 className="text-xl font-bold text-white mt-0.5">{metrics.selectedCandidates.toLocaleString()}</h3>
            </div>
          </div>

          {/* 3. Enrolled Students */}
          <div 
            onClick={() => onNavigate('admin-students')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-indigo-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Onboarded</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Enrolled Students</span>
              <h3 className="text-xl font-bold text-white mt-0.5">{metrics.enrolledStudents.toLocaleString()}</h3>
            </div>
          </div>

          {/* 4. Active Interns */}
          <div 
            onClick={() => onNavigate('admin-enrollments')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-cyan-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ClipboardList className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">In Progress</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Active Interns</span>
              <h3 className="text-xl font-bold text-cyan-300 mt-0.5">{metrics.activeInterns.toLocaleString()}</h3>
            </div>
          </div>

          {/* 5. Completed Interns */}
          <div 
            onClick={() => onNavigate('admin-enrollments')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-emerald-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Graduated</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Completed Interns</span>
              <h3 className="text-xl font-bold text-emerald-400 mt-0.5">{metrics.completedInterns.toLocaleString()}</h3>
            </div>
          </div>

          {/* 6. Payment Pending */}
          <div 
            onClick={() => {
              setActiveActionTab('payment_issues');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-amber-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <CreditCard className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">Requires Check</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Payment-Pending</span>
              <h3 className="text-xl font-bold text-amber-300 mt-0.5">{metrics.paymentPendingStudents.toLocaleString()}</h3>
            </div>
          </div>

          {/* 7. Task Submissions Awaiting Review */}
          <div 
            onClick={() => {
              setActiveActionTab('pending_reviews');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-purple-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FileCheck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">Task Queue</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Tasks Awaiting Review</span>
              <h3 className="text-xl font-bold text-purple-300 mt-0.5">{metrics.taskSubmissionsAwaitingReview.toLocaleString()}</h3>
            </div>
          </div>

          {/* 8. Project Submissions Awaiting Review */}
          <div 
            onClick={() => {
              setActiveActionTab('pending_reviews');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-indigo-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FolderGit2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Capstone</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Projects Awaiting Review</span>
              <h3 className="text-xl font-bold text-indigo-300 mt-0.5">{metrics.projectSubmissionsAwaitingReview.toLocaleString()}</h3>
            </div>
          </div>

          {/* 9. Certifications Awaiting Verification */}
          <div 
            onClick={() => {
              setActiveActionTab('certificates');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-purple-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Award className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">Ready to Issue</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Certifications Pending</span>
              <h3 className="text-xl font-bold text-white mt-0.5">{metrics.certificationsAwaitingVerification.toLocaleString()}</h3>
            </div>
          </div>

          {/* 10. Students at Risk */}
          <div 
            onClick={() => {
              setActiveActionTab('student_issues');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-rose-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">Action Needed</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Students at Risk</span>
              <h3 className="text-xl font-bold text-rose-400 mt-0.5">{metrics.studentsAtRisk.toLocaleString()}</h3>
            </div>
          </div>

          {/* 11. Overdue Submissions */}
          <div 
            onClick={() => {
              setActiveActionTab('overdue_tasks');
            }}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-orange-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Clock4 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full">Past Due</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Overdue Submissions</span>
              <h3 className="text-xl font-bold text-orange-300 mt-0.5">{metrics.overdueSubmissions.toLocaleString()}</h3>
            </div>
          </div>

          {/* 12. Total Verified Hours */}
          <div 
            onClick={() => onNavigate('admin-enrollments')}
            className="bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:border-teal-500/40 transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-full">Audit Log</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">Total Verified Hours</span>
              <h3 className="text-xl font-bold text-teal-300 mt-0.5">{metrics.totalVerifiedHours.toLocaleString()} hrs</h3>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION CENTER - CRITICAL OPERATIONAL TRIAGE HUB */}
      <div className="bg-slate-950 p-6 rounded-3xl border border-indigo-500/20 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Action Center Triage
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Pending Platform Actions & Queues</h2>
            <p className="text-slate-400 text-xs">Directly evaluate student submissions, grant extensions, verify payments, and issue credentials.</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Total Pending Tasks:</span>
            <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white font-bold text-xs">
              {totalActionItemsCount}
            </span>
          </div>
        </div>

        {/* Action Center Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
          <button
            onClick={() => setActiveActionTab('pending_reviews')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'pending_reviews'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Pending Reviews</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.pendingReviews.taskSubmissions.length + actionCenter.pendingReviews.projectSubmissions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveActionTab('overdue_tasks')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'overdue_tasks'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Clock4 className="w-3.5 h-3.5" />
            <span>Overdue Tasks</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.overdueSubmissions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveActionTab('certificates')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'certificates'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Certificate Verification</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.certificateRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveActionTab('lor_requests')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'lor_requests'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>LOR Requests</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.lorRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveActionTab('student_issues')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'student_issues'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Students at Risk</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.studentIssues.length}
            </span>
          </button>

          <button
            onClick={() => setActiveActionTab('payment_issues')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeActionTab === 'payment_issues'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Payment Proofs</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-bold">
              {actionCenter.paymentIssues.length}
            </span>
          </button>
        </div>

        {/* TAB 1: PENDING REVIEWS */}
        {activeActionTab === 'pending_reviews' && (
          <div className="space-y-4">
            {actionCenter.pendingReviews.taskSubmissions.length === 0 && actionCenter.pendingReviews.projectSubmissions.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">Review Queue Clean</h4>
                <p className="text-slate-400 text-xs mt-1">All milestone and capstone project submissions have been evaluated.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Task Submissions Queue */}
                {actionCenter.pendingReviews.taskSubmissions.map(sub => (
                  <div key={sub.id} className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 uppercase">
                          Task Milestone
                        </span>
                        <span className="text-[11px] text-slate-500">{new Date(sub.created_at).toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">Task ID: {sub.task_id}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">Notes: {sub.notes || 'No student notes attached.'}</p>
                      
                      {sub.submission_url && (
                        <a 
                          href={sub.submission_url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 hover:underline font-mono"
                        >
                          <Github className="w-3.5 h-3.5" /> Open Submission Link <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold text-slate-400">Student: {sub.student_id}</span>
                      <button
                        onClick={() => {
                          setSelectedSubmissionForReview({
                            id: sub.id,
                            type: 'task',
                            title: `Task Milestone Evaluation (${sub.task_id})`,
                            studentId: sub.student_id,
                            githubUrl: sub.submission_url,
                            notes: sub.notes
                          });
                          setReviewScore(92);
                          setReviewFeedback('');
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all"
                      >
                        Evaluate Submission
                      </button>
                    </div>
                  </div>
                ))}

                {/* Major Project Submissions Queue */}
                {actionCenter.pendingReviews.projectSubmissions.map(proj => (
                  <div key={proj.id} className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase">
                          Major Capstone
                        </span>
                        <span className="text-[11px] text-slate-500">{new Date(proj.created_at).toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{proj.project_title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">{proj.solution_description || proj.problem_statement}</p>
                      
                      <div className="flex items-center gap-3 pt-1">
                        {proj.github_url && (
                          <a href={proj.github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:underline">
                            <Github className="w-3.5 h-3.5" /> GitHub
                          </a>
                        )}
                        {proj.live_url && (
                          <a href={proj.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline">
                            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold text-slate-400">Student: {proj.student_id}</span>
                      <button
                        onClick={() => {
                          setSelectedSubmissionForReview({
                            id: proj.id,
                            type: 'project',
                            title: proj.project_title,
                            studentId: proj.student_id,
                            githubUrl: proj.github_url,
                            liveUrl: proj.live_url,
                            notes: proj.solution_description
                          });
                          setReviewScore(95);
                          setReviewFeedback('');
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all"
                      >
                        Evaluate Capstone
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: OVERDUE TASKS */}
        {activeActionTab === 'overdue_tasks' && (
          <div className="space-y-4">
            {actionCenter.overdueSubmissions.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">Zero Overdue Tasks</h4>
                <p className="text-slate-400 text-xs mt-1">All enrolled students are progressing on schedule within cohort milestones.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {actionCenter.overdueSubmissions.map(sub => (
                  <div key={sub.id} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                          OVERDUE
                        </span>
                        <h4 className="text-sm font-bold text-white">{sub.project_title}</h4>
                      </div>
                      <p className="text-xs text-slate-400">Student Ref: {sub.student_id} • Status: {sub.status}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleExtendDeadline(sub.id)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5"
                      >
                        <Clock className="w-3.5 h-3.5 text-indigo-400" /> Grant 3-Day Extension
                      </button>
                      <button
                        onClick={() => {
                          setNudgeTarget({
                            studentId: sub.student_id,
                            studentName: 'Intern',
                            candidateId: sub.student_id,
                            email: 'student@skillsetgo.com',
                            domain: 'Technical Domain',
                            batchName: 'Active Batch',
                            progress: 25,
                            daysInactive: 7,
                            overdueCount: 1,
                            riskReason: 'Milestone overdue deadline passed',
                            riskLevel: 'medium',
                            lastActivityDate: '2026-08-25'
                          });
                          setNudgeMessage('Your project submission is past due. Please submit your work or request a mentor review.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" /> Send Reminder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CERTIFICATE VERIFICATION */}
        {activeActionTab === 'certificates' && (
          <div className="space-y-4">
            {actionCenter.certificateRequests.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <Award className="w-10 h-10 text-purple-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">All Completed Interns Certified</h4>
                <p className="text-slate-400 text-xs mt-1">No pending credential issuance requests in this filtered view.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {actionCenter.certificateRequests.map((req, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          100% COMPLETE
                        </span>
                        <span className="text-xs font-mono font-bold text-indigo-400">{req.student.candidate_id || 'SG26-FS-000120'}</span>
                      </div>
                      <h4 className="text-base font-bold text-white">{req.student.full_name || 'Candidate'}</h4>
                      <p className="text-xs text-slate-400">{req.enrollment.internship_title} • {req.enrollment.batch_name || 'Batch 2026-A1'}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-300 pt-1">
                        <span>Score: <strong className="text-emerald-400">{req.finalScore}%</strong></span>
                        <span>Track: <strong className="text-indigo-400">{req.enrollment.track}</strong></span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleIssueCredential(req.student, req.enrollment)}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all shadow-md shadow-purple-600/30 flex items-center gap-1.5"
                      >
                        <Award className="w-3.5 h-3.5" /> Verify & Issue Credential
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LOR ELIGIBILITY REQUESTS */}
        {activeActionTab === 'lor_requests' && (
          <div className="space-y-4">
            {actionCenter.lorRequests.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <GraduationCap className="w-10 h-10 text-teal-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">No Pending LOR Requests</h4>
                <p className="text-slate-400 text-xs mt-1">Top-tier students with score &gt; 90% and 60+ verified hours will appear here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {actionCenter.lorRequests.map(lor => (
                  <div key={lor.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                          {lor.recommendationGrade}
                        </span>
                        <span className="text-[11px] text-slate-500">{new Date(lor.requestedAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-base font-bold text-white">{lor.studentName}</h4>
                      <p className="text-xs text-slate-400">{lor.domain} • Candidate ID: <strong className="text-slate-200">{lor.candidateId}</strong></p>
                      
                      <div className="grid grid-cols-3 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                        <div>
                          <span className="text-[10px] text-slate-500 block uppercase">Final Score</span>
                          <span className="text-sm font-bold text-emerald-400">{lor.finalScore}%</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 block uppercase">Verified Hours</span>
                          <span className="text-sm font-bold text-teal-300">{lor.verifiedHours} hrs</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 block uppercase">Projects</span>
                          <span className="text-sm font-bold text-indigo-300">{lor.projectsCompleted} Complete</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                      <span className={`text-[11px] font-semibold capitalize ${lor.status === 'approved' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        Status: {lor.status}
                      </span>
                      {lor.status !== 'approved' ? (
                        <button
                          onClick={() => handleApproveLOR(lor.id, lor.studentId)}
                          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-all shadow-md shadow-teal-600/30 flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve Official LOR
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> LOR Approved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: STUDENTS AT RISK */}
        {activeActionTab === 'student_issues' && (
          <div className="space-y-4">
            {actionCenter.studentIssues.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">No At-Risk Students Flagged</h4>
                <p className="text-slate-400 text-xs mt-1">All active students maintain milestone progression above warning thresholds.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {actionCenter.studentIssues.map(risk => (
                  <div key={risk.studentId} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                          risk.riskLevel === 'high' 
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}>
                          {risk.riskLevel} Risk
                        </span>
                        <h4 className="text-sm font-bold text-white">{risk.studentName}</h4>
                        <span className="text-xs text-slate-500 font-mono">({risk.candidateId})</span>
                      </div>
                      <p className="text-xs text-rose-300/90 font-medium">{risk.riskReason}</p>
                      <p className="text-xs text-slate-400">{risk.domain} • {risk.batchName} • Current Progress: <strong className="text-white">{risk.progress}%</strong></p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setNudgeTarget(risk);
                          setNudgeActionType('mentor_checkin');
                          setNudgeMessage(`Hi ${risk.studentName}, your technical mentor has scheduled a 1-on-1 check-in to assist with your internship milestones.`);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-indigo-400" /> Assign Mentor
                      </button>
                      <button
                        onClick={() => {
                          setNudgeTarget(risk);
                          setNudgeActionType('email_reminder');
                          setNudgeMessage(`Hi ${risk.studentName}, you have pending weekly tasks. Please submit them to maintain active internship status.`);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-all shadow-md shadow-rose-600/30 flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" /> Dispatch Academic Nudge
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PAYMENT ISSUES */}
        {activeActionTab === 'payment_issues' && (
          <div className="space-y-4">
            {actionCenter.paymentIssues.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm font-bold text-white">All Payments Reconciled</h4>
                <p className="text-slate-400 text-xs mt-1">Zero pending manual UPI/Bank transfer proofs awaiting verification.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {actionCenter.paymentIssues.map(pay => (
                  <div key={pay.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          PENDING VERIFICATION
                        </span>
                        <span className="text-base font-bold text-emerald-400">₹{pay.amount}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{pay.student_name}</h4>
                      <p className="text-xs text-slate-400">{pay.internship_title}</p>
                      
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1 font-mono">
                        <div className="text-slate-400">Ref: <span className="text-indigo-300 font-bold">{pay.transaction_reference}</span></div>
                        <div className="text-slate-500">{pay.notes || 'UPI payment proof uploaded.'}</div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                      {pay.proof_url ? (
                        <a 
                          href={pay.proof_url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-xs text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> View Receipt
                        </a>
                      ) : <span />}

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleVerifyPayment(pay.id, 'rejected')}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/80 text-rose-300 text-xs font-semibold border border-slate-700 transition-all"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleVerifyPayment(pay.id, 'verified')}
                          className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all shadow-md shadow-emerald-600/30 flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Verify & Activate
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2 COLUMN SECTION: BATCH STATS & RECENT ACTIVITY FEED */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* BATCH-WISE STATISTICS (2 COLS) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" /> Batch & Cohort Operational Breakdown
            </h3>
            <span className="text-xs text-slate-500">{batchStats.length} Cohorts Active</span>
          </div>

          <div className="space-y-3">
            {batchStats.map(b => (
              <div key={b.batchId} className="bg-slate-950 border border-slate-800/80 p-5 rounded-2xl hover:border-slate-700 transition-all space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                      {b.batchName.slice(-2)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{b.batchName}</h4>
                      <p className="text-[11px] text-slate-400">Duration: {b.startDate} to {b.endDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      b.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {b.status}
                    </span>
                    <span className="text-xs font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                      {b.verifiedTrackPercentage}% Verified Track
                    </span>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 text-center">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Enrolled</span>
                    <span className="text-sm font-bold text-white">{b.totalStudents.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Active</span>
                    <span className="text-sm font-bold text-cyan-300">{b.activeStudents.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Completed</span>
                    <span className="text-sm font-bold text-emerald-400">{b.completedStudents.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Avg Score</span>
                    <span className="text-sm font-bold text-indigo-300">{b.averageScore}%</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-500 block uppercase">Verified Hours</span>
                    <span className="text-sm font-bold text-teal-300">{b.totalVerifiedHours.toLocaleString()}h</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Average Cohort Progress</span>
                    <span className="font-bold text-slate-200">{b.averageProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500" 
                      style={{ width: `${b.averageProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT ACTIVITY FEED (1 COL) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" /> Recent Activity Feed
            </h3>
            <span className="text-xs text-indigo-400 font-semibold">Live Audit</span>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4 max-h-[620px] overflow-y-auto">
            {activityFeed.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">No recent activity events recorded.</p>
            ) : (
              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {activityFeed.map(act => (
                  <div key={act.id} className="relative space-y-1">
                    <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{act.title}</span>
                      <span className="text-[10px] text-slate-500 whitespace-nowrap">
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{act.description}</p>
                    
                    {act.studentName && (
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="text-[10px] font-semibold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                          {act.studentName}
                        </span>
                        {act.status && (
                          <span className="text-[10px] text-slate-400">
                            Status: <strong className="text-slate-300">{act.status}</strong>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DOMAIN-WISE STATISTICS SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" /> Domain-Wise Internship Performance Analytics
          </h3>
          <span className="text-xs text-slate-500">Curriculum &amp; completion benchmarks</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {domainStats.map((dom, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800/80 p-5 rounded-2xl hover:border-indigo-500/30 transition-all flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Domain #{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-emerald-400">{dom.completionRate}% Completion Rate</span>
                </div>

                <h4 className="text-sm font-bold text-white">{dom.domainName}</h4>

                <div className="grid grid-cols-3 gap-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 text-center">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Candidates</span>
                    <span className="text-sm font-bold text-white">{dom.totalStudents.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Avg Score</span>
                    <span className="text-sm font-bold text-indigo-300">{dom.averageScore}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Hours Logged</span>
                    <span className="text-sm font-bold text-teal-300">{dom.totalVerifiedHours.toLocaleString()}h</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Milestone Completion Pace</span>
                  <span className="font-semibold text-slate-200">{dom.averageProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 rounded-full" 
                    style={{ width: `${dom.averageProgress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SUBMISSION REVIEW MODAL */}
      {selectedSubmissionForReview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Evaluate {selectedSubmissionForReview.type === 'project' ? 'Capstone Project' : 'Milestone Task'}</h3>
              </div>
              <button 
                onClick={() => setSelectedSubmissionForReview(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block font-semibold">Title:</span>
                <span className="text-white font-bold text-sm">{selectedSubmissionForReview.title}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Student ID:</span>
                <span className="text-indigo-300 font-mono">{selectedSubmissionForReview.studentId}</span>
              </div>
              {selectedSubmissionForReview.notes && (
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-slate-300">
                  {selectedSubmissionForReview.notes}
                </div>
              )}
              <div className="flex items-center gap-3 pt-1">
                {selectedSubmissionForReview.githubUrl && (
                  <a href={selectedSubmissionForReview.githubUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1 font-semibold">
                    <Github className="w-3.5 h-3.5" /> Open Code Repo
                  </a>
                )}
                {selectedSubmissionForReview.liveUrl && (
                  <a href={selectedSubmissionForReview.liveUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1 font-semibold">
                    <ExternalLink className="w-3.5 h-3.5" /> View Live Deployment
                  </a>
                )}
              </div>
            </div>

            {/* Score Slider */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">Assigned Score (0 - 100)</label>
                <span className="text-base font-bold text-indigo-400">{reviewScore}/100</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={reviewScore}
                onChange={(e) => setReviewScore(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Feedback Textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Evaluator Feedback & Code Review Comments</label>
              <textarea
                rows={3}
                placeholder="Enter feedback on code quality, architecture, and deliverables..."
                value={reviewFeedback}
                onChange={(e) => setReviewFeedback(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Decision Buttons */}
            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleExecuteEvaluation('revision_requested')}
                disabled={reviewSubmitting}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-slate-700 transition-all"
              >
                Request Revisions
              </button>
              <button
                type="button"
                onClick={() => handleExecuteEvaluation('approved')}
                disabled={reviewSubmitting}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" /> Approve Submission
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NUDGE MODAL */}
      {nudgeTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-white">Academic Intervention</h3>
              </div>
              <button onClick={() => setNudgeTarget(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-slate-300">
                Intervention Target: <strong className="text-white">{nudgeTarget.studentName}</strong> ({nudgeTarget.candidateId})
              </p>
              <p className="text-slate-400">{nudgeTarget.domain} • Current Progress: {nudgeTarget.progress}%</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Action Type</label>
              <select
                value={nudgeActionType}
                onChange={(e: any) => setNudgeActionType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="email_reminder">Automated Email Reminder</option>
                <option value="mentor_checkin">Assign Mentor 1-on-1 Check-in</option>
                <option value="deadline_extension">Milestone Deadline Extension</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Custom Intervention Message</label>
              <textarea
                rows={3}
                value={nudgeMessage}
                onChange={(e) => setNudgeMessage(e.target.value)}
                placeholder="Message explaining next steps and support availability..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNudgeTarget(null)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendNudge}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Dispatch Intervention
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
