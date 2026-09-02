import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Copy, 
  Check, 
  Calendar, 
  Clock, 
  Sparkles, 
  TrendingUp, 
  Award,
  Layers,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { StudentDashboardFullSummary } from '../../lib/studentDashboardData';

interface StudentHeaderBannerProps {
  summary: StudentDashboardFullSummary;
  onNavigate: (route: any, param?: string) => void;
  onOpenLogHours?: () => void;
}

export const StudentHeaderBanner: React.FC<StudentHeaderBannerProps> = ({
  summary,
  onNavigate,
  onOpenLogHours
}) => {
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(summary.candidateId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-900/50">
      {/* Decorative background grid and glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-1/4 -bottom-20 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Top Badges & Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold backdrop-blur-md border border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Verified Student Scholar
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold backdrop-blur-md border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {summary.status}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-medium backdrop-blur-md">
              <Layers className="w-3.5 h-3.5 text-slate-400" /> {summary.batchName}
            </span>
          </div>

          {/* Candidate ID with Quick Copy */}
          <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 shadow-inner">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Candidate ID:</span>
            <code className="font-mono text-xs font-bold text-indigo-300 tracking-wide">{summary.candidateId}</code>
            <button
              onClick={handleCopyId}
              title="Copy Candidate ID"
              className="p-1 text-slate-400 hover:text-white rounded transition-colors focus:outline-none"
            >
              {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Main Title & Domain Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              <span>{summary.studentName}</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base font-normal max-w-2xl leading-relaxed">
              Enrolled in <span className="font-bold text-white underline decoration-indigo-400 decoration-2 underline-offset-4">{summary.domain}</span>
            </p>
          </div>

          {/* Overall Progress Gauge Widget */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Overall Progress</span>
              </div>
              <span className="text-lg font-black text-white">{summary.overallProgress}%</span>
            </div>
            
            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700">
              <div 
                className="bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-400 h-2 rounded-full transition-all duration-700 ease-out shadow-xs" 
                style={{ width: `${Math.min(100, Math.max(5, summary.overallProgress))}%` }} 
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Sprint Milestone 3 Active</span>
              <span className="text-emerald-400 font-semibold">On Track for Distinction</span>
            </div>
          </div>
        </div>

        {/* Operational Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Start Date
            </div>
            <p className="text-xs sm:text-sm font-bold text-white truncate">{summary.startDate}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs">
              <Calendar className="w-3.5 h-3.5 text-blue-400" /> End Date
            </div>
            <p className="text-xs sm:text-sm font-bold text-white truncate">{summary.endDate}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> Required Hours
            </div>
            <p className="text-xs sm:text-sm font-bold text-white">{summary.totalRequiredHours} Hours</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Verified Hours</span>
              {onOpenLogHours && (
                <button
                  onClick={onOpenLogHours}
                  className="text-[10px] text-indigo-300 hover:text-white font-semibold underline"
                >
                  + Log
                </button>
              )}
            </div>
            <p className="text-xs sm:text-sm font-bold text-emerald-300">{summary.verifiedHours} Hours</p>
          </div>
        </div>
      </div>
    </div>
  );
};
