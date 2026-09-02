import React, { useEffect, useState } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Building, 
  GraduationCap, 
  Calendar, 
  Compass, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Award, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  Layers, 
  ExternalLink, 
  ChevronRight, 
  History, 
  PlusCircle, 
  Edit3, 
  UserCheck, 
  Lock, 
  Unlock, 
  Download, 
  DollarSign,
  Send,
  AlertTriangle,
  Flame,
  Star,
  Check,
  RefreshCw
} from 'lucide-react';
import { 
  StudentProfile, 
  Enrollment, 
  StudentApplication, 
  TaskSubmission, 
  StudentProjectSubmission, 
  Credential, 
  HourLog, 
  AttendanceRecord, 
  Evaluation, 
  MentorFeedback, 
  DocumentRecord, 
  AppNotification, 
  Cohort 
} from '../../types';
import { 
  fetchFullStudentDetails, 
  adminApprovePayment, 
  adminMarkAttendance, 
  adminAddEvaluation, 
  adminAddMentorFeedback 
} from '../../lib/adminData';
import { updateStudentProfile, resendVerificationEmail } from '../../lib/studentData';
import { AuditLogEntry } from '../../lib/auditLog';
import { 
  AssignBatchModal, 
  AssignDomainModal, 
  ManualCorrectionModal, 
  SuspendReactivateModal, 
  AssignReviewerModal, 
  LogHoursModal 
} from './StudentActionModals';

interface StudentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  cohorts: Cohort[];
  onDataUpdated: () => void;
  adminName?: string;
}

