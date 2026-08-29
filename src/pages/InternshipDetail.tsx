import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Laptop, Layers, ShieldCheck, CheckCircle2, Sparkles, AlertCircle, Loader2, Award, Terminal } from 'lucide-react';
import { Internship, PageRoute } from '../types';
import { fetchInternshipBySlug } from '../lib/supabase';

interface InternshipDetailProps {
  slug: string;
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenApply: (internship: Internship) => void;
}

export const InternshipDetail: React.FC<InternshipDetailProps> = ({
  slug,
  onNavigate,
  onOpenApply,
}) => {
  const [internship, setInternship] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadItem() {
      setLoading(true);
      const res = await fetchInternshipBySlug(slug);
      if (isMounted) {
        setInternship(res.data);
        setError(res.error);
        setLoading(false);
      }
    }
    loadItem();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
          <p className="text-sm text-slate-500">Loading internship details...</p>
        </div>
      </div>
    );
  }

  if (error || !internship) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Internship Not Found</h2>
          <p className="text-sm text-slate-600">
            {error || 'The internship you are looking for does not exist or has been removed.'}
          </p>
          <button
            onClick={() => onNavigate('internships')}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
          >
            Back to Internship Listings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 py-6 sm:py-12 pb-24 lg:pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Back button */}
        <button
          onClick={() => onNavigate('internships')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Internships
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-10 shadow-xs space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              {internship.domain}
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified Certificate Available
            </span>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {internship.title}
            </h1>
            <p className="text-slate-600 text-sm sm:text-lg leading-relaxed max-w-3xl">
              {internship.description}
            </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-100">
            <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100">
              <div className="text-[10px] sm:text-xs text-slate-500 font-medium">Duration</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1 flex items-center gap-1">
                <Clock className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-emerald-700" />
                {internship.duration}
              </div>
            </div>

            <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100">
              <div className="text-[10px] sm:text-xs text-slate-500 font-medium">Mode</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1 flex items-center gap-1">
                <Laptop className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-emerald-700" />
                {internship.mode}
              </div>
            </div>

            <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100">
              <div className="text-[10px] sm:text-xs text-slate-500 font-medium">Projects</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1 flex items-center gap-1">
                <Layers className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-emerald-700" />
                {internship.project_count} Practical
              </div>
            </div>

            <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100">
              <div className="text-[10px] sm:text-xs text-slate-500 font-medium">Pricing Options</div>
              <div className="text-xs sm:text-sm font-bold text-[#14472d] mt-1">
                {internship.fee}
              </div>
            </div>
          </div>

          {/* Action CTA Box */}
          <div className="p-5 sm:p-6 bg-[#14472d] rounded-2xl text-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6 shadow-md">
            <div>
              <h4 className="font-bold text-base sm:text-lg">Ready to start this internship?</h4>
              <p className="text-xs text-emerald-100/90 mt-1">
                Join college students across the country. Choose Free Core or Verified Track.
              </p>
            </div>
            <button
              onClick={() => onOpenApply(internship)}
              className="btn-3d-secondary px-8 py-3.5 rounded-xl font-bold text-sm text-[#14472d] shadow-md whitespace-nowrap cursor-pointer text-center min-h-[44px]"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Content Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left 2 Cols: What you will build & How it works */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* What Students Will Build */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">What Students Will Build</h3>
              </div>
              <div className="space-y-2.5 sm:space-y-3">
                {internship.what_you_will_build?.map((project, idx) => (
                  <div key={idx} className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 text-xs sm:text-sm">Project {idx + 1}: </span>
                      <span className="text-slate-600 text-xs sm:text-sm">{project}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How the Internship Works */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">How the Internship Works</h3>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {internship.how_it_works?.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-[#14472d] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Col: Eligibility, Skills & Pricing breakdown */}
          <div className="space-y-5 sm:space-y-6">
            {/* Eligibility */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3 sm:space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Eligibility</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{internship.eligibility}</p>
            </div>

            {/* Skills Acquired */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3 sm:space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Key Skills Covered</h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {internship.skills?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing breakdown */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3 sm:space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Pricing & Tracks</h4>
              <div className="space-y-2.5 sm:space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="font-semibold text-slate-900 mb-1">Free Core Access</div>
                  <div className="text-slate-600">{internship.pricing?.free || 'Self-paced project access at zero fee.'}</div>
                </div>
                <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200">
                  <div className="font-semibold text-[#14472d] mb-1 flex items-center gap-1">
                    Verified Professional Track <Sparkles className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div className="text-emerald-800">{internship.pricing?.verified || internship.fee}</div>
                </div>
              </div>
              <button
                onClick={() => onOpenApply(internship)}
                className="btn-3d-primary w-full py-3.5 rounded-xl font-bold text-sm text-white shadow-md transition-all mt-2 min-h-[44px]"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
