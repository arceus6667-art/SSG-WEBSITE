import React, { useEffect, useState } from 'react';
import { FileCheck, ExternalLink, Github, CheckCircle2, AlertCircle, Sparkles, X, Send } from 'lucide-react';
import { TaskSubmission, PageRoute } from '../../types';
import { fetchAllSubmissions, evaluateSubmission } from '../../lib/adminData';

export const AdminSubmissions: React.FC = () => {
  const [submissions, setSubmissions] = useState<TaskSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSub, setActiveSub] = useState<TaskSubmission | null>(null);

  const [scoreInput, setScoreInput] = useState<number>(90);
  const [feedbackInput, setFeedbackInput] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchAllSubmissions();
      setSubmissions(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleEvaluate = async (status: 'approved' | 'revision_requested' | 'rejected') => {
    if (!activeSub) return;
    const { error } = await evaluateSubmission(activeSub.id, status, scoreInput, feedbackInput);
    if (!error) {
      setSuccessMsg('Submission evaluated successfully!');
      const updated = await fetchAllSubmissions();
      setSubmissions(updated);
      setActiveSub(null);
      setTimeout(() => setSuccessMsg(null), 3500);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Task Submissions Evaluation ({submissions.length})</h1>
        <p className="text-sm text-slate-400">Review student code repositories, live demos, assign scores, and provide constructive mentorship feedback.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium">
          {successMsg}
        </div>
      )}

      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="p-4">Student ID</th>
                <th className="p-4">Submission Links</th>
                <th className="p-4">Status</th>
                <th className="p-4">Score</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">No task submissions received yet.</td>
                </tr>
              ) : (
                submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-900/60 transition-colors">
                    <td className="p-4">
                      <div className="font-mono text-xs text-indigo-400">{sub.student_id}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{new Date(sub.created_at).toLocaleDateString()}</div>
                    </td>
                    <td className="p-4 space-y-1">
                      <a href={sub.submission_url} target="_blank" rel="noreferrer" className="text-sm font-bold text-white hover:underline flex items-center gap-1.5">
                        Live Demo <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                      </a>
                      {sub.github_url && (
                        <a href={sub.github_url} target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5">
                          <Github className="w-3.5 h-3.5" /> GitHub Repository
                        </a>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        sub.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        sub.status === 'revision_requested' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {sub.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-white">
                      {sub.score ? `${sub.score}/100` : '—'}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          setActiveSub(sub);
                          setScoreInput(sub.score || 90);
                          setFeedbackInput(sub.evaluator_feedback || '');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-colors border border-indigo-500/30"
                      >
                        Evaluate
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evaluation Modal */}
      {activeSub && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setActiveSub(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white">Evaluate Task Submission</h2>

            <div className="space-y-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 text-sm">
              <div>
                <span className="text-xs text-slate-400 block">Live App URL</span>
                <a href={activeSub.submission_url} target="_blank" rel="noreferrer" className="font-bold text-indigo-400 hover:underline flex items-center gap-1">
                  {activeSub.submission_url} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              {activeSub.notes && (
                <div>
                  <span className="text-xs text-slate-400 block">Student Implementation Notes</span>
                  <p className="text-slate-300 text-xs mt-1">{activeSub.notes}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Score (0 - 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scoreInput}
                  onChange={(e) => setScoreInput(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Mentor Feedback & Suggestions</label>
                <textarea
                  rows={4}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder="Provide code quality feedback, architectural improvements..."
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => handleEvaluate('revision_requested')}
                  className="flex-1 py-3 rounded-xl bg-amber-600/20 text-amber-300 hover:bg-amber-600 hover:text-white text-xs font-semibold border border-amber-500/30 transition-colors"
                >
                  Request Revision
                </button>
                <button
                  type="button"
                  onClick={() => handleEvaluate('approved')}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold shadow-lg shadow-emerald-950/50 transition-colors"
                >
                  Approve Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
