import React, { useState } from 'react';
import { 
  Compass, 
  CheckCircle2, 
  Clock, 
  Lock, 
  ChevronRight, 
  Award, 
  FolderGit2, 
  BookOpen, 
  ArrowRight,
  Sparkles,
  Check
} from 'lucide-react';
import { StudentDashboardFullSummary } from '../../lib/studentDashboardData';

interface RoadmapVisualizationProps {
  summary: StudentDashboardFullSummary;
  onNavigate: (route: any, param?: string) => void;
}

export const RoadmapVisualization: React.FC<RoadmapVisualizationProps> = ({
  summary,
  onNavigate
}) => {
  const [selectedWeek, setSelectedWeek] = useState<number>(3); // Default to active week 3

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
              <Compass className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              4-Week Academic Curriculum & Milestone Roadmap
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Progressive stage-gated learning path for <strong className="text-slate-800">{summary.domain}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/60 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            Current: <strong>Week 3 of 4 Active</strong>
          </span>
        </div>
      </div>

      {/* 4-Week Timeline Stepper */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {summary.roadmapWeeks.map((wk) => {
          const isSelected = selectedWeek === wk.weekNumber;
          const isCompleted = wk.status === 'completed';
          const isInProgress = wk.status === 'in_progress';
          const isUpcoming = wk.status === 'upcoming';

          return (
            <div
              key={wk.weekNumber}
              onClick={() => setSelectedWeek(wk.weekNumber)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected 
                  ? 'border-indigo-600 bg-indigo-50/40 shadow-sm ring-2 ring-indigo-600/10' 
                  : isCompleted
                    ? 'border-emerald-200/80 bg-emerald-50/20 hover:border-emerald-300'
                    : isInProgress
                      ? 'border-indigo-200 bg-indigo-50/20 hover:border-indigo-300'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 opacity-90'
              }`}
            >
              {/* Top Row: Week Badge & Status */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${
                    isCompleted 
                      ? 'bg-emerald-600 text-white' 
                      : isInProgress 
                        ? 'bg-indigo-600 text-white shadow-xs' 
                        : 'bg-slate-200 text-slate-700'
                  }`}>
                    {wk.weekLabel}
                  </span>

                  <div className="flex items-center gap-1">
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 100% Passed
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                        <Clock className="w-3.5 h-3.5" /> In Progress
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
                        Upcoming
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-1.5">
                  {wk.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {wk.description}
                </p>
              </div>

              {/* Bottom Progress Bar & Tasks Indicator */}
              <div className="mt-4 pt-3 border-t border-slate-100/80 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Deliverables: {wk.completedTasksCount}/{wk.tasksCount} done</span>
                  <span className="font-bold text-slate-700">{wk.progressPct}%</span>
                </div>
                <div className="w-full bg-slate-200/80 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      isCompleted ? 'bg-emerald-600' : isInProgress ? 'bg-indigo-600' : 'bg-slate-300'
                    }`}
                    style={{ width: `${wk.progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Week Deep-Dive Card */}
      {(() => {
        const activeWk = summary.roadmapWeeks.find(w => w.weekNumber === selectedWeek) || summary.roadmapWeeks[2];
        return (
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Curriculum Milestone Breakdown
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs font-semibold text-slate-600">{activeWk.weekLabel}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">{activeWk.title}</h4>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('dashboard-tasks')}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  <BookOpen className="w-3.5 h-3.5" /> View Week Tasks & Repo Instructions
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FolderGit2 className="w-4 h-4 text-indigo-600" /> Milestone Deliverables
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  {activeWk.deliverables.map((deliv, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        activeWk.status === 'completed' || (activeWk.status === 'in_progress' && idx === 0)
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="truncate">{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" /> Evaluation Criteria
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Evaluated on strict TypeScript typing, responsive UI component separation, REST status code adherence, and automated unit testing pass rates.
                </p>
                <div className="text-[11px] text-indigo-700 font-semibold flex items-center gap-1">
                  Rubric: Code (40%) • Architecture (30%) • Tests (30%)
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Accreditation Outcome
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Passing this milestone contributes towards the <strong>Distinction Verified Certificate</strong> and unlocks corporate interview referrals.
                </p>
                <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified On-Chain Hash Registry
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
