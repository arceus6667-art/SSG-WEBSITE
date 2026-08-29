import React, { useState } from 'react';
import { Menu, X, ChevronDown, LogIn, ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: PageRoute;
  currentSlug?: string;
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenLogin: () => void;
  onOpenApply: (internshipTitle?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenLogin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internshipsDropdown, setInternshipsDropdown] = useState(false);

  const topDomains = [
    { name: 'AI & Machine Learning', slug: 'ai-machine-learning-engineering' },
    { name: 'Data Science & Analytics', slug: 'data-science-analytics' },
    { name: 'Python Development', slug: 'python-development-internship' },
    { name: 'Web Development', slug: 'full-stack-web-development' },
    { name: 'App Development', slug: 'mobile-app-development' },
    { name: 'Cybersecurity', slug: 'cyber-security-internship' },
    { name: 'Cloud & DevOps', slug: 'cloud-computing-devops' },
    { name: 'UI/UX Design', slug: 'ui-ux-design-internship' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="cursor-pointer group flex items-center gap-2"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('home')}
          aria-label="SKILL SET GO EDUTECH Home"
        >
          <Logo size="md" showEdutech={true} with3DEffect={true} />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          <button
            onClick={() => onNavigate('home')}
            className={`transition-colors hover:text-emerald-700 ${
              currentRoute === 'home' ? 'text-emerald-800 font-bold' : 'text-slate-700'
            }`}
          >
            Home
          </button>

          {/* Internships with dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setInternshipsDropdown(true)}
            onMouseLeave={() => setInternshipsDropdown(false)}
          >
            <button
              onClick={() => onNavigate('internships')}
              className={`flex items-center gap-1 transition-colors hover:text-emerald-700 ${
                currentRoute === 'internships' ? 'text-emerald-800 font-bold' : 'text-slate-700'
              }`}
            >
              <span>Internships</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {internshipsDropdown && (
              <div className="absolute top-full left-0 w-64 pt-2 shadow-xl rounded-2xl bg-white border border-slate-100 p-2 z-50 animate-fadeIn">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5">
                  Popular Cohorts
                </div>
                {topDomains.map((dom) => (
                  <button
                    key={dom.slug}
                    onClick={() => {
                      onNavigate('internship-detail', dom.slug);
                      setInternshipsDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl transition-colors"
                  >
                    {dom.name}
                  </button>
                ))}
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={() => {
                      onNavigate('internships');
                      setInternshipsDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 rounded-xl flex items-center justify-between"
                  >
                    <span>View All 10 Domains</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => onNavigate('how-it-works')}
            className={`transition-colors hover:text-emerald-700 ${
              currentRoute === 'how-it-works' ? 'text-emerald-800 font-bold' : 'text-slate-700'
            }`}
          >
            How It Works
          </button>

          <button
            onClick={() => onNavigate('verify')}
            className={`transition-colors hover:text-emerald-700 ${
              currentRoute === 'verify' ? 'text-emerald-800 font-bold' : 'text-slate-700'
            }`}
          >
            Verify Certificate
          </button>

          <button
            onClick={() => onNavigate('about')}
            className={`transition-colors hover:text-emerald-700 ${
              currentRoute === 'about' ? 'text-emerald-800 font-bold' : 'text-slate-700'
            }`}
          >
            About Us
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className={`transition-colors hover:text-emerald-700 ${
              currentRoute === 'contact' ? 'text-emerald-800 font-bold' : 'text-slate-700'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Actions for Desktop / Tablet */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenLogin}
            className="px-5 py-2 rounded-full border border-slate-300 hover:border-slate-400 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-all cursor-pointer min-h-[40px]"
          >
            Login
          </button>
          
          <button
            onClick={() => onNavigate('internships')}
            className="btn-3d-primary px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer min-h-[40px]"
          >
            <span>Explore Internships</span>
          </button>
        </div>

        {/* Mobile Header Actions (Visible on small screens) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => onNavigate('internships')}
            className="px-3 py-1.5 rounded-lg bg-emerald-50 text-[#14472d] border border-emerald-200 text-xs font-bold flex items-center gap-1 active:scale-95 transition-all"
          >
            <span>Explore</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl text-slate-700 hover:bg-emerald-50 transition-colors border border-slate-200 active:scale-95"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-emerald-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-2xl animate-fadeIn max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            {[
              { label: 'Home', route: 'home' as PageRoute },
              { label: 'All Internships', route: 'internships' as PageRoute },
              { label: 'Verify Certificate', route: 'verify' as PageRoute },
              { label: 'How It Works', route: 'how-it-works' as PageRoute },
              { label: 'About Us', route: 'about' as PageRoute },
              { label: 'Contact', route: 'contact' as PageRoute },
            ].map((item) => (
              <button
                key={item.route}
                onClick={() => {
                  onNavigate(item.route);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors text-left ${
                  currentRoute === item.route
                    ? 'bg-emerald-50 text-[#14472d] font-bold border border-emerald-200/80'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {currentRoute === item.route && (
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                )}
              </button>
            ))}

            {/* Popular Domains Quick List for Mobile */}
            <div className="pt-3 mt-1 border-t border-slate-100">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
                Popular Internship Domains
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {topDomains.slice(0, 6).map((dom) => (
                  <button
                    key={dom.slug}
                    onClick={() => {
                      onNavigate('internship-detail', dom.slug);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-2.5 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-800 bg-slate-50 hover:bg-emerald-50 rounded-lg transition-colors truncate"
                  >
                    {dom.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenLogin();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors min-h-[44px]"
              >
                <LogIn className="w-4 h-4 text-emerald-600" />
                Login (Student / Admin)
              </button>
              <button
                onClick={() => {
                  onNavigate('internships');
                  setMobileMenuOpen(false);
                }}
                className="btn-3d-primary w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
              >
                <span>Explore All Internships</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

