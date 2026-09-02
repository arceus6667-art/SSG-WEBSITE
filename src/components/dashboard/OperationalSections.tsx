import React, { useState } from 'react';
import { 
  Clock, 
  Calendar, 
  AlertCircle, 
  CheckSquare, 
  FileText, 
  MessageSquareQuote, 
  Bell, 
  Megaphone, 
  ExternalLink, 
  ArrowRight, 
  Github, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  FolderGit2, 
  Award, 
  UserCheck, 
  Download, 
  ShieldCheck, 
  Send,
  Plus,
  Layers
} from 'lucide-react';
import { StudentDashboardFullSummary, markNotificationAsRead } from '../../lib/studentDashboardData';
import { PageRoute } from '../../types';

interface OperationalSectionsProps {
  summary: StudentDashboardFullSummary;
  studentId: string;
  onNavigate: (route: PageRoute, param?: string) => void;
  onOpenLogHours?: () => void;
  onOpenAddExtCred?: () => void;
}

export const OperationalSections: React.FC<OperationalSectionsProps> = ({
  summary,
  studentId,
  onNavigate,
  onOpenLogHours,
  onOpenAddExtCred
}) => {
  const [activeTab, setActiveTab] = useState<'feedback' | 'announcements' | 'notifications'>('feedback');
  const [notificationsList, setNotificationsList] = useState(summary.notifications);

  const handleMarkAsRead = (notifId: string) => {
    const updated = markNotificationAsRead(studentId, notifId);
    setNotificationsList(updated);
  };

  const unreadCount = notificationsList.filter(n => !n.is_read).length;

  return (
    <div className="space-y-8">
      {/* 1. Quick Links Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Academic Quick Links & Tools
          </h3>
          <span className="text-[11px] font-medium text-slate-400">Direct Navigation</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button
            onClick={() => onNavigate('dashboard-tasks')}
            className="p-3 rounded-2xl bg-indigo-50/50 hover:bg-indigo-100/60 border border-indigo-100 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-950">Curriculum Tasks</p>
              <p className="text-[10px] text-indigo-600 font-medium mt-0.5">Submit sprint work</p>
            </div>
          </button>

          <button
            onClick={onOpenLogHours}
            className="p-3 rounded-2xl bg-blue-50/50 hover:bg-blue-100/60 border border-blue-100 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-blue-950">Log Hours</p>
              <p className="text-[10px] text-blue-600 font-medium mt-0.5">Record weekly effort</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('dashboard-internship-projects')}
            className="p-3 rounded-2xl bg-amber-50/50 hover:bg-amber-100/60 border border-amber-100 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-950">Project Hub</p>
              <p className="text-[10px] text-amber-600 font-medium mt-0.5">Major & Capstones</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('dashboard-credentials')}
            className="p-3 rounded-2xl bg-purple-50/50 hover:bg-purple-100/60 border border-purple-100 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-purple-950">Credentials & LOR</p>
              <p className="text-[10px] text-purple-600 font-medium mt-0.5">Verified certificates</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('dashboard-internship-completion')}
            className="p-3 rounded-2xl bg-emerald-50/50 hover:bg-emerald-100/60 border border-emerald-100 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-emerald-950">Accreditation</p>
              <p className="text-[10px] text-emerald-600 font-medium mt-0.5">Final viva & report</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('dashboard-profile')}
            className="p-3 rounded-2xl bg-slate-100/70 hover:bg-slate-200/80 border border-slate-200 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Student Profile</p>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">Documents & Settings</p>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Operational Top Grid: Current Week & Next Deadline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Current Week Card */}
        <div className="lg:col-span-7 bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold backdrop-blur-md">
                <Calendar className="w-3.5 h-3.5" /> Current Active Week
              </span>
              <span className="text-xs font-semibold text-indigo-200">
                Week {summary.currentWeek.weekNumber} of {summary.currentWeek.totalWeeks}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {summary.currentWeek.weekTitle}
            </h3>
            <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed max-w-xl">
              {summary.currentWeek.description}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-200 flex items-center gap-1.5">
              <CheckSquare className="w-3.5 h-3.5 text-indigo-300" /> Active Sprint Focus & Goals
            </h4>
            <ul className="space-y-1 text-xs text-white">
              {summary.currentWeek.activeSprintFocus.map((focus, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 shrink-0" />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => onNavigate('dashboard-tasks')}
              className="px-4 py-2 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs transition-colors shadow-sm flex items-center gap-1.5"
            >
              Start Sprint 3 Tasks <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs text-indigo-200 font-medium">Auto-synced to GitHub repo</span>
          </div>
        </div>

        {/* Next Upcoming Deadline Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200/80">
                <Clock className="w-3.5 h-3.5 text-amber-600 animate-spin" /> Next Priority Deadline
              </span>
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                Due in 3 Days
              </span>
            </div>

            {summary.nextDeadline && (
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {summary.nextDeadline.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Due: {summary.nextDeadline.due_date}</span>
                  <span>•</span>
                  <span>{summary.nextDeadline.due_time}</span>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100 text-xs text-amber-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" /> Milestone Submission Requirement
              </div>
              <p className="text-amber-800 text-[11px] leading-relaxed">
                Include live demo URL, GitHub repository link with clean commits, and comprehensive README documentation to qualify for maximum evaluation marks.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('dashboard-internship-projects')}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              Submit Major Project 3 <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Operational Lower Grid: Tasks & Submissions (Left) vs Feedback & Announcements (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Pending Tasks & Recently Submitted Work */}
        <div className="lg:col-span-7 space-y-8">
          {/* Pending Tasks Section */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-indigo-600" /> Pending Curriculum Tasks
                </h3>
                <p className="text-xs text-slate-500 font-medium">Ready for code review and automated rubric evaluation.</p>
              </div>

              <button
                onClick={() => onNavigate('dashboard-tasks')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                View all tasks <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {summary.pendingTasks.slice(0, 3).map((task) => (
                <div
                  key={task.id}
                  onClick={() => onNavigate('dashboard-task-detail', task.id)}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-indigo-50/40 hover:border-indigo-200 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                        {task.week}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200/60">
                        Action Required
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {task.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all flex items-center gap-1">
                      Submit <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recently Submitted Work */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" /> Recently Submitted Work
                </h3>
                <p className="text-xs text-slate-500 font-medium">Live repository submissions and mentor verification status.</p>
              </div>

              <button
                onClick={() => onNavigate('dashboard-submissions')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                Submission history <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {summary.recentlySubmittedWork.map((sub) => (
                <div key={sub.id} className="p-4 rounded-2xl border border-slate-100 bg-white space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">{sub.submittedAt}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Approved • Score: {sub.score}/100
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider">
                      {sub.type === 'major_project' ? 'Major Capstone' : 'Weekly Sprint'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900">{sub.title}</h4>

                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={sub.submissionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1 truncate max-w-sm"
                    >
                      <Github className="w-3.5 h-3.5" /> {sub.submissionUrl} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {sub.evaluatorFeedback && (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 italic">
                      "{sub.evaluatorFeedback}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Feedback, Announcements & Notifications */}
        <div className="lg:col-span-5 space-y-8">
          {/* Multi-Tab Interactive Card: Latest Feedback / Announcements / Notifications */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            {/* Tab Headers */}
            <div className="flex items-center border-b border-slate-100 bg-slate-50/50 p-1.5 gap-1">
              <button
                onClick={() => setActiveTab('feedback')}
                className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'feedback'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <MessageSquareQuote className="w-3.5 h-3.5" /> Feedback
              </button>

              <button
                onClick={() => setActiveTab('announcements')}
                className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'announcements'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Megaphone className="w-3.5 h-3.5" /> Announcements
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 relative ${
                  activeTab === 'notifications'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Bell className="w-3.5 h-3.5" /> Notifications
                {unreadCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                )}
              </button>
            </div>

            {/* Tab 1: Latest Feedback (Student Safe - No Admin Notes) */}
            {activeTab === 'feedback' && (
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Latest Technical Mentor Evaluation
                  </h4>
                  <span className="text-[11px] text-slate-400">Authenticated</span>
                </div>

                {summary.latestFeedback.map((fb) => (
                  <div key={fb.id} className="space-y-4">
                    <div className="p-3.5 rounded-2xl bg-indigo-50/50 border border-indigo-100/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-950">{fb.mentorName}</span>
                        <span className="text-[10px] text-indigo-600 font-semibold">{new Date(fb.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs text-indigo-800 font-medium">{fb.feedbackType}</p>
                    </div>

                    {/* Strengths */}
                    <div className="space-y-1.5">
                      <h5 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Key Strengths Observed
                      </h5>
                      <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
                        {fb.strengths.map((str, idx) => (
                          <li key={idx} className="leading-relaxed">{str}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Areas for Improvement */}
                    {fb.areasForImprovement.length > 0 && (
                      <div className="space-y-1.5">
                        <h5 className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" /> Recommendations for Growth
                        </h5>
                        <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
                          {fb.areasForImprovement.map((area, idx) => (
                            <li key={idx} className="leading-relaxed">{area}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Items */}
                    {fb.actionItems.length > 0 && (
                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Next Action Items
                        </h5>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {fb.actionItems.map((act, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-indigo-600 font-bold">•</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Announcements */}
            {activeTab === 'announcements' && (
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Official Academy Bulletins
                  </h4>
                  <span className="text-[11px] text-slate-400">{summary.announcements.length} Active</span>
                </div>

                <div className="space-y-3">
                  {summary.announcements.map((ann) => (
                    <div key={ann.id} className="p-4 rounded-2xl border border-slate-100 bg-white space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          ann.priority === 'urgent' 
                            ? 'bg-rose-100 text-rose-800' 
                            : ann.priority === 'high' 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'bg-indigo-50 text-indigo-700'
                        }`}>
                          {ann.priority}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {new Date(ann.published_at).toLocaleDateString()}
                        </span>
                      </div>

                      <h5 className="text-xs font-bold text-slate-900">{ann.title}</h5>
                      <p className="text-xs text-slate-600 leading-relaxed">{ann.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Notifications */}
            {activeTab === 'notifications' && (
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Student Activity Alerts
                  </h4>
                  <span className="text-[11px] text-indigo-600 font-bold">
                    {unreadCount} Unread
                  </span>
                </div>

                <div className="space-y-2.5">
                  {notificationsList.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => !notif.is_read && handleMarkAsRead(notif.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                        notif.is_read
                          ? 'bg-white border-slate-100 text-slate-600'
                          : 'bg-indigo-50/40 border-indigo-200 text-slate-900 ring-1 ring-indigo-500/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{notif.title}</span>
                        {!notif.is_read && (
                          <span className="w-2 h-2 rounded-full bg-indigo-600" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{notif.message}</p>
                      <p className="text-[10px] text-slate-400 pt-1">{new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* External Certifications & Skill Badges Preview */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-purple-600" /> Verified External Certifications
                </h3>
                <p className="text-xs text-slate-500 font-medium">HackerRank, Coursera, AWS, LeetCode credentials</p>
              </div>

              {onOpenAddExtCred && (
                <button
                  onClick={onOpenAddExtCred}
                  className="text-xs font-bold text-purple-600 hover:text-purple-800 flex items-center gap-0.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {summary.externalCredentials.items.slice(0, 3).map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl border border-slate-100 bg-purple-50/20 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                      {item.platform}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {item.status === 'verified' ? 'Verified' : 'In Review'}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900">{item.title}</h5>
                  <p className="text-[11px] text-slate-500 truncate">{item.skills.join(' • ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
