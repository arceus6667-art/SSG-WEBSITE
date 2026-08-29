import React from 'react';
import { CheckCircle2, Award, ArrowRight, ShieldCheck, Clock, BookOpen } from 'lucide-react';
import { PageRoute } from '../types';

interface ApplicationSuccessPageProps {
  enrollmentId: string;
  onNavigate: (route: PageRoute) => void;
}

export const ApplicationSuccessPage: React.FC<ApplicationSuccessPageProps> = ({ enrollmentId, onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-6 animate-fadeIn">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200 shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Successfully Submitted
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Application Submitted!</h1>
          <p className="text-sm text-slate-600">Your application has been registered in our system and notification email has been dispatched.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Application / Enrollment ID</span>
            <span className="text-sm font-mono font-bold text-indigo-600">{enrollmentId || 'SSG-ENR-9842'}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Next Step</span>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">Payment Verification (2-4 hrs)</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Status</span>
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">Pending Review</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex-1 py-3.5 px-6 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
          >
            Go to Student Dashboard <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('internships')}
            className="py-3.5 px-6 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-colors"
          >
            Browse More
          </button>
        </div>
      </div>
    </div>
  );
};
