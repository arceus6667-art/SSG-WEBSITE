import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  AlertTriangle, 
  UserCheck, 
  Calendar, 
  Compass, 
  Clock, 
  Award, 
  MessageSquare, 
  CheckCircle2, 
  Lock, 
  Unlock, 
  FileText,
  DollarSign
} from 'lucide-react';
import { StudentProfile, Enrollment, Cohort } from '../../types';
import { 
  adminAssignBatch, 
  adminAssignDomain, 
  adminCorrectStudentData, 
  adminCorrectHours,
  adminAddMentorFeedback,
  adminAddEvaluation,
  adminMarkAttendance,
  adminSuspendEnrollment,
  adminReactivateEnrollment,
  adminAssignReviewer
} from '../../lib/adminData';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
  student: StudentProfile;
  enrollment?: Enrollment;
  cohorts: Cohort[];
  adminName?: string;
}

// 1. ASSIGN BATCH MODAL
export const AssignBatchModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  cohorts,
  adminName = 'Admin Operations'
}) => {
  const [selectedBatchId, setSelectedBatchId] = useState(student.batch_id || (cohorts[0]?.id || 'coh-2026-01'));
  const [reason, setReason] = useState('Cohort reallocation based on schedule request');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const targetCohort = cohorts.find(c => c.id === selectedBatchId);
    const batchName = targetCohort ? targetCohort.name : 'Batch 2026-A1';

    const res = await adminAssignBatch(student.id, selectedBatchId, batchName, reason, adminName);
    setSubmitting(false);
    if (res.success) {
      onSuccess(`Successfully moved ${student.full_name} to ${batchName}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Reassign Cohort Batch</h3>
              <p className="text-xs text-slate-400">{student.full_name} ({student.candidate_id || 'ID Pending'})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Current Batch</label>
            <div className="text-xs px-3 py-2 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
              {student.batch_name || 'No Batch Assigned'}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Target Batch *</label>
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              required
            >
              {cohorts.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.internship_title}) - Starts {c.start_date}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Reason for Change (Required for Audit Log) *</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              required
              className="w-full text-xs p-3 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Provide justification for the audit trail..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50"
            >
              {submitting ? 'Updating...' : 'Confirm Reassignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 2. ASSIGN DOMAIN MODAL
export const AssignDomainModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  adminName = 'Admin Operations'
}) => {
  const domains = [
    'Full-Stack Web Engineering',
    'Artificial Intelligence & Machine Learning',
    'Data Science & Analytics',
    'Cloud Computing & DevOps',
    'Cybersecurity & Ethical Hacking',
    'Mobile Application Engineering',
    'UI/UX & Product Design'
  ];

  const [selectedDomain, setSelectedDomain] = useState(student.selected_domain || domains[0]);
  const [reason, setReason] = useState('Student requested curriculum track migration');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await adminAssignDomain(student.id, selectedDomain, reason, adminName);
    setSubmitting(false);
    if (res.success) {
      onSuccess(`Updated domain for ${student.full_name} to ${selectedDomain}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Reallocate Domain Track</h3>
              <p className="text-xs text-slate-400">{student.full_name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded-xl text-amber-300 text-xs flex gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Changing domain will update the Candidate ID prefix and synchronize the assigned roadmap.</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Target Curriculum Domain *</label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              required
            >
              {domains.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Reason for Domain Change *</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              required
              className="w-full text-xs p-3 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Reason for change..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50"
            >
              {submitting ? 'Applying...' : 'Confirm Domain Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 3. MANUAL DATA CORRECTION MODAL (WITH AUDIT TRAIL)
export const ManualCorrectionModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  adminName = 'Admin Operations'
}) => {
  const [formData, setFormData] = useState({
    full_name: student.full_name || '',
    candidate_id: student.candidate_id || '',
    email: student.email || '',
    phone: student.phone || '',
    college: student.college || '',
    degree: student.degree || '',
    branch: student.branch || '',
    academic_year: student.academic_year || ''
  });
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert('A valid reason is required for the administrative audit trail.');
      return;
    }
    setSubmitting(true);
    const res = await adminCorrectStudentData(student.id, formData, reason, adminName);
    setSubmitting(false);
    if (res.success) {
      onSuccess(`Data correction logged in audit trail for ${student.full_name}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Manual Data Correction (Audited)</h3>
              <p className="text-xs text-slate-400">All modifications are permanently logged with timestamps.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Candidate ID</label>
              <input
                type="text"
                value={formData.candidate_id}
                onChange={(e) => setFormData({ ...formData, candidate_id: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-slate-700 text-indigo-300 font-mono font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Full Name</label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Phone</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">College Institution</label>
            <input
              type="text"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Degree</label>
              <input
                type="text"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Branch</label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Year</label>
              <input
                type="text"
                value={formData.academic_year}
                onChange={(e) => setFormData({ ...formData, academic_year: e.target.value })}
                className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="text-xs font-semibold text-amber-400 block mb-1">
              Mandatory Audit Reason (Why is this record being corrected?) *
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
              required
              className="w-full text-xs p-2.5 bg-slate-900 rounded-lg border border-amber-700/60 text-white placeholder-slate-500"
              placeholder="e.g. Corrected student college spelling as per official government ID"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50"
            >
              {submitting ? 'Recording Audit...' : 'Save & Record Audit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 4. SUSPEND / REACTIVATE ENROLLMENT MODAL
export const SuspendReactivateModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  enrollment,
  adminName = 'Admin Operations'
}) => {
  const isSuspended = enrollment?.status === 'Suspended';
  const [reason, setReason] = useState(isSuspended ? 'Student cleared attendance dues' : 'Non-compliance with milestone submission schedule');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen || !enrollment) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    let res;
    if (isSuspended) {
      res = await adminReactivateEnrollment(enrollment.id, reason, adminName);
    } else {
      res = await adminSuspendEnrollment(enrollment.id, reason, adminName);
    }
    setSubmitting(false);
    if (res.success) {
      onSuccess(isSuspended ? `Reactivated enrollment for ${student.full_name}.` : `Suspended enrollment for ${student.full_name}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg ${isSuspended ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'} flex items-center justify-center`}>
              {isSuspended ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{isSuspended ? 'Reactivate Enrollment' : 'Suspend Enrollment'}</h3>
              <p className="text-xs text-slate-400">{student.full_name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-slate-300">
            {isSuspended 
              ? 'Reactivating this enrollment will restore access to course materials, weekly tasks, and mentor feedback channels.'
              : 'Suspending this enrollment will revoke access to internship materials and pause verification evaluations until reactivated.'}
          </p>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Reason for Status Change *</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              required
              className="w-full text-xs p-3 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Reason for audit log..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`flex-1 px-4 py-2 ${isSuspended ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-xl text-xs font-semibold disabled:opacity-50`}
            >
              {submitting ? 'Processing...' : (isSuspended ? 'Reactivate Now' : 'Confirm Suspension')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 5. ASSIGN REVIEWER MODAL
export const AssignReviewerModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  adminName = 'Admin Operations'
}) => {
  const mentors = [
    { name: 'Dr. Aris Thorne', email: 'aris.thorne@skillsetgo.com', role: 'Senior Technical Lead' },
    { name: 'Siddharth Varma', email: 'siddharth.v@skillsetgo.com', role: 'Full-Stack & Cloud Mentor' },
    { name: 'Dr. Elena Rostova', email: 'elena.rostova@skillsetgo.com', role: 'Lead AI/ML Researcher' },
    { name: 'Kavita Sundaram', email: 'kavita.s@skillsetgo.com', role: 'Cybersecurity Architect' },
    { name: 'Aditya Banerjee', email: 'aditya.b@skillsetgo.com', role: 'Mobile Systems Engineer' }
  ];

  const [selectedMentor, setSelectedMentor] = useState(mentors[0].name);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const mentorObj = mentors.find(m => m.name === selectedMentor) || mentors[0];
    const res = await adminAssignReviewer(student.id, mentorObj.name, mentorObj.email, adminName);
    setSubmitting(false);
    if (res.success) {
      onSuccess(`Assigned ${mentorObj.name} as reviewer for ${student.full_name}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Assign Technical Reviewer</h3>
              <p className="text-xs text-slate-400">{student.full_name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Select Mentor / Reviewer *</label>
            <select
              value={selectedMentor}
              onChange={(e) => setSelectedMentor(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              required
            >
              {mentors.map(m => (
                <option key={m.email} value={m.name}>
                  {m.name} ({m.role})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <div className="font-semibold text-slate-200">Reviewer Responsibilities:</div>
            <ul className="list-disc list-inside space-y-0.5 text-[11px]">
              <li>Sprint milestone code reviews & rubric scoring</li>
              <li>Capstone project defense evaluation</li>
              <li>Verified hours authentication & sign-off</li>
            </ul>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50"
            >
              {submitting ? 'Assigning...' : 'Assign Reviewer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 6. LOG VERIFIED HOURS MODAL
export const LogHoursModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  student,
  adminName = 'Admin Operations'
}) => {
  const [hoursSpent, setHoursSpent] = useState(4.0);
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [activity, setActivity] = useState<'coding' | 'project_work' | 'debugging' | 'learning' | 'mentor_meeting'>('project_work');
  const [taskRef, setTaskRef] = useState('Capstone Project Implementation');
  const [summary, setSummary] = useState('Completed feature branch and benchmarked API latency.');
  const [reason, setReason] = useState('Mentor verified live code session');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await adminCorrectHours(
      student.id,
      {
        log_date: logDate,
        hours_spent: Number(hoursSpent),
        activity,
        task_or_project_ref: taskRef,
        summary,
        verified_by_mentor: true
      },
      reason,
      adminName
    );
    setSubmitting(false);
    if (res.success) {
      onSuccess(`Logged and verified ${hoursSpent} hours for ${student.full_name}.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Log / Correct Verified Hours</h3>
              <p className="text-xs text-slate-400">{student.full_name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Date *</label>
              <input
                type="date"
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Hours Spent *</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="24"
                value={hoursSpent}
                onChange={(e) => setHoursSpent(parseFloat(e.target.value))}
                className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Activity Category *</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value as any)}
              className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
            >
              <option value="project_work">Project Work & Development</option>
              <option value="coding">Hands-on Coding & Exercises</option>
              <option value="debugging">Bug Resolution & Refactoring</option>
              <option value="learning">Technical Learning & Research</option>
              <option value="mentor_meeting">Mentor Standup & Review</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Milestone / Deliverable Reference</label>
            <input
              type="text"
              value={taskRef}
              onChange={(e) => setTaskRef(e.target.value)}
              className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Activity Summary</label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={2}
              className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-amber-400 block mb-1">Audit Trail Reason *</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full text-xs p-2 bg-slate-900 rounded-lg border border-amber-700/60 text-white"
              required
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50"
            >
              {submitting ? 'Logging...' : 'Verify & Save Hours'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
