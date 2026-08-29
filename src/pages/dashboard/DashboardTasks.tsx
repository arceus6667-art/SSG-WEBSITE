import React, { useState, useEffect } from 'react';
import { CheckSquare, Calendar, Clock, CheckCircle2, ArrowRight, BookOpen, ExternalLink, Send } from 'lucide-react';
import { InternshipTask, TaskSubmission } from '../../types';
import { getActiveUser, fetchInternshipTasks, fetchStudentSubmissions, submitStudentTask } from '../../lib/studentData';

interface DashboardTasksProps {
  onNavigate: (route: string, taskId?: string) => void;
}

export const DashboardTasks: React.FC<DashboardTasksProps> = ({ onNavigate }) => {
  const [activeWeek, setActiveWeek] = useState<'Week 1' | 'Week 2' | 'Week 3' | 'Week 4'>('Week 1');
  const [tasks, setTasks] = useState<InternshipTask[]>([]);
  const [submissions, setSubmissions] = useState<TaskSubmission[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Submit modal state
  const [selectedTaskForSubmit, setSelectedTaskForSubmit] = useState<InternshipTask | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const u = await getActiveUser();
      if (!u) return;
      setUser(u);

      const tRes = await fetchInternshipTasks('1');
      if (tRes.data) {
        // Expand standard mock tasks across all 4 weeks if only 4 exist
        const baseTasks = tRes.data;
        const fullTasks: InternshipTask[] = [
          ...baseTasks,
          {
            id: 'task-w1-2',
            internship_id: '1',
            week: 'Week 1',
            title: 'TASK 02: GitHub Repository & Folder Structure Setup',
            description: 'Prepare your development environment and create your internship repository with proper README and folder structure.',
            is_published: true
          },
          {
            id: 'task-w2-1',
            internship_id: '1',
            week: 'Week 2',
            title: 'TASK 03: Build Responsive Frontend Component Interface',
            description: 'Select a project from the approved list, create initial UI components, and ensure fully responsive mobile layout.',
            is_published: true
          },
          {
            id: 'task-w2-2',
            internship_id: '1',
            week: 'Week 2',
            title: 'TASK 04: REST API Integration & State Management',
            description: 'Connect frontend components with backend endpoints and manage asynchronous application state securely.',
            is_published: true
          },
          {
            id: 'task-w3-1',
            internship_id: '1',
            week: 'Week 3',
            title: 'TASK 05: Major Project Core Development Checkpoint',
            description: 'Develop core functional modules for your chosen major project and push iterative code updates.',
            is_published: true
          },
          {
            id: 'task-w4-1',
            internship_id: '1',
            week: 'Week 4',
            title: 'TASK 06: Production Deployment & LinkedIn Showcase',
            description: 'Deploy application to Vercel/Cloud Run, publish project on LinkedIn, and submit final documentation report.',
            is_published: true
          }
        ];
        setTasks(fullTasks);
      }

      const sRes = await fetchStudentSubmissions(u.id);
      if (sRes.data) {
        setSubmissions(sRes.data);
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTaskForSubmit || !user) return;

    setSubmitting(true);
    try {
      await submitStudentTask({
        student_id: user.id,
        task_id: selectedTaskForSubmit.id,
        github_url: submissionUrl,
        notes: submissionNotes
      });

      const sRes = await fetchStudentSubmissions(user.id);
      if (sRes.data) setSubmissions(sRes.data);

      setSuccessMsg('Task deliverables successfully submitted!');
      setSelectedTaskForSubmit(null);
      setSubmissionUrl('');
      setSubmissionNotes('');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const weeks = [
    { key: 'Week 1', label: 'WEEK 1 — GET STARTED', desc: 'Orientation + Fundamentals + Setup' },
    { key: 'Week 2', label: 'WEEK 2 — BUILD', desc: 'Practical Tasks + Mini Project' },
    { key: 'Week 3', label: 'WEEK 3 — DEVELOP', desc: 'Major Project Development' },
    { key: 'Week 4', label: 'WEEK 4 — COMPLETE', desc: 'Finalization + Documentation + Assessment' },
  ];

  const filteredTasks = tasks.filter(t => t.week === activeWeek);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Weekly Internship Roadmap</h1>
        <p className="text-sm text-slate-600">Standardized 30-day practical tasks, deliverables, and resource references.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-2xl font-medium flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-700 font-bold hover:text-emerald-900">×</button>
        </div>
      )}

      {/* Week Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {weeks.map(w => {
          const isActive = activeWeek === w.key;
          return (
            <button
              key={w.key}
              onClick={() => setActiveWeek(w.key as any)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                isActive ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>
                {w.key}
              </span>
              <h3 className="text-sm font-bold mt-1">{w.label.split('—')[1]?.trim() || w.label}</h3>
              <p className={`text-xs mt-0.5 line-clamp-1 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>{w.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Task Cards Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{activeWeek} Action Items</h2>
          <span className="text-xs font-semibold text-slate-500">{filteredTasks.length} task(s) assigned</span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredTasks.map((task, idx) => {
            const sub = submissions.find(s => s.task_id === task.id);
            const status = sub ? sub.status : 'not_started';
            return (
              <div key={task.id} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-700 font-extrabold flex items-center justify-center text-sm border border-indigo-100">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{task.week} Milestone</span>
                      <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" /> Due in 5 days
                    </span>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                      status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                      status === 'submitted' ? 'bg-indigo-100 text-indigo-800' :
                      status === 'changes_requested' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Objective</h4>
                      <p className="text-slate-800 font-medium">{task.description}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">What You Need To Do</h4>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li>Initialize repository folder structure and configure project dependencies.</li>
                        <li>Implement core logic according to specification guidelines.</li>
                        <li>Test implementation locally and verify edge cases.</li>
                        <li>Push final code changes to GitHub repository.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-xs">
                    <div>
                      <span className="font-bold text-slate-700 block uppercase tracking-wider mb-1">Expected Output</span>
                      <p className="text-slate-600 font-medium">Public GitHub Repository URL with README documentation.</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700 block uppercase tracking-wider mb-1">Recommended Resources</span>
                      <a href="https://docs.github.com" target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1 font-semibold">
                        <ExternalLink className="w-3.5 h-3.5" /> Official Documentation & References
                      </a>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700 block uppercase tracking-wider mb-1">Submission Required</span>
                      <p className="text-slate-600 font-medium">GitHub Repository URL</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {sub ? `Submitted on: ${new Date(sub.created_at).toLocaleDateString()}` : 'Not submitted yet'}
                  </span>
                  <button
                    onClick={() => setSelectedTaskForSubmit(task)}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" /> {sub ? 'Update Task Submission' : 'Submit Task Deliverable'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SUBMISSION MODAL */}
      {selectedTaskForSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">Submit Task Deliverable</h3>
              <button onClick={() => setSelectedTaskForSubmit(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">×</button>
            </div>

            <form onSubmit={handleTaskSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">GitHub Repository URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/username/repo"
                  value={submissionUrl}
                  onChange={e => setSubmissionUrl(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Submission Notes / Comments (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Any specific instructions or notes for the evaluator..."
                  value={submissionNotes}
                  onChange={e => setSubmissionNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTaskForSubmit(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-sm disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
