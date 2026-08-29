import React, { useState } from 'react';
import { Send, Linkedin, Instagram, Youtube, Github, Check } from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-white text-slate-700 pt-16 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
          
          {/* Brand Info (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={() => onNavigate('home')} 
              className="cursor-pointer inline-block"
            >
              <Logo size="md" showEdutech={true} with3DEffect={false} />
            </div>
            
            <div className="text-xs font-bold text-[#14472d] tracking-wider uppercase">
              Learn. Build. Prove.
            </div>

            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Empowering students with practical skills, real-world experience and verified credentials for a successful future.
            </p>
          </div>

          {/* Quick Links (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button onClick={() => onNavigate('internships')} className="hover:text-emerald-700 transition-colors">
                  Internships
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-emerald-700 transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-emerald-700 transition-colors">
                  Verify Certificate
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-emerald-700 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-700 transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Domains (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              Domains
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button onClick={() => onNavigate('internship-detail', 'ai-machine-learning-engineering')} className="hover:text-emerald-700 transition-colors">
                  AI & ML
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('internship-detail', 'data-science-analytics')} className="hover:text-emerald-700 transition-colors">
                  Data Science
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('internship-detail', 'full-stack-web-development')} className="hover:text-emerald-700 transition-colors">
                  Web Development
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('internship-detail', 'mobile-app-development')} className="hover:text-emerald-700 transition-colors">
                  App Development
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('internship-detail', 'cyber-security-internship')} className="hover:text-emerald-700 transition-colors">
                  Cybersecurity
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('internships')} className="text-emerald-700 font-semibold hover:underline">
                  View All
                </button>
              </li>
            </ul>
          </div>

          {/* Support (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-700 transition-colors">
                  Help Center
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-emerald-700 transition-colors text-left">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-emerald-700 transition-colors text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('refund-policy')} className="hover:text-emerald-700 transition-colors text-left">
                  Refund Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-700 transition-colors">
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Stay Connected (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              Stay Connected
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Get updates on new internships and learning opportunities.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-3 pr-10 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-800 placeholder-slate-400"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#14472d] hover:bg-[#0f3a24] text-white rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3 h-3" />}
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2 text-slate-600">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright and Legal Quick Links */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 SKILL SET GO Edutech. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('terms')} className="hover:text-emerald-800 transition-colors cursor-pointer">
              Terms &amp; Conditions
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('privacy')} className="hover:text-emerald-800 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('refund-policy')} className="hover:text-emerald-800 transition-colors cursor-pointer">
              Refund Policy
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

