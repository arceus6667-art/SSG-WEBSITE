import React from 'react';
import { 
  ArrowRight, Search, Play, Users, Layers, Star, 
  Sparkles, Award, ShieldCheck, Check, Laptop, Code2, 
  BarChart3, Smartphone, Globe, Lock, Cloud, Palette, Blocks, 
  Target, FileText, Clock, Bell, CheckCircle, ChevronRight
} from 'lucide-react';
import { PageRoute } from '../types';
import { Interactive3DCard } from '../components/Interactive3DCard';
import { Logo } from '../components/Logo';

interface HomeProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenApply: (title?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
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
    <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
        
        {/* Subtle 3D background dot matrix & ambient lighting */}
        <div className="absolute top-6 right-12 w-72 sm:w-96 h-72 sm:h-96 bg-dot-grid opacity-30 sm:opacity-40 pointer-events-none"></div>
        <div className="absolute -top-24 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            
            {/* Hero Left Column */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
              
              {/* Top Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/90 text-emerald-800 text-xs font-semibold shadow-xs">
                <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600 shrink-0" />
                <span className="truncate">Build Skills. Gain Experience. Get Recognized.</span>
              </div>

              {/* Main Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Learn. Build.<br />
                <span className="text-[#14472d]">Prove.</span>
              </h1>

              {/* Subtitle Description */}
              <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed font-medium">
                SkillSet Go Edutech helps students gain real-world experience through structured internships, practical projects and verified credentials.
              </p>

              {/* 3D Action Buttons - full width on mobile, inline on desktop */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <button
                  onClick={() => onNavigate('internships')}
                  className="btn-3d-primary w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px]"
                >
                  <span>Explore Internships</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('how-it-works')}
                  className="btn-3d-secondary w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px]"
                >
                  <span>How It Works</span>
                  <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center shrink-0">
                    <Play className="w-2.5 h-2.5 fill-slate-800 text-slate-800 ml-0.5" />
                  </div>
                </button>
              </div>

            </div>

            {/* Hero Right Column: 3D Isometric Dashboard */}
            <div className="lg:col-span-6 relative mt-2 lg:mt-0">
              <Interactive3DCard maxTilt={5} glare={true}>
                
                {/* Outer 3D Chassis */}
                <div className="relative rounded-2xl sm:rounded-3xl bg-slate-900 p-2 sm:p-3 shadow-2xl border border-slate-800 transform rotate-0 lg:rotate-1 hover:rotate-0 transition-transform duration-500">
                  
                  {/* Top Bar with SkillSet Go branding & controls */}
                  <div className="flex items-center justify-between px-2.5 sm:px-3 py-2 border-b border-slate-800/80 text-slate-300 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-md bg-emerald-600 flex items-center justify-center text-white text-[10px] font-black">
                        S
                      </div>
                      <span className="font-bold text-slate-100 text-xs tracking-wide">Dashboard</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Bell className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
                      <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-white font-bold">
                        A
                      </div>
                    </div>
                  </div>

                  {/* Inner Application Canvas */}
                  <div className="bg-[#f8fafc] rounded-xl sm:rounded-2xl p-3 sm:p-5 text-slate-800 space-y-3 sm:space-y-4">
                    
                    {/* Welcome Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-sm sm:text-lg font-black text-slate-900 flex items-center gap-1.5">
                          Welcome back, Aman! <span className="text-base sm:text-lg">👋</span>
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">Keep learning, keep building.</p>
                      </div>
                      <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-emerald-100 text-emerald-800 text-[9px] sm:text-[10px] font-bold rounded-full shrink-0">
                        Active Cohort
                      </span>
                    </div>

                    {/* Overall Progress & Stats Box */}
                    <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-xs space-y-2.5 sm:space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">Overall Progress</span>
                        <span className="font-black text-emerald-700 text-sm">68%</span>
                      </div>
                      
                      <div className="w-full bg-slate-100 h-2 sm:h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200/50">
                        <div className="bg-gradient-to-r from-emerald-600 to-green-500 h-full rounded-full w-[68%] transition-all duration-1000 shadow-xs"></div>
                      </div>

                      {/* 2x2 on small mobile, 4 cols on tablet/desktop */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 pt-2 border-t border-slate-100 text-center">
                        <div className="bg-slate-50/80 p-1.5 rounded-lg sm:rounded-xl border border-slate-100">
                          <div className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase truncate">Tasks Done</div>
                          <div className="text-[11px] sm:text-xs font-black text-slate-900">14/20</div>
                        </div>
                        <div className="bg-slate-50/80 p-1.5 rounded-lg sm:rounded-xl border border-slate-100">
                          <div className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase truncate">Projects Done</div>
                          <div className="text-[11px] sm:text-xs font-black text-slate-900">3/5</div>
                        </div>
                        <div className="bg-slate-50/80 p-1.5 rounded-lg sm:rounded-xl border border-slate-100">
                          <div className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase truncate">Submissions</div>
                          <div className="text-[11px] sm:text-xs font-black text-slate-900">18</div>
                        </div>
                        <div className="bg-slate-50/80 p-1.5 rounded-lg sm:rounded-xl border border-slate-100">
                          <div className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase truncate">Reviews</div>
                          <div className="text-[11px] sm:text-xs font-black text-emerald-600">2 Pending</div>
                        </div>
                      </div>
                    </div>

                    {/* Middle Grid: Progress Chart & Next Task */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
                      
                      {/* Left: My Progress Interactive Chart (Span 7) */}
                      <div className="sm:col-span-7 bg-white p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] sm:text-[11px] font-bold text-slate-800">My Progress</span>
                          <span className="text-[8px] sm:text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 sm:px-2 py-0.5 rounded-md border border-emerald-200/60">
                            +14% this week
                          </span>
                        </div>

                        {/* Smooth Vector Trendline with glowing 82% badge */}
                        <div className="relative h-20 sm:h-24 w-full pt-1">
                          <svg className="w-full h-full overflow-visible" viewBox="0 0 200 80" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="chartGreenGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>
                            
                            {/* Grid Guidelines */}
                            <line x1="0" y1="20" x2="200" y2="20" stroke="#f1f5f9" strokeDasharray="3 3" />
                            <line x1="0" y1="50" x2="200" y2="50" stroke="#f1f5f9" strokeDasharray="3 3" />
                            
                            {/* Area Fill */}
                            <path
                              d="M 0,65 Q 40,55 70,45 T 140,25 T 200,10 L 200,80 L 0,80 Z"
                              fill="url(#chartGreenGrad)"
                            />

                            {/* Line Stroke */}
                            <path
                              d="M 0,65 Q 40,55 70,45 T 140,25 T 200,10"
                              fill="none"
                              stroke="#059669"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />

                            {/* Milestone Dot */}
                            <circle cx="140" cy="25" r="3.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
                            <circle cx="200" cy="10" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                          </svg>

                          {/* Floating 82% pill tag */}
                          <div className="absolute top-1 right-2 bg-emerald-600 text-white text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs">
                            82%
                          </div>
                        </div>
                      </div>

                      {/* Right: Next Task Card (Span 5) */}
                      <div className="sm:col-span-5 bg-white p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="text-[8px] sm:text-[9px] uppercase font-bold text-slate-400">Next Task</div>
                          <div className="text-xs font-bold text-slate-900 mt-0.5 sm:mt-1 leading-snug">
                            Build Responsive Dashboard UI
                          </div>
                          <div className="text-[9px] sm:text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>Due: 22 Aug 2026</span>
                          </div>
                        </div>
                        <button
                          onClick={() => onNavigate('internships')}
                          className="w-full mt-2 py-2 sm:py-1.5 bg-[#14472d] hover:bg-[#0f3a24] text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer text-center shadow-xs min-h-[36px] flex items-center justify-center"
                        >
                          Continue Task
                        </button>
                      </div>

                    </div>

                    {/* Bottom: Recent Activity */}
                    <div className="bg-white p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Recent Activity</span>
                        <span className="text-[9px] sm:text-[10px] font-semibold text-emerald-700 cursor-pointer hover:underline">View All</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 text-[10px]">
                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                          <div className="truncate">
                            <span className="font-bold text-slate-800 block truncate">Task 04 submitted</span>
                            <span className="text-slate-400 text-[8px] sm:text-[9px]">2 hours ago</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                          <div className="truncate">
                            <span className="font-bold text-slate-800 block truncate">Project 02 approved</span>
                            <span className="text-slate-400 text-[8px] sm:text-[9px]">5 hours ago</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                          <div className="truncate">
                            <span className="font-bold text-slate-800 block truncate">Feedback received</span>
                            <span className="text-slate-400 text-[8px] sm:text-[9px]">1 day ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </Interactive3DCard>

              {/* Floating Verified Certificate 3D Badge */}
              <div 
                onClick={() => onNavigate('verify')}
                className="absolute -bottom-3 sm:-bottom-5 right-2 sm:-right-5 bg-white border border-slate-200 badge-3d-float rounded-2xl p-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3 z-30 animate-float-badge cursor-pointer group shadow-lg"
              >
                <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs font-black text-slate-900 leading-tight flex items-center gap-1">
                    <span>Verified</span>
                    <CheckCircle className="w-3 h-3 text-emerald-600 fill-emerald-100" />
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-slate-500 font-semibold">Certificate</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. METRICS STATS BAR */}
      <section className="py-4 sm:py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md p-5 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
              
              {/* Stat 1 */}
              <div className="flex items-center gap-4 p-2 sm:p-0 rounded-xl bg-slate-50/50 sm:bg-transparent border sm:border-0 border-slate-100 group cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">10+</div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">In-Demand Domains</div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-4 p-2 sm:p-0 rounded-xl bg-slate-50/50 sm:bg-transparent border sm:border-0 border-slate-100 group cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">150+</div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">Practical Projects</div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center gap-4 p-2 sm:p-0 rounded-xl bg-slate-50/50 sm:bg-transparent border sm:border-0 border-slate-100 group cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">97%</div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">Satisfaction Rate</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: WHAT IS SKILLSET GO? */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Visual 3D Photo Grid on Left (Span 6) */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Top Photo */}
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100 h-48 sm:h-64 relative group">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  alt="Students collaborating"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                
                {/* Learn by doing tactile 3D card */}
                <div className="bg-emerald-50/80 border border-emerald-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 space-y-2 flex flex-col justify-center shadow-xs card-3d-tactile">
                  <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-sm">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">Learn by Doing</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Work on real projects and practical tasks.
                  </p>
                </div>

                {/* Laptop Workspace Photo */}
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-slate-200 bg-slate-100 h-32 sm:h-36 relative">
                  <img
                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
                    alt="Laptop code workspace"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>
            </div>

            {/* Content on Right (Span 6) */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
              <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <span className="w-1.5 h-4 bg-emerald-600 rounded-full"></span>
                <span>WHAT IS SKILLSET GO?</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Your Path to Real-World Skills & Opportunities
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                SkillSet Go Edutech is an internship and experiential learning platform for college students. We bridge the gap between academic learning and industry expectations.
              </p>

              {/* Feature Checklist with bold Green check icons */}
              <div className="space-y-3 sm:space-y-3.5 pt-1 sm:pt-2">
                {[
                  'Industry-relevant Internship Programs',
                  'Mentored Projects & Practical Tasks',
                  'Professional Evaluation & Feedback',
                  'Verified Certificates to Showcase Your Skills',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#14472d] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SECTION: CHOOSE YOUR CAREER PATH (TOP DOMAINS) */}
      <section className="py-12 sm:py-16 bg-slate-50/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-4 bg-emerald-600 rounded-full"></span>
              <span>EXPLORE TOP DOMAINS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Choose Your Career Path
            </h2>
          </div>

          {/* 10 Domains Grid: 2 cols on mobile, 3 cols on tablet, 5 cols on desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4">
            {domains.map((dom) => (
              <div
                key={dom.slug}
                onClick={() => onNavigate('internship-detail', dom.slug)}
                className="card-3d-tactile p-3.5 sm:p-5 rounded-2xl cursor-pointer group flex flex-col justify-between min-h-[110px] sm:min-h-[130px]"
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-100 transition-all shadow-xs shrink-0">
                    {dom.icon}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug line-clamp-2">
                    {dom.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* View All Internships 3D Button */}
          <div className="text-center pt-2">
            <button
              onClick={() => onNavigate('internships')}
              className="btn-3d-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-bold cursor-pointer min-h-[44px]"
            >
              <span>View All Internships</span>
              <ArrowRight className="w-4 h-4 text-emerald-700" />
            </button>
          </div>

        </div>
      </section>

      {/* 5. SECTION: HOW IT WORKS (SIMPLE STEPS TO GET STARTED) */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-4 bg-emerald-600 rounded-full"></span>
              <span>HOW IT WORKS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Simple Steps to Get Started
            </h2>
          </div>

          {/* 4 Connected 3D Step Nodes */}
          <div className="relative">
            
            {/* Horizontal Connecting Dotted Line */}
            <div className="hidden lg:block absolute top-8 left-20 right-20 border-t-2 border-dashed border-emerald-200 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              
              {/* Step 1 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 p-3 sm:p-0 rounded-2xl bg-slate-50/60 sm:bg-transparent border sm:border-0 border-slate-100 group">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-emerald-50/80 border-2 border-emerald-200/90 shadow-md flex items-center justify-center text-emerald-700 relative shrink-0 group-hover:scale-110 transition-transform">
                  <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                    01
                  </span>
                  <Search className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700" />
                </div>
                <div className="text-left sm:text-center space-y-0.5 sm:space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">Choose Internship</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
                    Select a domain and internship that matches your goals.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 p-3 sm:p-0 rounded-2xl bg-slate-50/60 sm:bg-transparent border sm:border-0 border-slate-100 group">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-emerald-50/80 border-2 border-emerald-200/90 shadow-md flex items-center justify-center text-emerald-700 relative shrink-0 group-hover:scale-110 transition-transform">
                  <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                    02
                  </span>
                  <Code2 className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700" />
                </div>
                <div className="text-left sm:text-center space-y-0.5 sm:space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">Complete Tasks</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
                    Work on practical tasks and real-world projects.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 p-3 sm:p-0 rounded-2xl bg-slate-50/60 sm:bg-transparent border sm:border-0 border-slate-100 group">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-emerald-50/80 border-2 border-emerald-200/90 shadow-md flex items-center justify-center text-emerald-700 relative shrink-0 group-hover:scale-110 transition-transform">
                  <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                    03
                  </span>
                  <FileText className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700" />
                </div>
                <div className="text-left sm:text-center space-y-0.5 sm:space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">Get Evaluated</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
                    Submit your work and receive feedback from mentors.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 p-3 sm:p-0 rounded-2xl bg-slate-50/60 sm:bg-transparent border sm:border-0 border-slate-100 group">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-emerald-50/80 border-2 border-emerald-200/90 shadow-md flex items-center justify-center text-emerald-700 relative shrink-0 group-hover:scale-110 transition-transform">
                  <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                    04
                  </span>
                  <Award className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700" />
                </div>
                <div className="text-left sm:text-center space-y-0.5 sm:space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">Earn Certificate</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
                    Get a verified certificate and showcase your skills.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 6. CALL TO ACTION 3D BANNER */}
      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#12472d] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-800">
            
            {/* Subtle decorative dot grid */}
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-dot-grid-dark opacity-20 pointer-events-none"></div>

            {/* Left Content */}
            <div className="space-y-2 text-center md:text-left z-10">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Ready to Build Your Future?
              </h2>
              <p className="text-emerald-100/90 text-xs sm:text-sm font-normal max-w-xl">
                Join SkillSet Go Edutech today and take the first step towards real-world success.
              </p>
            </div>

            {/* Right Action 3D Button */}
            <div className="z-10 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => onNavigate('internships')}
                className="btn-3d-secondary w-full sm:w-auto px-8 py-3.5 rounded-full text-[#12472d] font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
              >
                <span>Explore Internships</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
