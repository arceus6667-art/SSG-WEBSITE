import React, { useState, useEffect } from 'react';
import { CheckSquare, Clock, Award, AlertCircle, CheckCircle2, RefreshCw, ExternalLink } from 'lucide-react';
import { StudentProjectSubmission } from '../../types';
import { getActiveUser } from '../../lib/studentData';
import { getStoredProjectSubmissions } from '../../lib/projectData';

interface DashboardSubmissionsProps {
  onNavigate: (route: string) => void;
}

export const DashboardSubmissions: React.FC<DashboardSubmissionsProps> = ({ onNavigate }) => {
  const [submissions, setSubmissions] = useState<StudentProjectSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const user = await getActiveUser();
      if (!user) return;
      const subs = getStoredProjectSubmissions().filter(s => s.student_id === user.id);
      setSubmissions(subs);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Student Submission History</h1>
        <p className="text-sm text-slate-600">Review all your task and major project submissions, scores, evaluator feedback, and resubmission options.</p>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl mx-auto flex items-center justify-center">
            <CheckSquare className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No submissions found</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">Complete and submit your major projects or weekly tasks to view their evaluation history here.</p>
          <button
            onClick={() => onNavigate('dashboard-internship-projects')}
            className="py-2.5 px-6 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm"
          >
            View Major Projects
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((sub) => (
            <div key={sub.id} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                    Major Project Deliverable
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-2">{sub.project_title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  {sub.score !== null && sub.score !== undefined && (
                    <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                      Score: {sub.score}/100
                    </span>
                  )}
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                    sub.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                    sub.status === 'changes_requested' ? 'bg-amber-100 text-amber-800' :
                    sub.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {sub.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Problem Statement</span>
                  <p className="text-slate-800 mt-0.5">{sub.problem_statement}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Solution Description</span>
                  <p className="text-slate-800 mt-0.5">{sub.solution_description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                {sub.github_url && (
                  <a href={sub.github_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-semibold text-indigo-600 hover:underline">
                    <ExternalLink className="w-3.5 h-3.5" /> GitHub Repository
                  </a>
                )}
                {sub.live_url && (
                  <a href={sub.live_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-semibold text-indigo-600 hover:underline">
                    <ExternalLink className="w-3.5 h-3.5" /> Live Deployment
                  </a>
                )}
                {sub.linkedin_url && (
                  <a href={sub.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-semibold text-indigo-600 hover:underline">
                    <ExternalLink className="w-3.5 h-3.5" /> LinkedIn Post
                  </a>
                )}
                <span className="text-slate-400 ml-auto">Submitted on: {new Date(sub.created_at).toLocaleDateString()}</span>
              </div>

              {sub.evaluator_feedback && (
                <div className="bg-indigo-50/70 border border-indigo-100 p-4 rounded-2xl space-y-1">
                  <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">Mentor Evaluator Feedback</span>
                  <p className="text-sm text-indigo-950 font-medium">{sub.evaluator_feedback}</p>
                </div>
              )}

              {(sub.status === 'changes_requested' || sub.status === 'rejected') && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => onNavigate('dashboard-internship-projects')}
                    className="px-5 py-2.5 rounded-xl bg-amber-600 text-white font-semibold text-xs hover:bg-amber-700 transition-colors flex items-center gap-2 shadow-sm"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Resubmit Deliverable
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
