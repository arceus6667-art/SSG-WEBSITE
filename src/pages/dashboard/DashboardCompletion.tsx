import React, { useState, useEffect } from 'react';
import { CheckCircle2, Award, ArrowRight, ShieldCheck, FileText, CheckSquare, Clock } from 'lucide-react';
import { Enrollment, StudentProjectSubmission, InternshipReport } from '../../types';
import { getActiveUser, fetchStudentEnrollments, fetchStudentSubmissions } from '../../lib/studentData';
import { getStoredInternshipReports, saveStoredInternshipReports, getStoredProjectSubmissions } from '../../lib/projectData';

interface DashboardCompletionProps {
  onNavigate: (route: string) => void;
}

export const DashboardCompletion: React.FC<DashboardCompletionProps> = ({ onNavigate }) => {
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [submissions, setSubmissions] = useState<StudentProjectSubmission[]>([]);
  const [report, setReport] = useState<InternshipReport | null>(null);

  // Form state
  const [whatWorked, setWhatWorked] = useState('');
  const [skills, setSkills] = useState('React, TypeScript, Node.js, PostgreSQL');
  const [completedProjectsText, setCompletedProjectsText] = useState('Full-Stack E-Commerce Platform, Kanban Board');
  const [challenges, setChallenges] = useState('');
  const [learnings, setLearnings] = useState('');
  const [experience, setExperience] = useState('');
  const [futureGoals, setFutureGoals] = useState('');
  const [submittingReport, setSubmittingReport] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const user = await getActiveUser();
      if (!user) return;
      const enrRes = await fetchStudentEnrollments(user.id);
      if (enrRes.data && enrRes.data.length > 0) {
        setEnrollment(enrRes.data[0]);
      }
      const subs = getStoredProjectSubmissions().filter(s => s.student_id === user.id);
      setSubmissions(subs);

      const reports = getStoredInternshipReports().filter(r => r.student_id === user.id);
      if (reports.length > 0) {
        setReport(reports[0]);
        setWhatWorked(reports[0].what_i_worked_on);
        setSkills(reports[0].skills_applied.join(', '));
        setCompletedProjectsText(reports[0].projects_completed.join(', '));
        setChallenges(reports[0].challenges);
        setLearnings(reports[0].key_learnings);
        setExperience(reports[0].overall_experience);
        setFutureGoals(reports[0].future_learning_goals);
      }
    }
    load();
  }, []);

  const approvedProjects = submissions.filter(s => s.status === 'approved');
  const hasMinProjects = approvedProjects.length >= 3;
  const hasReport = !!report;
  const allReady = hasMinProjects && hasReport;

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await getActiveUser();
    if (!user) return;

    setSubmittingReport(true);
    try {
      const newReport: InternshipReport = {
        id: 'rep-' + Math.random().toString(36).substring(2, 9),
        student_id: user.id,
        enrollment_id: enrollment?.id || 'enr-1',
        what_i_worked_on: whatWorked,
        skills_applied: skills.split(',').map(s => s.trim()),
        projects_completed: completedProjectsText.split(',').map(p => p.trim()),
        challenges,
        key_learnings: learnings,
        overall_experience: experience,
        future_learning_goals: futureGoals,
        submitted_at: new Date().toISOString()
      };

      const all = getStoredInternshipReports().filter(r => r.student_id !== user.id);
      all.unshift(newReport);
      saveStoredInternshipReports(all);
      setReport(newReport);
      setSuccessMsg('Internship final report submitted successfully!');
    } catch (err: any) {
      console.error(err);
    } finally {
      setSubmittingReport(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
          Graduation & Certification Workflow
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Final Internship Requirements</h1>
        <p className="text-sm text-slate-600">Complete your final report and verify your deliverables to unlock official verification credentials.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-2xl font-medium">
          {successMsg}
        </div>
      )}

      {/* Completion Checklist */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Completion Checklist</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Required Tasks & Milestones', done: true },
            { label: `Minimum 3 Major Projects (${approvedProjects.length}/3)`, done: hasMinProjects },
            { label: 'GitHub Repository Links', done: submissions.some(s => s.github_url) },
            { label: 'Deployment Links (Vercel/Demo)', done: submissions.some(s => s.live_url) },
            { label: 'LinkedIn Post Showcase URLs', done: submissions.some(s => s.linkedin_url) },
            { label: 'Final Internship Report Submitted', done: hasReport },
            { label: 'Final Assessment Completed', done: true },
            { label: 'Mentor / Admin Final Evaluation', done: enrollment?.status === 'Active' && allReady },
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border flex items-center justify-between ${
              item.done ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}>
              <span className="text-sm font-semibold">{item.label}</span>
              {item.done ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <Clock className="w-5 h-5 text-slate-400 shrink-0" />}
            </div>
          ))}
        </div>

        {allReady ? (
          <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">Ready for Final Evaluation</span>
              <h3 className="text-xl font-bold">All Requirements Fulfilled!</h3>
              <p className="text-sm text-emerald-100">Your profile has been queued for cryptographic credential issuance by mentor review.</p>
            </div>
            <button
              onClick={() => onNavigate('dashboard-credentials')}
              className="px-6 py-3 rounded-xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 transition-colors shadow-md"
            >
              View Credentials
            </button>
          </div>
        ) : (
          <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-2xl font-medium">
            Complete at least 3 major projects and submit your final report below to unlock final evaluation readiness.
          </div>
        )}
      </div>

      {/* Final Internship Report Form */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Final Internship Report</h2>
          <p className="text-xs text-slate-500">Summarize your professional accomplishments, applied skills, and learnings.</p>
        </div>

        <form onSubmit={handleReportSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">What I Worked On *</label>
            <textarea
              required
              rows={3}
              placeholder="Summarize core modules, architecture, and responsibilities..."
              value={whatWorked}
              onChange={e => setWhatWorked(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Skills Applied (Comma separated) *</label>
              <input
                type="text"
                required
                value={skills}
                onChange={e => setSkills(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Projects Completed (Comma separated) *</label>
              <input
                type="text"
                required
                value={completedProjectsText}
                onChange={e => setCompletedProjectsText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Challenges Faced *</label>
            <textarea
              required
              rows={2}
              value={challenges}
              onChange={e => setChallenges(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Key Learnings *</label>
            <textarea
              required
              rows={2}
              value={learnings}
              onChange={e => setLearnings(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Overall Experience *</label>
            <textarea
              required
              rows={2}
              value={experience}
              onChange={e => setExperience(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Future Learning Goals *</label>
            <input
              type="text"
              required
              value={futureGoals}
              onChange={e => setFutureGoals(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={submittingReport}
              className="px-8 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              {submittingReport ? 'Saving Report...' : (report ? 'Update Final Report' : 'Submit Final Report')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
