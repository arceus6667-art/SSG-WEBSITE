import React, { useRef } from 'react';
import { 
  ArrowRight, Sparkles, Star, BookOpen, Monitor, Users, 
  TrendingUp, Globe, Rocket, Trophy, Calendar, Mail, 
  CheckCircle2, Award, Briefcase, GraduationCap, Lightbulb, 
  HeartHandshake, ChevronRight, Play, Check, Laptop, Code2, 
  BarChart3, Smartphone, Lock, Cloud, Palette, Blocks, Target, 
  FileText, Clock, Bell, CheckCircle, ShieldCheck
} from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { Hero3DScene } from '../components/Hero3DScene';
import { CloudScrollOverlay } from '../components/CloudScrollOverlay';
import { PosterSections } from '../components/PosterSections';
import { Interactive3DCard } from '../components/Interactive3DCard';

interface HomeProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenApply: (title?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenApply }) => {
  const detailsRef = useRef<HTMLDivElement>(null);

  const handleScrollToDetails = () => {
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const domains = [
    {
      title: 'AI & Machine Learning',
      slug: 'ai-machine-learning-engineering',
      icon: <Sparkles className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Data Science & Analytics',
      slug: 'data-science-analytics',
      icon: <BarChart3 className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Python Development',
      slug: 'python-development-internship',
      icon: <Code2 className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Web Development',
      slug: 'full-stack-web-development',
      icon: <Globe className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'App Development',
      slug: 'mobile-app-development',
      icon: <Smartphone className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Cybersecurity',
      slug: 'cyber-security-internship',
      icon: <Lock className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Cloud & DevOps',
      slug: 'cloud-computing-devops',
      icon: <Cloud className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'UI/UX Design',
      slug: 'ui-ux-design-internship',
      icon: <Palette className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Blockchain & Web3',
      slug: 'web3-blockchain-internship',
      icon: <Blocks className="w-5 h-5 text-emerald-700" />,
    },
    {
      title: 'Digital Marketing & SEO',
      slug: 'product-management-internship',
      icon: <Target className="w-5 h-5 text-emerald-700" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafcfb] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      
      {/* ========================================================
          PART 1: HERO LANDING STAGE (EXACT MATCH TO IMAGE 2)
          ======================================================== */}
      <section className="relative pt-4 pb-8 sm:pt-6 sm:pb-12 lg:pt-8 lg:pb-16 overflow-hidden bg-gradient-to-b from-[#f7fbf9] via-[#ffffff] to-[#eef7f2]/50">
        
        {/* Subtle Ambient Shapes & Background Accents */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute top-6 right-12 w-64 h-64 bg-dot-grid opacity-25 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Main Hero Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-2 sm:pt-4">
            
            {/* Left Column: Headlines, Cyan Brush Badge, Description & Yellow CTA Button */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
              
              {/* Giant 3D Display Headline */}
              <div className="space-y-1">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.02] uppercase drop-shadow-xs">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#15803d] via-[#16a34a] to-[#15803d]"
                    style={{
                      textShadow: '0 3px 6px rgba(22, 101, 52, 0.2)'
                    }}
                  >
                    INTERNSHIP
                  </span>
                  <span className="block text-slate-900">
                    PROGRAM 2026
                  </span>
                </h1>
              </div>

              {/* Cyan / Teal Highlighter Brush Badge */}
              <div className="inline-block relative">
                <div className="px-5 py-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 text-white shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
                  <span className="text-sm sm:text-base font-extrabold italic tracking-wide drop-shadow-xs">
                    Learn. Build. Experience. Grow.
                  </span>
                </div>
              </div>

              {/* Explanatory Paragraph */}
              <p className="text-sm sm:text-base text-slate-700 max-w-xl leading-relaxed font-medium">
                <strong className="text-slate-900">Skillset Go EduTech</strong> is excited to announce its <strong className="text-emerald-800">Internship Program 2026</strong>, designed to help students gain practical exposure, develop industry-relevant skills, and work on meaningful projects.
              </p>

              {/* Yellow 3D CTA Button: "YOUR JOURNEY STARTS HERE! ➔" */}
              <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => onOpenApply()}
                  className="group relative inline-flex items-center justify-between gap-4 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black text-sm sm:text-base shadow-xl border-2 border-yellow-300 transform hover:-translate-y-0.5 active:translate-y-1 transition-all cursor-pointer"
                  style={{
                    boxShadow: '0 6px 0 #ca8a04, 0 12px 24px rgba(202, 138, 4, 0.35)'
                  }}
                >
                  <span className="tracking-wide uppercase">YOUR JOURNEY STARTS HERE!</span>
                  
                  {/* Circular Badge with Arrow */}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </div>
                </button>

                <button
                  onClick={() => onNavigate('internships')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
                >
                  <span>Explore Tracks</span>
                  <ChevronRight className="w-4 h-4 text-emerald-700" />
                </button>
              </div>

              {/* Fast Highlights Pill */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 font-semibold">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>10+ Tech &amp; Management Domains</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>ISO 9001:2015 Verified Credentials</span>
                </div>
              </div>

            </div>

            {/* Right Column: High-Fidelity 3D Composition (Laptop, Books, Cap, Code Cube, Bulb, Student in Beanbag) */}
            <div className="lg:col-span-6 relative mt-4 lg:mt-0 flex items-center justify-center">
              <Hero3DScene />
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================
          PART 2: CLOUD-SCROLL OVERLAY (FRAMER MOTION ANIMATION)
          (Clouds float up as user scrolls, revealing main content)
          ======================================================== */}
      <CloudScrollOverlay onScrollPast={handleScrollToDetails}>
        <div ref={detailsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Poster Sections: Why Join, Important Dates, What to Expect, Vision, Brand Values, Ready to Level Up */}
          <PosterSections 
            onNavigate={onNavigate}
            onOpenApply={onOpenApply}
          />

          {/* ========================================================
              PART 4: INTERACTIVE DOMAIN EXPLORER & SYLLABUS
              ======================================================== */}
          <section className="py-12 sm:py-16 border-t border-slate-200">
            <div className="space-y-8 sm:space-y-10">
              
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-4 bg-emerald-600 rounded-full"></span>
                  <span>CHOOSE YOUR DOMAIN</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  Select Your Internship Track
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  Choose from 10 industry-aligned specializations and start building your career portfolio today.
                </p>
              </div>

              {/* 10 Domains Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {domains.map((dom) => (
                  <div
                    key={dom.slug}
                    onClick={() => onNavigate('internship-detail', dom.slug)}
                    className="card-3d-tactile p-4 sm:p-5 rounded-2xl cursor-pointer group flex flex-col justify-between min-h-[120px] sm:min-h-[140px] hover:border-emerald-500"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-100 transition-all shadow-2xs shrink-0">
                        {dom.icon}
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug line-clamp-2">
                        {dom.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 pt-2 border-t border-slate-100">
                      <span>View Track</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Action buttons row */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => onNavigate('internships')}
                  className="btn-3d-primary w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <span>Browse All 10 Domains</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onOpenApply()}
                  className="btn-3d-secondary w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <span>Direct Application Form</span>
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </button>
              </div>

            </div>
          </section>

          {/* ========================================================
              PART 5: HOW IT WORKS & VERIFICATION ASSURANCE
              ======================================================== */}
          <section className="py-12 sm:py-16 bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-10 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: 4 Simple Steps */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-4 bg-emerald-600 rounded-full"></span>
                    <span>HOW THE INTERNSHIP WORKS</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                    4 Steps to Certificate &amp; Career Growth
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <div className="flex items-center gap-2 font-black text-emerald-800 text-xs">
                      <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px]">1</span>
                      <span>Enroll in Domain</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Select your chosen cohort and receive instant task access.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <div className="flex items-center gap-2 font-black text-sky-800 text-xs">
                      <span className="w-5 h-5 rounded-full bg-sky-700 text-white flex items-center justify-center text-[10px]">2</span>
                      <span>Complete Tasks</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Build real projects using modern tech stacks and git workflows.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <div className="flex items-center gap-2 font-black text-cyan-800 text-xs">
                      <span className="w-5 h-5 rounded-full bg-cyan-700 text-white flex items-center justify-center text-[10px]">3</span>
                      <span>Mentor Review</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Receive actionable code reviews and structured feedback.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <div className="flex items-center gap-2 font-black text-emerald-900 text-xs">
                      <span className="w-5 h-5 rounded-full bg-emerald-900 text-white flex items-center justify-center text-[10px]">4</span>
                      <span>Verified Credential</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Earn a tamper-proof certificate verifiable with QR code.</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Verified Credential Card */}
              <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>ISO 9001:2015 Compliant Verification</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-black text-white">
                    Instantly Verifiable by Recruiters
                  </h4>
                  <p className="text-xs text-emerald-100/80 leading-relaxed">
                    Every completion certificate includes an immutable credential ID and live QR code that employers can verify on our portal in seconds.
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => onNavigate('verify')}
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-colors cursor-pointer text-center"
                  >
                    Verify a Certificate
                  </button>
                  <button
                    onClick={() => onNavigate('how-it-works')}
                    className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Learn More
                  </button>
                </div>
              </div>

            </div>
          </section>

        </div>
      </CloudScrollOverlay>

    </div>
  );
};
