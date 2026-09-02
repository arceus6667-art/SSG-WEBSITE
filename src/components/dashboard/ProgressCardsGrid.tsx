import React from 'react';
import { 
  Clock, 
  CheckSquare, 
  Layers, 
  FolderGit2, 
  Award, 
  FileCheck2, 
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus
} from 'lucide-react';
import { StudentDashboardFullSummary } from '../../lib/studentDashboardData';

interface ProgressCardsGridProps {
  summary: StudentDashboardFullSummary;
  onNavigate: (route: any, param?: string) => void;
  onOpenLogHours?: () => void;
  onOpenAddExtCred?: () => void;
}

export const ProgressCardsGrid: React.FC<ProgressCardsGridProps> = ({
  summary,
  onNavigate,
  onOpenLogHours,
  onOpenAddExtCred
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Internship Performance & Core Metrics</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Calculated dynamically from verified academic submissions and mentor evaluations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Card 1: Hours */}
        <div 
          onClick={onOpenLogHours}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                {summary.hours.percentage}%
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Verified Hours</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">{summary.hours.verified}</span>
              <span className="text-xs font-semibold text-slate-400">/ {summary.hours.required} hrs</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, summary.hours.percentage)}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>Weekly pace: <strong>~{summary.hours.recentWeeklyPace}h/wk</strong></span>
              <span className="text-indigo-600 font-bold group-hover:underline flex items-center gap-0.5">
                + Log <Plus className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Tasks */}
        <div 
          onClick={() => onNavigate('dashboard-tasks')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckSquare className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                {summary.tasks.percentage}%
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Curriculum Tasks</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">{summary.tasks.completed}</span>
              <span className="text-xs font-semibold text-slate-400">/ {summary.tasks.total} Tasks</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, summary.tasks.percentage)}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>{summary.tasks.pending === 0 ? 'All Completed' : `${summary.tasks.pending} Pending`}</span>
              <span className="text-blue-600 font-bold group-hover:underline flex items-center">
                View <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Mini Projects */}
        <div 
          onClick={() => onNavigate('dashboard-internship-projects')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 flex items-center gap-0.5">
                <CheckCircle2 className="w-3 h-3" /> {summary.miniProjects.percentage}%
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Mini Projects</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">{summary.miniProjects.completed}</span>
              <span className="text-xs font-semibold text-slate-400">/ {summary.miniProjects.total} Completed</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, summary.miniProjects.percentage)}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span className="text-emerald-700 font-semibold">100% Milestone Passed</span>
              <span className="text-emerald-600 font-bold group-hover:underline flex items-center">
                Projects <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Card 4: Major Projects */}
        <div 
          onClick={() => onNavigate('dashboard-internship-projects')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
                {summary.majorProjects.approved}/{summary.majorProjects.required} Done
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Major Projects</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">{summary.majorProjects.approved}</span>
              <span className="text-xs font-semibold text-slate-400">/ {summary.majorProjects.required} Required</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-amber-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, summary.majorProjects.percentage)}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>Capstone 3 in progress</span>
              <span className="text-amber-600 font-bold group-hover:underline flex items-center">
                Submit <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Card 5: External Credentials */}
        <div 
          onClick={onOpenAddExtCred || (() => onNavigate('dashboard-credentials'))}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-purple-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                {summary.externalCredentials.percentage}%
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">External Creds</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">{summary.externalCredentials.verifiedCount}</span>
              <span className="text-xs font-semibold text-slate-400">/ {summary.externalCredentials.targetCount} Badges</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-purple-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, summary.externalCredentials.percentage)}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>AWS, HackerRank, Meta</span>
              <span className="text-purple-600 font-bold group-hover:underline flex items-center">
                + Add <Plus className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Card 6: Final Evaluation */}
        <div 
          onClick={() => onNavigate('dashboard-internship-completion')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-teal-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                summary.finalEvaluation.status === 'Certified' || summary.finalEvaluation.status === 'Distinction'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-teal-50 text-teal-700'
              }`}>
                {summary.finalEvaluation.status}
              </span>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Final Evaluation</h3>
            <div className="mt-1">
              <span className="text-lg font-black text-slate-900 truncate block">
                {summary.finalEvaluation.status === 'Pending' 
                  ? 'Pending' 
                  : summary.finalEvaluation.overallScore 
                    ? `${summary.finalEvaluation.overallScore}%` 
                    : 'Pending'}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-teal-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${summary.finalEvaluation.status === 'Pending' ? 50 : 100}%` }} 
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span className="truncate max-w-[90px]">
                {summary.finalEvaluation.status === 'Pending' ? 'Viva Scheduled' : summary.finalEvaluation.grade || 'Grade A+'}
              </span>
              <span className="text-teal-600 font-bold group-hover:underline flex items-center">
                Audit <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
