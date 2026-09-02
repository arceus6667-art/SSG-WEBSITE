import React from 'react';
import { 
  BookOpen, 
  Monitor, 
  Users, 
  TrendingUp, 
  Globe, 
  Rocket, 
  Trophy, 
  Calendar, 
  Mail, 
  CheckCircle2, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Lightbulb, 
  Compass, 
  HeartHandshake, 
  Sparkles, 
  ArrowRight,
  FolderGit2,
  Building2,
  Share2,
  Linkedin,
  Instagram
} from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from './Logo';

interface PosterSectionsProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenApply: (title?: string) => void;
}

export const PosterSections: React.FC<PosterSectionsProps> = ({ onNavigate, onOpenApply }) => {
  return (
    <div id="program-details" className="space-y-10 sm:space-y-14 pt-4 pb-16">
      
      {/* ========================================================
          1. SPLIT ROW: "WHY JOIN" (LEFT) & "IMPORTANT DATES" (RIGHT)
          ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        
        {/* LEFT CARD: WHY JOIN SKILLSET GO EDUTECH? */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-white rounded-3xl border-2 border-emerald-500/30 shadow-xl overflow-hidden flex-1 flex flex-col">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-[#14532d] via-[#15803d] to-[#16a34a] px-6 py-4 text-white text-center shadow-md">
              <h2 className="text-base sm:text-lg font-black tracking-wider uppercase drop-shadow-xs">
                WHY JOIN SKILLSET GO EDUTECH?
              </h2>
            </div>

            {/* List of 7 Core Benefits */}
            <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-emerald-50/20">
              {[
                { icon: <BookOpen className="w-5 h-5 text-emerald-700" />, title: 'Practical Learning', desc: 'Hands-on tasks over passive theory' },
                { icon: <Monitor className="w-5 h-5 text-emerald-700" />, title: 'Real-World Projects', desc: 'Industry-standard application development' },
                { icon: <Users className="w-5 h-5 text-emerald-700" />, title: 'Mentorship & Guidance', desc: 'Direct review and architectural feedback' },
                { icon: <TrendingUp className="w-5 h-5 text-emerald-700" />, title: 'Skill Development', desc: 'Master in-demand production tools' },
                { icon: <Globe className="w-5 h-5 text-emerald-700" />, title: 'Networking Opportunities', desc: 'Connect with mentors and peers across India' },
                { icon: <Rocket className="w-5 h-5 text-emerald-700" />, title: 'Career Exposure', desc: 'Resume-worthy verified deliverables' },
                { icon: <Trophy className="w-5 h-5 text-emerald-700" />, title: 'Professional Growth', desc: 'Cryptographically verifiable credentials' },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-emerald-50/80 transition-colors group cursor-default"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100/90 border border-emerald-300/80 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-110 group-hover:bg-emerald-200 transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-slate-900 block leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT CARD: IMPORTANT DATES */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-white rounded-3xl border-2 border-emerald-500/30 shadow-xl overflow-hidden flex-1 flex flex-col">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-[#65a30d] via-[#84cc16] to-[#a3e635] px-6 py-4 text-slate-950 text-center shadow-md">
              <h2 className="text-base sm:text-lg font-black tracking-wider uppercase drop-shadow-xs">
                IMPORTANT DATES
              </h2>
            </div>

            {/* Timeline Container */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center bg-gradient-to-b from-white via-slate-50/50 to-emerald-50/30">
              
              {/* Connected Timeline Row */}
              <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 items-start">
                
                {/* Horizontal Dotted Connecting Line for Desktop */}
                <div className="hidden sm:block absolute top-10 left-16 right-16 border-t-2 border-dashed border-emerald-400 z-0"></div>

                {/* Milestone 1: 7th September 2026 */}
                <div className="relative z-10 flex flex-col items-center text-center space-y-3 p-3 rounded-2xl bg-white/80 border border-emerald-100 shadow-xs sm:shadow-none sm:border-0 sm:bg-transparent">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white flex items-center justify-center shadow-lg border-2 border-white transform hover:scale-105 transition-transform">
                    <Calendar className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-xs" />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-black text-emerald-900 block leading-tight">
                      7<sup className="text-xs">TH</sup> SEPTEMBER 2026
                    </span>
                    <p className="text-xs text-slate-600 font-semibold mt-1">
                      Selection &amp; Finalization of Candidates
                    </p>
                  </div>
                </div>

                {/* Milestone 2: After Selection */}
                <div className="relative z-10 flex flex-col items-center text-center space-y-3 p-3 rounded-2xl bg-white/80 border border-cyan-100 shadow-xs sm:shadow-none sm:border-0 sm:bg-transparent">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-lg border-2 border-white transform hover:scale-105 transition-transform">
                    <Mail className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-xs" />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-black text-blue-900 block leading-tight">
                      AFTER SELECTION
                    </span>
                    <p className="text-xs text-slate-600 font-semibold mt-1">
                      Offer letters will be sent to candidates&rsquo; registered email addresses
                    </p>
                  </div>
                </div>

                {/* Milestone 3: 15th September 2026 */}
                <div className="relative z-10 flex flex-col items-center text-center space-y-3 p-3 rounded-2xl bg-white/80 border border-lime-100 shadow-xs sm:shadow-none sm:border-0 sm:bg-transparent">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-lime-500 to-emerald-600 text-white flex items-center justify-center shadow-lg border-2 border-white transform hover:scale-105 transition-transform">
                    <Rocket className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-xs" />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-black text-emerald-950 block leading-tight">
                      15<sup className="text-xs">TH</sup> SEPTEMBER 2026
                    </span>
                    <p className="text-xs text-slate-600 font-semibold mt-1">
                      Internship Program Officially Begins!
                    </p>
                  </div>
                </div>

              </div>

              {/* Callout Info Strip */}
              <div className="mt-8 p-3.5 rounded-2xl bg-emerald-100/70 border border-emerald-300 text-center text-xs text-emerald-950 font-bold flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Applications are currently active for the upcoming 2026 Cohort batch!</span>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* ========================================================
          2. FULL-WIDTH HERO CARD: "WHAT TO EXPECT?"
          ======================================================== */}
      <div className="bg-gradient-to-b from-[#0e7490] via-[#0891b2] to-[#0369a1] rounded-3xl shadow-2xl overflow-hidden border-2 border-cyan-400/40 text-white">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#0284c7] to-[#0369a1] px-6 py-4 text-center border-b border-cyan-300/30">
          <h2 className="text-lg sm:text-xl font-black tracking-wider uppercase text-white drop-shadow-md">
            WHAT TO EXPECT?
          </h2>
        </div>

        {/* 7 Feature Badges Grid */}
        <div className="p-6 sm:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 items-stretch">
            
            {[
              {
                icon: <Monitor className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300" />,
                title: 'Learn industry-relevant skills',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <FolderGit2 className="w-7 h-7 sm:w-8 sm:h-8 text-yellow-300" />,
                title: 'Work on practical projects',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <Globe className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-300" />,
                title: 'Explore different domains and opportunities',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-300" />,
                title: 'Participate in workshops & activities',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <Briefcase className="w-7 h-7 sm:w-8 sm:h-8 text-lime-300" />,
                title: 'Build professional experience',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <Award className="w-7 h-7 sm:w-8 sm:h-8 text-amber-400" />,
                title: 'Showcase achievements & growth',
                bg: 'bg-white/10 hover:bg-white/20'
              },
              {
                icon: <Users className="w-7 h-7 sm:w-8 sm:h-8 text-green-300" />,
                title: 'Become part of an innovative learning community',
                bg: 'bg-white/10 hover:bg-white/20'
              },
            ].map((node, i) => (
              <div 
                key={i}
                className={`${node.bg} rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center justify-between transition-all duration-300 border border-white/15 shadow-sm transform hover:-translate-y-1.5 group cursor-default`}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform mb-3">
                  {node.icon}
                </div>
                <p className="text-xs sm:text-xs font-bold leading-tight text-white drop-shadow-xs">
                  {node.title}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* ========================================================
          3. SPLIT ROW: "OUR VISION" (LEFT) & "OUR BRAND VALUES" (RIGHT)
          ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        
        {/* LEFT CARD: OUR VISION */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-white rounded-3xl border-2 border-emerald-500/30 shadow-xl overflow-hidden flex-1 flex flex-col">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-[#14532d] via-[#15803d] to-[#16a34a] px-6 py-4 text-white text-center shadow-md">
              <h2 className="text-base sm:text-lg font-black tracking-wider uppercase drop-shadow-xs">
                OUR VISION
              </h2>
            </div>

            {/* Vision Content & 3D Ladder Diagram */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6 bg-gradient-to-b from-white to-emerald-50/30">
              
              <div className="space-y-3">
                {/* 4 Pillars Formula */}
                <div className="flex flex-wrap items-center gap-1.5 text-base sm:text-lg font-black">
                  <span className="text-emerald-700">Learn</span>
                  <span className="text-slate-400">➔</span>
                  <span className="text-sky-600">Build</span>
                  <span className="text-slate-400">➔</span>
                  <span className="text-cyan-600">Experience</span>
                  <span className="text-slate-400">➔</span>
                  <span className="text-emerald-900">Grow</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  We believe education should go beyond theory. Our mission is to create opportunities where students can learn new skills, build practical knowledge, gain real-world experience, and grow professionally.
                </p>
              </div>

              {/* 3D Visual Mountain / Stepping Ladder Illustration */}
              <div className="relative bg-emerald-50/80 rounded-2xl p-4 border border-emerald-200 overflow-hidden">
                <svg viewBox="0 0 400 120" className="w-full h-24" fill="none">
                  {/* Step 1 */}
                  <rect x="20" y="80" width="80" height="40" rx="6" fill="#10b981" />
                  <text x="60" y="105" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">Learn</text>
                  
                  {/* Step 2 */}
                  <rect x="110" y="60" width="80" height="60" rx="6" fill="#0284c7" />
                  <text x="150" y="95" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">Build</text>

                  {/* Step 3 */}
                  <rect x="200" y="40" width="80" height="80" rx="6" fill="#0891b2" />
                  <text x="240" y="85" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">Experience</text>

                  {/* Step 4 (Summit Flag) */}
                  <rect x="290" y="20" width="80" height="100" rx="6" fill="#15803d" />
                  <text x="330" y="75" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">Grow</text>

                  {/* Flagpole on top */}
                  <line x1="330" y1="20" x2="330" y2="0" stroke="#f59e0b" strokeWidth="3" />
                  <polygon points="330,0 360,7 330,15" fill="#f59e0b" />
                </svg>
              </div>

            </div>

          </div>
        </div>

        {/* RIGHT CARD: OUR BRAND VALUES */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-white rounded-3xl border-2 border-emerald-500/30 shadow-xl overflow-hidden flex-1 flex flex-col">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-[#14532d] via-[#15803d] to-[#16a34a] px-6 py-4 text-white text-center shadow-md">
              <h2 className="text-base sm:text-lg font-black tracking-wider uppercase drop-shadow-xs">
                OUR BRAND VALUES
              </h2>
            </div>

            {/* 5 Brand Value Nodes */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-4 bg-gradient-to-b from-white to-emerald-50/30">
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                
                {/* 1. Modern */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-2 hover:bg-emerald-50/80 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-xs">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">Modern</span>
                </div>

                {/* 2. Educational */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-2 hover:bg-sky-50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shadow-xs">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">Educational</span>
                </div>

                {/* 3. Innovative */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-2 hover:bg-yellow-50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-800 flex items-center justify-center shadow-xs">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">Innovative</span>
                </div>

                {/* 4. Professional */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-2 hover:bg-lime-50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-lime-100 text-lime-800 flex items-center justify-center shadow-xs">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">Professional</span>
                </div>

                {/* 5. Student-Friendly */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center space-y-2 hover:bg-teal-50 transition-colors sm:col-span-2">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shadow-xs">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">Student-Friendly</span>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>

      {/* ========================================================
          4. FOOTER BANNER: "READY TO LEVEL UP?"
          ======================================================== */}
      <div className="bg-gradient-to-r from-[#14532d] via-[#15803d] to-[#047857] rounded-3xl p-6 sm:p-10 text-white shadow-2xl border-2 border-emerald-400/40 relative overflow-hidden">
        
        {/* Ambient Ring Accents */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full border-8 border-white/10 pointer-events-none"></div>
        <div className="absolute right-20 -top-10 w-32 h-32 rounded-full border-4 border-white/10 pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          
          {/* Left Title */}
          <div className="lg:col-span-4 space-y-1 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase drop-shadow-md">
              READY TO <br className="hidden sm:inline" />
              <span className="text-[#a3e635]">LEVEL UP?</span>
            </h3>
          </div>

          {/* Middle Body & CTA */}
          <div className="lg:col-span-5 space-y-3 text-center lg:text-left">
            <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
              Join Skillset Go EduTech Internship Program 2026 and take the first step towards your successful career!
            </p>
            <button
              onClick={() => onOpenApply()}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-lime-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>APPLY NOW!</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* Right Brand & Socials */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center space-y-3 border-t lg:border-t-0 lg:border-l border-emerald-400/40 pt-4 lg:pt-0 lg:pl-6">
            <Logo inverted size="sm" showTagline />
            
            {/* Social Channels Icons */}
            <div className="flex items-center gap-2 pt-1">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="mailto:support@skillsetgo.com"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                aria-label="Email Support"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Website Help"
              >
                <Globe className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
