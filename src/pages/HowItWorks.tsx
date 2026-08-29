import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, BookOpen, ArrowRight, Layers, Users, Code2, Award, Zap } from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { Interactive3DCard } from '../components/Interactive3DCard';

interface HowItWorksProps {
  onNavigate: (route: PageRoute) => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white py-8 sm:py-16 text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>LEARN • BUILD • PROVE METHODOLOGY</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-sans">
            How SKILL SET GO Works
          </h1>
          
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed font-medium">
            Our end-to-end experiential framework designed for college students to bridge academic theory and industry engineering.
          </p>
        </div>

        {/* 3 Step Deep Dive */}
        <div className="space-y-5 sm:space-y-8">
          
          {/* Step 1: LEARN */}
          <Interactive3DCard maxTilt={6}>
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-8 shadow-sm">
              <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-emerald-600 text-white font-black text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-md">
                01
              </div>
              <div className="space-y-2 sm:space-y-3 flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-700 font-mono">PHASE 1: FOUNDATION</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500">LEARN</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-slate-900">Choose Your Internship Domain</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Browse through our 10 active internship domains spanning Software Engineering, AI & Machine Learning, Cloud Architecture, UI/UX Design, Cyber Security, and more. Review project counts, skill requirements, and select your preferred track.
                </p>
              </div>
            </div>
          </Interactive3DCard>

          {/* Step 2: BUILD */}
          <Interactive3DCard maxTilt={6}>
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-8 shadow-sm">
              <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-emerald-700 text-white font-black text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-md">
                02
              </div>
              <div className="space-y-2 sm:space-y-3 flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-700 font-mono">PHASE 2: EXECUTION</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500">BUILD</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-slate-900">Build Production-Grade Projects</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Work through structured milestone briefs. Write production-grade code, utilize GitHub version control, and complete hands-on assignments designed by industry veterans.
                </p>
              </div>
            </div>
          </Interactive3DCard>

          {/* Step 3: PROVE */}
          <Interactive3DCard maxTilt={6}>
            <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-emerald-500 p-5 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-8 shadow-md bg-gradient-to-r from-emerald-50/40 via-white to-green-50/40">
              <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-[#14472d] text-white font-black text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-md">
                03
              </div>
              <div className="space-y-2 sm:space-y-3 flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-700 font-mono">PHASE 3: VALIDATION</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500">PROVE</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-slate-900">Earn Verified Cryptographic Credentials</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Upon mentor review and project completion, receive an official verifiable credential ID and certificate hash. Recruiters, colleges, and hiring managers can validate your record with 100% confidence.
                </p>
              </div>
            </div>
          </Interactive3DCard>

        </div>

        {/* CTA Card */}
        <div className="bg-[#14472d] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center space-y-4 sm:space-y-6 relative overflow-hidden border border-emerald-700 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-black">Ready to Begin Your Internship?</h2>
          <p className="text-emerald-100/90 text-xs sm:text-sm max-w-xl mx-auto font-medium">
            Choose from 10 domains and start writing code on real GitHub projects today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('internships')}
              className="btn-3d-secondary w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm text-[#14472d] flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
            >
              <span>Explore All Internships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
