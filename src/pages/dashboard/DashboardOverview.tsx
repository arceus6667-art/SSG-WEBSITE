import React, { useEffect, useState } from 'react';
import { 
  BookOpen, 
  CheckSquare, 
  Award, 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Sparkles
} from 'lucide-react';
import { PageRoute, StudentProfile, Enrollment, InternshipTask, TaskSubmission, Credential } from '../../types';
import { 
  getActiveUser, 
  fetchStudentProfile, 
  fetchStudentEnrollments, 
  fetchInternshipTasks, 
  fetchStudentSubmissions, 
  fetchStudentCredentials 
} from '../../lib/studentData';

interface DashboardOverviewProps {
  onNavigate: (route: PageRoute, taskId?: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [tasks, setTasks] = useState<InternshipTask[]>([]);
  const [submissions, setSubmissions] = useState<TaskSubmission[]>([]);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const user = await getActiveUser();
      if (!user) return;

      const [pRes, eRes, cRes, sRes] = await Promise.all([
        fetchStudentProfile(user.id),
        fetchStudentEnrollments(user.id),
        fetchStudentCredentials(user.id),
        fetchStudentSubmissions(user.id)
      ]);

      if (pRes.data) setProfile(pRes.data);
      if (eRes.data && eRes.data.length > 0) {
        const activeEnr = eRes.data[0];
        setEnrollment(activeEnr);
        const tRes = await fetchInternshipTasks(activeEnr.internship_id);
        if (tRes.data) setTasks(tRes.data);
      }
      if (cRes.data) setCredentials(cRes.data);
      if (sRes.data) setSubmissions(sRes.data);

      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-slate-600">Loading student dashboard...</p>
        </div>
      </div>
    );
  }

  // Calculate stats
  const totalTasks = tasks.length || 4;
  const completedTaskIds = new Set(submissions.filter(s => s.status === 'approved').map(s => s.task_id));
  const completedCount = completedTaskIds.size;
  const pendingCount = Math.max(0, totalTasks - completedCount);
  const progressPct = enrollment ? enrollment.progress : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-white/10 to-transparent pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" /> Verified Student Scholar
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome back, {profile?.full_name || 'Student'}! 👋
          </h1>
          <p className="text-indigo-100 text-sm max-w-2xl leading-relaxed">
            You are currently enrolled in the <span className="font-semibold text-white">{enrollment?.internship_title || 'Full Stack Web Development Internship'}</span>. Keep building and submitting your weekly project tasks.
          </p>
        </div>
      </div>

      {/* Onboarding & Payment Status Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Internship Onboarding Workflow</h2>
            <p className="text-xs text-slate-500">Track your application progress, payment verification, and active status.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Payment Status:</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
              enrollment?.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {enrollment?.status === 'Active' ? 'Verified' : 'Submitted / Pending'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {[
            { step: '1', title: 'Application', desc: 'Submitted', done: true },
            { step: '2', title: 'Payment', desc: enrollment?.track === 'Free' ? 'N/A (Free)' : 'Submitted', done: true },
            { step: '3', title: 'Verification', desc: enrollment?.status === 'Active' ? 'Verified' : 'In Review', done: enrollment?.status === 'Active' },
            { step: '4', title: 'Enrollment', desc: enrollment?.status === 'Active' ? 'Activated' : 'Pending', done: enrollment?.status === 'Active' },
            { step: '5', title: 'Started', desc: enrollment?.status === 'Active' ? 'In Progress' : 'Locked', done: enrollment?.status === 'Active' },
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border transition-all ${
              item.done ? 'bg-indigo-50/50 border-indigo-200 text-indigo-900' : 'bg-slate-50 border-slate-200 text-slate-600 opacity-80'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                  item.done ? 'bg-indigo-600 text-white' : 'bg-slate-300 text-slate-700'
                }`}>
                  {item.step}
                </span>
                {item.done && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
              </div>
              <h4 className="text-sm font-bold">{item.title}</h4>
              <p className="text-xs mt-0.5 font-medium opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div 
          onClick={() => onNavigate('dashboard-internship')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Active</span>
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Internship</h3>
          <p className="text-sm font-bold text-slate-900 truncate mt-1">{enrollment?.internship_title || 'Web Development'}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-blue-700">{progressPct}%</span>
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Overall Progress</h3>
          <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div 
          onClick={() => onNavigate('dashboard-tasks')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">{pendingCount} Tasks</span>
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Pending Tasks</h3>
          <p className="text-sm font-bold text-slate-900 mt-1">Ready for submission</p>
        </div>

        <div 
          onClick={() => onNavigate('dashboard-tasks')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">{completedCount} Done</span>
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Completed Tasks</h3>
          <p className="text-sm font-bold text-slate-900 mt-1">Evaluated & Approved</p>
        </div>

        <div 
          onClick={() => onNavigate('dashboard-credentials')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-700">{credentials.length} Badges</span>
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Credentials</h3>
          <p className="text-sm font-bold text-slate-900 mt-1">Verified on-chain</p>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Upcoming Tasks & Recent Submissions */}
        <div className="lg:col-span-2 space-y-8">
          {/* Upcoming Tasks Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-indigo-600" /> Upcoming Tasks
              </h2>
              <button
                onClick={() => onNavigate('dashboard-tasks')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                View all tasks <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {tasks.slice(0, 3).map((task) => {
                const sub = submissions.find(s => s.task_id === task.id);
                const isApproved = sub?.status === 'approved';
                const isSubmitted = sub && sub.status !== 'approved';

                return (
                  <div 
                    key={task.id}
                    onClick={() => onNavigate('dashboard-task-detail', task.id)}
                    className="p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">{task.week}</span>
                        {isApproved ? (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Approved ({sub.score}/100)
                          </span>
                        ) : isSubmitted ? (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700">
                            Under Review
                          </span>
                        ) : (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                            Pending Submission
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{task.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-1">{task.description}</p>
                    </div>

                    <button className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Submissions Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" /> Recent Submissions
            </h2>
            {submissions.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">No submissions yet. Submit your first project task!</p>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub) => (
                  <div key={sub.id} className="p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-500">Submitted on {new Date(sub.created_at).toLocaleDateString()}</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded capitalize ${
                          sub.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {sub.status.replace('_', ' ')} {sub.score ? `• Score: ${sub.score}/100` : ''}
                        </span>
                      </div>
                      <a 
                        href={sub.submission_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-sm font-semibold text-indigo-600 hover:underline block truncate max-w-md"
                      >
                        {sub.submission_url}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: My Internship Summary & Credentials Preview */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" /> My Internship
            </h2>
            {enrollment ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white">
                    {enrollment.domain}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">{enrollment.internship_title}</h3>
                  <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-indigo-100">
                    <span>Track: <strong className="text-indigo-700">{enrollment.track}</strong></span>
                    <span>Duration: {enrollment.duration}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('dashboard-internship')}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors text-center"
                >
                  View Full Details
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No active enrollment found.</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" /> Credentials
              </h2>
              <button
                onClick={() => onNavigate('dashboard-credentials')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View all
              </button>
            </div>
            {credentials.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">Complete internship tasks to earn verified credentials.</p>
            ) : (
              <div className="space-y-3">
                {credentials.map((cred) => (
                  <div key={cred.id} className="p-4 rounded-xl border border-slate-100 bg-gradient-to-br from-slate-50 to-indigo-50/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-700">{cred.credential_id}</span>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full capitalize">{cred.status}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{cred.internship_title}</h4>
                    <p className="text-xs text-slate-500">Issued: {cred.issue_date} • {cred.grade}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
