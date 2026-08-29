import React from 'react';
import { Sparkles, ShieldCheck, BookOpen, Target, Users, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { Interactive3DCard } from '../components/Interactive3DCard';

interface AboutProps {
  onNavigate: (route: PageRoute) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white py-8 sm:py-16 text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>ABOUT SKILL SET GO</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-sans">
            Learn. Build. Prove.
          </h1>
          
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed font-medium">
            We are bridging the gap between traditional college education and modern industry demands through structured internships, production projects, and cryptographic verifiable credentials.
          </p>
        </div>

        {/* Mission Grid in 3D */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          
          <Interactive3DCard maxTilt={8}>
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-emerald-100 shadow-lg space-y-4 h-full">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-md">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">Learn by Doing</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Theory is important, but practical execution builds competence. Every SKILL SET GO internship focuses on building production-ready projects with real GitHub commits.
              </p>
            </div>
          </Interactive3DCard>

          <Interactive3DCard maxTilt={8}>
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-emerald-100 shadow-lg space-y-4 h-full">
              <div className="w-12 h-12 bg-emerald-700 text-white rounded-2xl flex items-center justify-center shadow-md">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">Industry Aligned</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our 10 internship domains are curated based on active employer requirements in software engineering, AI, cloud computing, and design.
              </p>
            </div>
          </Interactive3DCard>

          <Interactive3DCard maxTilt={8}>
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-emerald-400 shadow-xl space-y-4 h-full bg-gradient-to-b from-white to-emerald-50/40">
              <div className="w-12 h-12 bg-emerald-800 text-white rounded-2xl flex items-center justify-center shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">Verifiable Record</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Eliminate resume fraud and ambiguity. Our public verification registry allows anyone to instantly authenticate student project records with an immutable credential ID.
              </p>
            </div>
          </Interactive3DCard>

        </div>

        {/* Story Section */}
        <div className="bg-slate-50 p-6 sm:p-12 rounded-2xl sm:rounded-3xl border border-slate-200 space-y-5 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Our Vision for College Tech Careers</h2>
          <p className="text-slate-700 leading-relaxed text-xs sm:text-base">
            Too many college students face the "chicken-and-egg" dilemma: you need experience to get a tech job, but you need a job to get experience. SKILL SET GO solves this by providing production-grade project cohorts that replicate actual software engineering team environments.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">100% Remote & Self-Paced Schedule</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">Direct GitHub Repository Reviews</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">Free Tier Access for All Students</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">College & University Approved Formats</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-2">
          <button
            onClick={() => onNavigate('internships')}
            className="btn-3d-primary w-full sm:w-auto text-white px-8 py-4 rounded-2xl font-black text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
          >
            <span>Explore All 10 Internship Programs</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
