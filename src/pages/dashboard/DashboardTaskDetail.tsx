import React, { useEffect, useState } from 'react';
import { CheckSquare, ArrowLeft, Send, Github, Link as LinkIcon, CheckCircle2, Clock, AlertCircle, Sparkles } from 'lucide-react';
import { PageRoute, Enrollment, InternshipTask, TaskSubmission } from '../../types';
import { getActiveUser, fetchStudentEnrollments, fetchInternshipTasks, fetchStudentSubmissions, submitTask } from '../../lib/studentData';

interface DashboardTaskDetailProps {
  taskId: string;
  onNavigate: (route: PageRoute) => void;
}

export const DashboardTaskDetail: React.FC<DashboardTaskDetailProps> = ({ taskId, onNavigate }) => {
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [task, setTask] = useState<InternshipTask | null>(null);
  const [existingSubmission, setExistingSubmission] = useState<TaskSubmission | null>(null);

  const [submissionUrl, setSubmissionUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const user = await getActiveUser();
      if (!user) return;
      const eRes = await fetchStudentEnrollments(user.id);
      if (eRes.data && eRes.data.length > 0) {
        const activeEnr = eRes.data[0];
        setEnrollment(activeEnr);

        const tRes = await fetchInternshipTasks(activeEnr.internship_id);
        if (tRes.data) {
          const foundTask = tRes.data.find(t => t.id === taskId);
          if (foundTask) setTask(foundTask);
        }

        const sRes = await fetchStudentSubmissions(user.id, activeEnr.id);
        if (sRes.data) {
          const foundSub = sRes.data.find(s => s.task_id === taskId);
          if (foundSub) {
            setExistingSubmission(foundSub);
            setSubmissionUrl(foundSub.submission_url || '');
            setGithubUrl(foundSub.github_url || '');
            setNotes(foundSub.notes || '');
          }
        }
      }
      setLoading(false);
    }
    load();
  }, [taskId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await getActiveUser();
    if (!user || !enrollment || !task) return;

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const { data, error } = await submitTask({
      task_id: task.id,
      student_id: user.id,
      enrollment_id: enrollment.id,
      submission_url: submissionUrl,
      github_url: githubUrl,
      notes: notes
    });

    setSubmitting(false);

    if (error) {
      setErrorMsg(error);
    } else {
      if (data) setExistingSubmission(data);
      setSuccessMsg('Task submitted successfully for mentor evaluation!');
      setTimeout(() => setSuccessMsg(null), 4000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="space-y-4 text-center py-12">
        <h2 className="text-xl font-bold text-slate-900">Task not found</h2>
        <button
          onClick={() => onNavigate('dashboard-tasks')}
          className="text-indigo-600 font-semibold text-sm hover:underline"
        >
          Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <button
        onClick={() => onNavigate('dashboard-tasks')}
        className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Tasks
      </button>

      {/* Task Header & Description */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
            {task.week}
          </span>
          {existingSubmission && (
            <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
              existingSubmission.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}>
              Status: {existingSubmission.status.replace('_', ' ')} {existingSubmission.score ? `• Score: ${existingSubmission.score}/100` : ''}
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{task.title}</h1>
        <p className="text-sm text-slate-600 leading-relaxed">{task.description}</p>
      </div>

      {/* Evaluator Feedback if available */}
      {existingSubmission && existingSubmission.evaluator_feedback && (
        <div className="p-6 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-2">
          <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" /> Mentor Evaluation Feedback
          </h3>
          <p className="text-sm text-indigo-800 leading-relaxed">{existingSubmission.evaluator_feedback}</p>
          {existingSubmission.score && (
            <div className="pt-2 text-xs font-bold text-indigo-900">
              Assigned Score: <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{existingSubmission.score}/100</span>
            </div>
          )}
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-xl font-medium flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl font-medium">
          {errorMsg}
        </div>
      )}

      {/* Submission Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Send className="w-5 h-5 text-indigo-600" /> {existingSubmission ? 'Update Task Submission' : 'Submit Task'}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
              Live Demo / Project URL *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <LinkIcon className="w-4 h-4" />
              </span>
              <input
                type="url"
                required
                value={submissionUrl}
                onChange={(e) => setSubmissionUrl(e.target.value)}
                placeholder="https://my-deployed-app.vercel.app"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
              GitHub Repository URL *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Github className="w-4 h-4" />
              </span>
              <input
                type="url"
                required
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/repo-name"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
              Implementation Notes / Comments for Mentor
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe key architectural decisions, libraries used, or specific challenges solved..."
              className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {submitting ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Send className="w-4 h-4" /> {existingSubmission ? 'Update Submission' : 'Submit for Evaluation'}
            </>
          )}
        </button>
      </form>
    </div>
  );
};