type TabType = 
  | 'overview' 
  | 'enrollment' 
  | 'tasks' 
  | 'projects' 
  | 'evaluations' 
  | 'hours_attendance' 
  | 'credentials_lor' 
  | 'mentor_feedback' 
  | 'documents' 
  | 'audit_trail';

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  isOpen,
  onClose,
  studentId,
  cohorts,
  onDataUpdated,
  adminName = 'Admin Operations'
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Loaded relational data
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [application, setApplication] = useState<StudentApplication | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [tasks, setTasks] = useState<TaskSubmission[]>([]);
  const [projects, setProjects] = useState<StudentProjectSubmission[]>([]);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [hourLogs, setHourLogs] = useState<HourLog[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [mentorFeedbacks, setMentorFeedbacks] = useState<MentorFeedback[]>([]);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);

  // Sub-modal states
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showDomainModal, setShowDomainModal] = useState(false);
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showReviewerModal, setShowReviewerModal] = useState(false);
  const [showLogHoursModal, setShowLogHoursModal] = useState(false);

  // Quick feedback form state
  const [showAddFeedback, setShowAddFeedback] = useState(false);
  const [newFeedbackData, setNewFeedbackData] = useState({
    mentor_name: 'Dr. Aris Thorne',
    strengths: '',
    areas_for_improvement: '',
    action_items: '',
    is_private_mentor_note: false
  });

  const loadStudentData = async () => {
    setLoading(true);
    const details = await fetchFullStudentDetails(studentId);
    setStudent(details.student);
    setApplication(details.application);
    setEnrollments(details.enrollments);
    setTasks(details.tasks);
    setProjects(details.projects);
    setCredentials(details.credentials);
    setHourLogs(details.hourLogs);
    setAttendance(details.attendance);
    setEvaluations(details.evaluations);
    setMentorFeedbacks(details.mentorFeedbacks);
    setDocuments(details.documents);
    setNotifications(details.notifications);
    setAuditLogs(details.auditLogs);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && studentId) {
      loadStudentData();
    }
  }, [isOpen, studentId]);

  if (!isOpen) return null;

  const handleActionSuccess = (message: string) => {
    setActionSuccess(message);
    loadStudentData();
    onDataUpdated();
    setTimeout(() => setActionSuccess(null), 4000);
  };

  const handleToggleVerification = async () => {
    if (!student) return;
    const newStatus = !student.email_verified;
    await updateStudentProfile(student.id, {
      email_verified: newStatus,
      email_verified_at: newStatus ? new Date().toISOString() : undefined
    });
    handleActionSuccess(`Email verification status set to ${newStatus ? 'Verified' : 'Unverified'}.`);
  };

  const handleResendLink = async () => {
    if (!student) return;
    await resendVerificationEmail(student.email, student.full_name, student.candidate_id);
    handleActionSuccess(`Verification link resent to ${student.email}.`);
  };

  const handleSaveFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    await adminAddMentorFeedback(
      student.id,
      {
        mentor_name: newFeedbackData.mentor_name,
        strengths: newFeedbackData.strengths ? newFeedbackData.strengths.split('\n').filter(s => s.trim()) : ['Consistent performance'],
        areas_for_improvement: newFeedbackData.areas_for_improvement ? newFeedbackData.areas_for_improvement.split('\n').filter(s => s.trim()) : [],
        action_items: newFeedbackData.action_items ? newFeedbackData.action_items.split('\n').filter(s => s.trim()) : ['Continue roadmap progress'],
        is_private_mentor_note: newFeedbackData.is_private_mentor_note
      },
      adminName
    );
    setShowAddFeedback(false);
    setNewFeedbackData({
      mentor_name: 'Dr. Aris Thorne',
      strengths: '',
      areas_for_improvement: '',
      action_items: '',
      is_private_mentor_note: false
    });
    handleActionSuccess('Mentor feedback added and recorded in audit trail.');
  };

  const primaryEnrollment = enrollments[0];
  const totalVerifiedHours = hourLogs
    .filter(h => h.verified_by_mentor !== false)
    .reduce((acc, curr) => acc + (Number(curr.hours_spent) || 0), 0);

  const tabs: { id: TabType; label: string; count?: number; icon: any }[] = [
    { id: 'overview', label: 'Overview & Application', icon: User },
    { id: 'enrollment', label: 'Enrollment & Roadmap', icon: Layers },
    { id: 'tasks', label: 'Tasks', count: tasks.length, icon: CheckCircle2 },
    { id: 'projects', label: 'Projects', count: projects.length, icon: Compass },
    { id: 'evaluations', label: 'Evaluations & Scores', count: evaluations.length, icon: Award },
    { id: 'hours_attendance', label: 'Hours & Attendance', count: hourLogs.length + attendance.length, icon: Clock },
    { id: 'credentials_lor', label: 'Certifications & LOR', count: credentials.length, icon: ShieldCheck },
    { id: 'mentor_feedback', label: 'Mentor Notes', count: mentorFeedbacks.length, icon: MessageSquare },
    { id: 'documents', label: 'Documents & Logs', count: documents.length + notifications.length, icon: FileText },
    { id: 'audit_trail', label: 'Audit History', count: auditLogs.length, icon: History }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh] my-auto animate-fadeIn">
        
        {/* MODAL HEADER */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-lg shadow-indigo-600/20">
              {student?.full_name?.charAt(0) || 'S'}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-white tracking-tight">{student?.full_name || 'Student Profile'}</h2>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-800">
                  {student?.candidate_id || 'SG26-CANDIDATE'}
                </span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  student?.email_verified !== false 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {student?.email_verified !== false ? 'Verified Identity' : 'Pending Verification'}
                </span>
                {primaryEnrollment?.status && (
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    primaryEnrollment.status === 'Suspended'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}>
                    {primaryEnrollment.status} Track ({primaryEnrollment.track || 'Verified'})
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                <span>{student?.email}</span>
                <span>•</span>
                <span>{student?.selected_domain || 'Full-Stack Web Engineering'}</span>
                <span>•</span>
                <span>{student?.batch_name || 'Batch 2026-A1'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => setShowCorrectionModal(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5 text-indigo-400" /> Correct Data
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* NOTIFICATION BANNER */}
        {actionSuccess && (
          <div className="p-3 bg-emerald-950/80 border-b border-emerald-800 text-emerald-300 text-xs font-bold flex items-center gap-2 px-6 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* TAB NAVIGATION */}
        <div className="flex items-center gap-1 px-4 sm:px-6 border-b border-slate-800 overflow-x-auto bg-slate-900/30 shrink-0">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-3.5 text-xs font-semibold whitespace-nowrap flex items-center gap-2 border-b-2 transition-all ${
                  isActive 
                    ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5' 
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB CONTENT (SCROLLABLE) */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-950">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : !student ? (
            <div className="text-center py-12 text-slate-500">Student record not found.</div>
          ) : (
            <>
              {/* TAB 1: OVERVIEW & APPLICATION */}
              {activeTab === 'overview' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Quick Admin Action Toolbar */}
                  <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-bold text-slate-300">Quick Administrative Operations:</div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setShowBatchModal(true)}
                        className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" /> Reassign Batch
                      </button>
                      <button
                        onClick={() => setShowDomainModal(true)}
                        className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Compass className="w-3.5 h-3.5" /> Change Domain
                      </button>
                      <button
                        onClick={() => setShowReviewerModal(true)}
                        className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Assign Reviewer
                      </button>
                      <button
                        onClick={() => setShowLogHoursModal(true)}
                        className="px-3 py-1.5 bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Clock className="w-3.5 h-3.5" /> Log Hours
                      </button>
                      {primaryEnrollment && (
                        <button
                          onClick={() => setShowSuspendModal(true)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
                            primaryEnrollment.status === 'Suspended'
                              ? 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border-emerald-500/30'
                              : 'bg-red-600/20 hover:bg-red-600/30 text-red-300 border-red-500/30'
                          }`}
                        >
                          {primaryEnrollment.status === 'Suspended' ? (
                            <><Unlock className="w-3.5 h-3.5" /> Reactivate Enrollment</>
                          ) : (
                            <><Lock className="w-3.5 h-3.5" /> Suspend Enrollment</>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Profile & Academic Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-indigo-400" /> Personal &amp; Contact
                      </h4>
                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-slate-500 block">Full Legal Name</span>
                          <span className="font-semibold text-white">{student.full_name}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Primary Email</span>
                          <span className="font-semibold text-slate-200">{student.email}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Phone Number</span>
                          <span className="font-semibold text-slate-200">{student.phone || 'Not provided'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Candidate Reference ID</span>
                          <span className="font-mono font-bold text-indigo-400">{student.candidate_id || 'Pending Generation'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> Academic Background
                      </h4>
                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-slate-500 block">College / University</span>
                          <span className="font-semibold text-white">{student.college || 'Engineering Institute'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Degree &amp; Specialization</span>
                          <span className="font-semibold text-slate-200">{student.degree || 'B.Tech'} {student.branch ? `• ${student.branch}` : ''}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Academic Year</span>
                          <span className="font-semibold text-slate-200">{student.academic_year || '3rd Year'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">LinkedIn &amp; GitHub</span>
                          <div className="flex gap-2 mt-1">
                            {student.github_url && (
                              <a href={student.github_url} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1">
                                GitHub <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                            {student.linkedin_url && (
                              <a href={student.linkedin_url} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1">
                                LinkedIn <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Account Security &amp; Email
                      </h4>
                      <div className="space-y-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Email Verification:</span>
                          <span className={`font-bold ${student.email_verified !== false ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {student.email_verified !== false ? 'Verified' : 'Unverified'}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={handleToggleVerification}
                            className="flex-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold text-[11px]"
                          >
                            {student.email_verified !== false ? 'Mark Unverified' : 'Mark Verified'}
                          </button>
                          <button
                            onClick={handleResendLink}
                            className="flex-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-[11px] flex items-center justify-center gap-1"
                          >
                            <Mail className="w-3 h-3" /> Resend Link
                          </button>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Total Verified Hours</span>
                          <span className="text-lg font-bold text-white">{totalVerifiedHours.toFixed(1)} hrs</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Application Submission Details (if available) */}
                  {application && (
                    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-indigo-400" /> Application Record (ID: {application.id})
                        </h4>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                          {application.selection_status || 'Selected'}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div>
                          <span className="text-slate-500 block">Preferred Track</span>
                          <span className="font-semibold text-white">{application.preferred_track || 'Verified Track'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Applied Date</span>
                          <span className="font-semibold text-slate-300">{new Date(application.created_at).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Resume / Portfolio</span>
                          {application.resume_url ? (
                            <a href={application.resume_url} target="_blank" rel="noreferrer" className="text-indigo-400 font-semibold hover:underline flex items-center gap-1">
                              View Submitted Resume <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-slate-400">Attached on file</span>
                          )}
                        </div>
                      </div>
                      {application.statement_of_purpose && (
                        <div className="pt-2 text-xs">
                          <span className="text-slate-500 block mb-1 font-semibold">Statement of Purpose / Goals:</span>
                          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 leading-relaxed italic">
                            "{application.statement_of_purpose}"
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: ENROLLMENT & ROADMAP */}
              {activeTab === 'enrollment' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">Active Enrollments &amp; Track Roadmaps</h3>
                      <p className="text-xs text-slate-400">Manage curriculum progression, start dates, and cohort allocations.</p>
                    </div>
                    <button
                      onClick={() => setShowBatchModal(true)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Reallocate Batch
                    </button>
                  </div>

                  {enrollments.length === 0 ? (
                    <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No active enrollment records found.
                    </div>
                  ) : (
                    enrollments.map((enr) => (
                      <div key={enr.id} className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                          <div>
                            <div className="text-sm font-bold text-white">{enr.internship_title || `${enr.domain} Internship`}</div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              Batch: {enr.batch_name || student.batch_name || 'Batch 2026-A1'} • Track: {enr.track || 'Verified'} • Duration: {enr.duration || '30 Days'}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              enr.status === 'Completed'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : enr.status === 'Suspended'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                            }`}>
                              {enr.status || 'Active'}
                            </span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-400">Curriculum Progress</span>
                            <span className="text-indigo-400">{enr.progress || 0}% Completed</span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-linear-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
                              style={{ width: `${Math.min(100, enr.progress || 0)}%` }}
                            />
                          </div>
                        </div>

                        {/* 4-Week Roadmap Checklist */}
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                          {[
                            { week: 'Week 1', title: 'Foundations & Architecture', status: (enr.progress || 0) >= 25 ? 'completed' : 'in_progress' },
                            { week: 'Week 2', title: 'Backend & Data Pipelines', status: (enr.progress || 0) >= 50 ? 'completed' : (enr.progress || 0) >= 25 ? 'in_progress' : 'locked' },
                            { week: 'Week 3', title: 'Frontend UI & Integration', status: (enr.progress || 0) >= 75 ? 'completed' : (enr.progress || 0) >= 50 ? 'in_progress' : 'locked' },
                            { week: 'Week 4', title: 'Capstone & Cloud Deploy', status: (enr.progress || 0) >= 100 ? 'completed' : (enr.progress || 0) >= 75 ? 'in_progress' : 'locked' }
                          ].map((w, idx) => (
                            <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-300">{w.week}</span>
                                {w.status === 'completed' ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                ) : w.status === 'in_progress' ? (
                                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                                ) : (
                                  <Lock className="w-3.5 h-3.5 text-slate-600" />
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 leading-tight">{w.title}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 3: TASKS & SUBMISSIONS */}
              {activeTab === 'tasks' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">Sprint Task Submissions ({tasks.length})</h3>
                  </div>

                  {tasks.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No milestone task submissions recorded yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {tasks.map(t => (
                        <div key={t.id} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="space-y-1">
                            <div className="font-bold text-white text-sm">
                              {t.task_id || 'Sprint Milestone Deliverable'}
                            </div>
                            <div className="text-slate-400">
                              Submitted: {new Date(t.submitted_at).toLocaleDateString()} • Status: <span className="font-semibold text-indigo-400 uppercase">{t.status}</span>
                            </div>
                            {t.feedback && (
                              <div className="text-slate-300 italic pt-1 text-[11px] bg-slate-950 p-2 rounded-lg border border-slate-800">
                                Feedback: "{t.feedback}"
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-3 self-end sm:self-center">
                            {t.grade && (
                              <div className="text-right">
                                <div className="text-[10px] text-slate-500 uppercase font-semibold">Grade / Score</div>
                                <div className="text-sm font-bold text-emerald-400">{t.grade}</div>
                              </div>
                            )}
                            {t.submission_url && (
                              <a
                                href={t.submission_url}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold flex items-center gap-1 text-[11px]"
                              >
                                View Repo <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: MAJOR PROJECTS */}
              {activeTab === 'projects' && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-white">Capstone Projects &amp; Defenses ({projects.length})</h3>

                  {projects.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No capstone project submissions uploaded yet.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {projects.map(p => (
                        <div key={p.id} className="p-5 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3 text-xs">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                            <div>
                              <div className="font-bold text-white text-sm">{p.project_title || 'Enterprise Capstone Deliverable'}</div>
                              <div className="text-slate-400">Submission ID: {p.id} • Date: {new Date(p.submitted_at).toLocaleDateString()}</div>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                              {p.status || 'Graded'}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {p.github_url && (
                              <a href={p.github_url} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-indigo-400 flex items-center justify-between font-semibold">
                                <span>GitHub Repository</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {p.live_demo_url && (
                              <a href={p.live_demo_url} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-emerald-400 flex items-center justify-between font-semibold">
                                <span>Live Demo URL</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>

                          {p.notes && (
                            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300">
                              <span className="font-semibold text-slate-400 block mb-1">Architecture Notes &amp; Implementation Details:</span>
                              {p.notes}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: EVALUATIONS & SCORES */}
              {activeTab === 'evaluations' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">Evaluations &amp; Rubric Scoring</h3>
                  </div>

                  {evaluations.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No formal rubric evaluations recorded yet.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {evaluations.map(ev => (
                        <div key={ev.id} className="p-5 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3 text-xs">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                            <div>
                              <div className="font-bold text-white text-sm">{ev.grade || 'Grade A+ (Distinction)'}</div>
                              <div className="text-slate-400">Evaluator: {ev.evaluator_name || 'Dr. Aris Thorne'} • Date: {new Date(ev.created_at).toLocaleDateString()}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-emerald-400">{ev.overall_score}/100</div>
                              <div className="text-[10px] text-slate-500 font-semibold uppercase">Overall Performance</div>
                            </div>
                          </div>

                          {ev.rubric_scores && Object.keys(ev.rubric_scores).length > 0 && (
                            <div>
                              <span className="text-slate-400 font-semibold block mb-2">Rubric Score Breakdown:</span>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {Object.entries(ev.rubric_scores).map(([key, val]) => (
                                  <div key={key} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center">
                                    <div className="text-[10px] text-slate-400 capitalize">{key.replace(/_/g, ' ')}</div>
                                    <div className="text-xs font-bold text-indigo-400">{val} / 100</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {ev.feedback_notes && (
                            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 italic">
                              "{ev.feedback_notes}"
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: HOURS & ATTENDANCE */}
              {activeTab === 'hours_attendance' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Verified Hours Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Verified Work Hours ({totalVerifiedHours.toFixed(1)} hrs total)</h4>
                        <p className="text-xs text-slate-400">Authentic log entries submitted and signed off by technical mentors.</p>
                      </div>
                      <button
                        onClick={() => setShowLogHoursModal(true)}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Log Hours
                      </button>
                    </div>

                    {hourLogs.length === 0 ? (
                      <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                        No hour logs recorded.
                      </div>
                    ) : (
                      <div className="bg-slate-900/60 rounded-2xl border border-slate-800 overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-900/90 text-slate-400 font-semibold border-b border-slate-800">
                            <tr>
                              <th className="p-3">Date</th>
                              <th className="p-3">Activity</th>
                              <th className="p-3">Task Reference</th>
                              <th className="p-3">Hours</th>
                              <th className="p-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {hourLogs.map(h => (
                              <tr key={h.id} className="hover:bg-slate-900/40">
                                <td className="p-3 text-slate-300 font-medium">{h.log_date}</td>
                                <td className="p-3 text-slate-400 capitalize">{h.activity.replace(/_/g, ' ')}</td>
                                <td className="p-3 text-white font-medium max-w-xs truncate">{h.task_or_project_ref}</td>
                                <td className="p-3 font-bold text-indigo-400">{h.hours_spent}h</td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold text-[10px]">
                                    Verified
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Attendance Section */}
                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-white">Live Sprint Reviews &amp; Masterclasses Attendance ({attendance.length})</h4>

                    {attendance.length === 0 ? (
                      <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                        No live session attendance logs found.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {attendance.map(a => (
                          <div key={a.id} className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                            <div>
                              <div className="font-bold text-white">{a.session_title}</div>
                              <div className="text-slate-400 text-[11px]">
                                Date: {a.session_date} • Duration: {a.duration_minutes || 60} mins • Marked by: {a.marked_by || 'Admin'}
                              </div>
                            </div>
                            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                              a.status === 'present' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {a.status.toUpperCase()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 7: CERTIFICATIONS & LOR */}
              {activeTab === 'credentials_lor' && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-white">Issued Credentials &amp; Official LORs</h3>

                  {credentials.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No verified certifications issued yet. Student becomes eligible upon capstone evaluation.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {credentials.map(c => (
                        <div key={c.id} className="p-5 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3 text-xs">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                            <div>
                              <div className="font-bold text-white text-sm">{c.internship_title || 'Certificate of Internship Completion'}</div>
                              <div className="text-slate-400">Certificate ID: <span className="font-mono text-indigo-400 font-semibold">{c.id}</span></div>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                              {c.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div>
                              <span className="text-slate-500 block">Issue Date</span>
                              <span className="font-semibold text-slate-200">{new Date(c.issue_date).toLocaleDateString()}</span>
                            </div>
                            <div>
                              <span className="text-slate-500 block">Grade / Distinction</span>
                              <span className="font-semibold text-emerald-400">{c.grade || 'Grade A+'}</span>
                            </div>
                            <div>
                              <span className="text-slate-500 block">Verification URL</span>
                              <a href={`/verify/${c.id}`} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1 font-semibold">
                                /verify/{c.id} <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 8: MENTOR FEEDBACK */}
              {activeTab === 'mentor_feedback' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">Mentor Feedback &amp; Private Internal Notes</h3>
                      <p className="text-xs text-slate-400">Structured qualitative evaluations and private supervisory logs.</p>
                    </div>
                    <button
                      onClick={() => setShowAddFeedback(!showAddFeedback)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Add Feedback Note
                    </button>
                  </div>

                  {/* Add Feedback Inline Drawer */}
                  {showAddFeedback && (
                    <form onSubmit={handleSaveFeedback} className="p-4 bg-slate-900 border border-indigo-500/30 rounded-2xl space-y-3 text-xs">
                      <div className="font-bold text-white text-sm">Add New Mentor Feedback</div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Mentor Name</label>
                          <input
                            type="text"
                            value={newFeedbackData.mentor_name}
                            onChange={(e) => setNewFeedbackData({ ...newFeedbackData, mentor_name: e.target.value })}
                            className="w-full text-xs p-2 bg-slate-950 rounded-lg border border-slate-700 text-white"
                            required
                          />
                        </div>
                        <div className="flex items-center pt-5">
                          <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                              type="checkbox"
                              checked={newFeedbackData.is_private_mentor_note}
                              onChange={(e) => setNewFeedbackData({ ...newFeedbackData, is_private_mentor_note: e.target.checked })}
                              className="rounded bg-slate-950 border-slate-700 text-indigo-600"
                            />
                            <span className="font-semibold">Private Internal Note (Hidden from student)</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-300 block mb-1">Key Strengths (one per line)</label>
                        <textarea
                          rows={2}
                          value={newFeedbackData.strengths}
                          onChange={(e) => setNewFeedbackData({ ...newFeedbackData, strengths: e.target.value })}
                          className="w-full text-xs p-2 bg-slate-950 rounded-lg border border-slate-700 text-white"
                          placeholder="High coding velocity&#10;Clean database architecture"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-300 block mb-1">Areas for Improvement (one per line)</label>
                        <textarea
                          rows={2}
                          value={newFeedbackData.areas_for_improvement}
                          onChange={(e) => setNewFeedbackData({ ...newFeedbackData, areas_for_improvement: e.target.value })}
                          className="w-full text-xs p-2 bg-slate-950 rounded-lg border border-slate-700 text-white"
                          placeholder="Expand integration test coverage"
                        />
                      </div>

                      <div className="flex gap-2 justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => setShowAddFeedback(false)}
                          className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                        >
                          Save Feedback
                        </button>
                      </div>
                    </form>
                  )}

                  {mentorFeedbacks.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No mentor feedback logged yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {mentorFeedbacks.map(mf => (
                        <div 
                          key={mf.id} 
                          className={`p-5 rounded-2xl border text-xs space-y-3 ${
                            mf.is_private_mentor_note 
                              ? 'bg-amber-950/20 border-amber-800/40' 
                              : 'bg-slate-900/60 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white">{mf.mentor_name}</span>
                              {mf.is_private_mentor_note && (
                                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold uppercase">
                                  Private Admin Note
                                </span>
                              )}
                            </div>
                            <span className="text-slate-500 text-[11px]">{new Date(mf.created_at).toLocaleDateString()}</span>
                          </div>

                          {mf.strengths && mf.strengths.length > 0 && (
                            <div>
                              <span className="text-emerald-400 font-semibold block mb-1">Demonstrated Strengths:</span>
                              <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-[11px]">
                                {mf.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                              </ul>
                            </div>
                          )}

                          {mf.areas_for_improvement && mf.areas_for_improvement.length > 0 && (
                            <div>
                              <span className="text-amber-400 font-semibold block mb-1">Focus Areas for Growth:</span>
                              <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-[11px]">
                                {mf.areas_for_improvement.map((a, idx) => <li key={idx}>{a}</li>)}
                              </ul>
                            </div>
                          )}

                          {mf.action_items && mf.action_items.length > 0 && (
                            <div>
                              <span className="text-indigo-400 font-semibold block mb-1">Recommended Next Steps:</span>
                              <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-[11px]">
                                {mf.action_items.map((act, idx) => <li key={idx}>{act}</li>)}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 9: DOCUMENTS & NOTIFICATIONS */}
              {activeTab === 'documents' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Documents Section */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white">Official Documents &amp; Generated PDFs ({documents.length})</h4>
                    {documents.length === 0 ? (
                      <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                        No official documents generated yet.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {documents.map(doc => (
                          <div key={doc.id} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                            <div className="space-y-1 max-w-[80%]">
                              <div className="font-bold text-white truncate">{doc.file_name}</div>
                              <div className="text-[11px] text-slate-400">
                                Type: <span className="capitalize text-indigo-300">{doc.document_type.replace(/_/g, ' ')}</span>
                              </div>
                              <div className="text-[10px] font-mono text-slate-500">Ref: {doc.verification_code || doc.id}</div>
                            </div>
                            <a
                              href={doc.file_url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-xl transition-colors"
                              title="Download document"
                            >
                              <Download className="w-4 h-4" />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* System Notifications Section */}
                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-white">Delivered System Notifications ({notifications.length})</h4>
                    {notifications.length === 0 ? (
                      <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                        No notifications sent to this candidate yet.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {notifications.map(n => (
                          <div key={n.id} className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 flex items-start gap-3 text-xs">
                            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                              <Mail className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div className="font-bold text-white">{n.title}</div>
                                <span className="text-[10px] text-slate-500">{new Date(n.created_at).toLocaleDateString()}</span>
                              </div>
                              <p className="text-slate-300 text-[11px] mt-0.5">{n.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 10: IMMUTABLE AUDIT TRAIL */}
              {activeTab === 'audit_trail' && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <h3 className="text-base font-bold text-white">Immutable Administrative Audit Trail ({auditLogs.length})</h3>
                    <p className="text-xs text-slate-400">
                      Permanent chronological record of every administrative action, data modification, batch assignment, and status alteration.
                    </p>
                  </div>

                  {auditLogs.length === 0 ? (
                    <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs">
                      No administrative changes recorded for this candidate yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {auditLogs.map((log) => (
                        <div key={log.id} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-2 text-xs">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800/80 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] uppercase">
                                {log.action}
                              </span>
                              <span className="text-slate-300 font-semibold">{log.actor_name || 'Admin'}</span>
                            </div>
                            <span className="text-slate-500 text-[11px]">{new Date(log.created_at).toLocaleString()}</span>
                          </div>

                          {log.reason && (
                            <div className="text-slate-300 text-[11px]">
                              <span className="text-slate-500 font-semibold">Justification: </span>
                              {log.reason}
                            </div>
                          )}

                          {(log.old_data || log.new_data) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
                              {log.old_data && (
                                <div className="p-2 bg-slate-950 rounded-lg border border-red-900/30 text-red-300">
                                  <div className="text-[9px] font-bold text-red-400 uppercase mb-1">Previous State</div>
                                  <pre className="whitespace-pre-wrap">{JSON.stringify(log.old_data, null, 2)}</pre>
                                </div>
                              )}
                              {log.new_data && (
                                <div className="p-2 bg-slate-950 rounded-lg border border-emerald-900/30 text-emerald-300">
                                  <div className="text-[9px] font-bold text-emerald-400 uppercase mb-1">New State</div>
                                  <pre className="whitespace-pre-wrap">{JSON.stringify(log.new_data, null, 2)}</pre>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between shrink-0">
          <div className="text-xs text-slate-500">
            Protected Candidate Record • Candidate ID: <span className="font-mono text-indigo-400">{student?.candidate_id || 'SG26-FS-000120'}</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            Close Profile
          </button>
        </div>
      </div>

      {/* SUB-MODALS FOR AUDITED ACTIONS */}
      {student && showBatchModal && (
        <AssignBatchModal
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}

      {student && showDomainModal && (
        <AssignDomainModal
          isOpen={showDomainModal}
          onClose={() => setShowDomainModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}

      {student && showCorrectionModal && (
        <ManualCorrectionModal
          isOpen={showCorrectionModal}
          onClose={() => setShowCorrectionModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}

      {student && showSuspendModal && primaryEnrollment && (
        <SuspendReactivateModal
          isOpen={showSuspendModal}
          onClose={() => setShowSuspendModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}

      {student && showReviewerModal && (
        <AssignReviewerModal
          isOpen={showReviewerModal}
          onClose={() => setShowReviewerModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}

      {student && showLogHoursModal && (
        <LogHoursModal
          isOpen={showLogHoursModal}
          onClose={() => setShowLogHoursModal(false)}
          onSuccess={handleActionSuccess}
          student={student}
          enrollment={primaryEnrollment}
          cohorts={cohorts}
          adminName={adminName}
        />
      )}
    </div>
  );
};
