import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { updatePageSeo } from '../utils/seo';
import { 
  ShieldCheck, 
  ChevronRight, 
  Search, 
  Printer, 
  Clock, 
  AlertCircle, 
  Lock, 
  Eye, 
  BookOpen, 
  ListFilter, 
  ChevronDown, 
  CheckCircle2, 
  Database, 
  KeyRound, 
  HelpCircle,
  Building2,
  Mail,
  MapPin,
  FileCheck2,
  Server
} from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
}

interface TocItem {
  id: string;
  title: string;
  number: string;
}

const TOC_SECTIONS: TocItem[] = [
  { id: 'introduction', number: '1', title: 'Introduction & Privacy Commitment' },
  { id: 'scope', number: '2', title: 'Scope of this Policy' },
  { id: 'information-we-collect', number: '3', title: 'Information We Collect' },
  { id: 'google-signin', number: '4', title: 'Google Sign-In & Authentication Data' },
  { id: 'payment-information', number: '5', title: 'Payment & Transaction Data' },
  { id: 'technical-data', number: '6', title: 'Technical, Device & Usage Data' },
  { id: 'cookies', number: '7', title: 'Cookies & Local Storage' },
  { id: 'how-we-use-information', number: '8', title: 'How We Use Your Information' },
  { id: 'public-credentials', number: '9', title: 'Public Credential Verification Data' },
  { id: 'public-project-information', number: '10', title: 'Public Project Links & Repositories' },
  { id: 'data-sharing', number: '11', title: 'Data Sharing & No-Sale Principle' },
  { id: 'third-party-providers', number: '12', title: 'Third-Party Service Providers' },
  { id: 'data-security', number: '13', title: 'Data Security & Technical Safeguards' },
  { id: 'data-retention', number: '14', title: 'Data Retention Schedule' },
  { id: 'privacy-requests', number: '15', title: 'Your Privacy Rights & Requests' },
  { id: 'marketing-communications', number: '16', title: 'Communications & Opt-Out' },
  { id: 'minors', number: '17', title: 'Minors & Age Considerations' },
  { id: 'third-party-websites', number: '18', title: 'External Third-Party Websites' },
  { id: 'data-breach-response', number: '19', title: 'Security Incident & Breach Notification' },
  { id: 'changes-to-policy', number: '20', title: 'Changes to this Privacy Policy' },
  { id: 'privacy-contact', number: '21', title: 'Privacy Contact Information' },
];

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState<string>('introduction');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  useEffect(() => {
    updatePageSeo({
      title: 'Privacy Policy | SKILL SET GO Edutech',
      description: 'Official Privacy Policy for SKILL SET GO Edutech. Learn how we handle student data, Google authentication, public credential verification lookups, and strict no-sale protections.',
      ogTitle: 'Privacy Policy | SKILL SET GO Edutech',
      ogDescription: 'Understand our data protection safeguards, public certificate verification policies, and student privacy rights at SKILL SET GO Edutech.',
      canonicalPath: '/privacy'
    });
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = TOC_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TOC_SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(TOC_SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileTocOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const filteredToc = TOC_SECTIONS.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.number.includes(searchQuery)
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 pb-20 selection:bg-emerald-500 selection:text-white">
      
      {/* Top Header / Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6" aria-label="Breadcrumb">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Legal</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-emerald-800 font-bold">Privacy Policy</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Data Privacy &amp; Protection Framework
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                At <strong>SKILL SET GO Edutech</strong>, we respect your privacy and are committed to protecting the personal information you entrust to us when accessing our educational platform, applying for internships, and verifying credentials.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 pt-1">
                <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg text-slate-700 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  Last Updated: 29 August 2026
                </span>
                <span className="text-slate-400">•</span>
                <span>Official Brand: SKILL SET GO Edutech</span>
                <span className="text-slate-400">•</span>
                <span>Tagline: Learn. Build. Prove.</span>
              </div>
            </div>

            {/* Quick Action Buttons & Tab Switcher */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  onClick={() => onNavigate('terms')}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white shadow-xs"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => onNavigate('refund-policy')}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Refund Policy
                </button>
              </div>

              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold rounded-xl shadow-2xs hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                Print / Save Document
              </button>
            </div>
          </div>

          {/* Mandatory Disclaimer Box */}
          <div className="mt-8 p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl flex items-start gap-3 text-xs text-emerald-950 font-medium leading-relaxed">
            <AlertCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p>
              <strong>Important Notice:</strong> This page contains important information about how <strong>SKILL SET GO Edutech</strong> collects, processes, protects, and stores personal data when you use our website, student portal, and credential services.
            </p>
          </div>

        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Mobile Collapsible TOC */}
        <div className="lg:hidden mb-6">
          <button
            type="button"
            onClick={() => setMobileTocOpen(!mobileTocOpen)}
            className="w-full bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between font-bold text-sm text-slate-800"
          >
            <span className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-emerald-700" />
              <span>On this page: <span className="text-emerald-700 font-semibold">{TOC_SECTIONS.find(s => s.id === activeSection)?.title || 'Contents'}</span></span>
            </span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileTocOpen ? 'rotate-180' : ''}`} />
          </button>

          {mobileTocOpen && (
            <div className="mt-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-lg max-h-80 overflow-y-auto space-y-1 animate-fadeIn">
              {TOC_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
                    activeSection === sec.id
                      ? 'bg-emerald-50 text-emerald-800 font-bold border-l-2 border-emerald-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="text-[10px] text-slate-400 w-5 font-mono">{sec.number}.</span>
                  <span className="truncate">{sec.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Desktop Sticky Table of Contents (Span 4) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  <span>On This Page ({TOC_SECTIONS.length})</span>
                </div>
              </div>

              {/* Quick Filter */}
              <div className="relative mb-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter sections..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-800 placeholder-slate-400"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>

              {/* Navigation List */}
              <div className="max-h-[calc(100vh-280px)] overflow-y-auto pr-1 space-y-1 scrollbar-thin">
                {filteredToc.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-900 font-bold border-l-3 border-emerald-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`text-[11px] font-mono shrink-0 ${isActive ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
                        {sec.number.padStart(2, '0')}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Privacy Help Box */}
              <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-2xl text-[11px] text-slate-600 space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  Privacy Questions?
                </div>
                <p>Contact our privacy coordinator for data inquiries or deletion requests.</p>
                <button
                  onClick={() => scrollToSection('privacy-contact')}
                  className="text-emerald-700 font-bold hover:underline inline-block pt-1 cursor-pointer"
                >
                  View Privacy Contact →
                </button>
              </div>

            </div>
          </div>

          {/* Main Legal Content (Span 8) */}
          <div className="lg:col-span-8 space-y-8">

            {/* SECTION 1: Introduction */}
            <section id="introduction" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Introduction &amp; Privacy Commitment
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>SKILL SET GO Edutech</strong> (&ldquo;<strong>SKILL SET GO</strong>&rdquo;, &ldquo;<strong>we</strong>&rdquo;, &ldquo;<strong>us</strong>&rdquo;, or &ldquo;<strong>our</strong>&rdquo;) is committed to protecting your personal privacy. We understand that your academic journey and professional credentials require transparent, responsible, and secure data handling.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                This Privacy Policy explains how we collect, use, process, disclose, and safeguard personal information obtained when you browse our website, create a student profile, apply for internship programs, submit task deliverables, or verify credentials.
              </p>
            </section>

            {/* SECTION 2: Scope */}
            <section id="scope" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Scope of this Policy
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                This Privacy Policy applies to all personal information collected across:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ The official SKILL SET GO Edutech public website</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ Student account registration and authentication flows</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ Online internship application &amp; enrollment processes</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ Student Dashboard, task submission, and project tracking</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ Public digital credential verification portal (<code>/verify</code>)</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">✓ Direct communications, support desks, and feedback forms</div>
              </div>
            </section>

            {/* SECTION 3: Information We Collect */}
            <section id="information-we-collect" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Categories of Information We Collect
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We collect personal data directly from you when you provide it to us, as well as automatically during your platform navigation:
              </p>

              <div className="space-y-3 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1 text-sm">1. Identity &amp; Contact Details:</strong>
                  <p className="text-slate-600 leading-relaxed">Full legal name, primary email address, phone/WhatsApp contact number, and account passwords (stored using cryptographic one-way hashing).</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1 text-sm">2. Academic &amp; Institutional Profile:</strong>
                  <p className="text-slate-600 leading-relaxed">College or University name, degree enrolled (e.g., B.Tech, BCA, B.Sc), branch/specialization (e.g., Computer Science, IT, Data Science), and current academic year.</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1 text-sm">3. Professional &amp; Portfolio Links:</strong>
                  <p className="text-slate-600 leading-relaxed">LinkedIn profile URL, GitHub/GitLab profile URL, personal portfolio website link, technical skills inventory, and uploaded resume/CV (if submitted during application).</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1 text-sm">4. Internship Submissions &amp; Academic Records:</strong>
                  <p className="text-slate-600 leading-relaxed">Program enrollment history, task completion submissions, GitHub repository URLs, live deployment links, technical milestone reports, evaluator notes, rubric scores, and issued credential records.</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1 text-sm">5. Technical &amp; Device Information:</strong>
                  <p className="text-slate-600 leading-relaxed">IP address, browser type and version, operating system, device identifiers, session timestamps, and platform error diagnostic logs.</p>
                </div>
              </div>
            </section>

            {/* SECTION 4: Google Sign-In */}
            <section id="google-signin" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Google Sign-In &amp; Authentication Scope
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech offers seamless single-sign-on authentication through <strong>Google Identity Services (GSI)</strong>.
              </p>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2 leading-relaxed">
                <strong className="text-slate-900 font-bold block">Authorized Google Profile Data:</strong>
                <p>
                  When you sign in using Google, we only request standard OAuth 2.0 authentication scopes (<code>openid</code>, <code>email</code>, and <code>profile</code>). Google provides us with:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Your verified Google email address</li>
                  <li>Your public name as registered on Google</li>
                  <li>Your Google account unique subject identifier (sub)</li>
                  <li>Profile avatar picture (if available)</li>
                </ul>
                <p className="text-[11px] text-slate-500 pt-1">
                  We use this data solely to authenticate your session and create or link your SKILL SET GO student profile. <strong>We do NOT request or access your Google Drive, Gmail messages, Contacts, Calendar, or private Google files.</strong>
                </p>
              </div>
            </section>

            {/* SECTION 5: Payment Information */}
            <section id="payment-information" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  05
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Payment &amp; Transaction Information
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                For students enrolling in a Verified Track or requesting premium evaluations, payments are handled through authorized third-party payment gateways.
              </p>
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs text-emerald-950 font-medium space-y-1.5">
                <strong className="block text-emerald-900 font-bold">No Storage of Card Credentials:</strong>
                <p>
                  SKILL SET GO Edutech does <strong>not</strong> collect, process, or store credit card numbers, debit card numbers, CVVs, or online banking passwords on its servers. All payment processing occurs on encrypted PCI-DSS compliant third-party infrastructure.
                </p>
                <p className="pt-1">
                  We only retain non-sensitive transaction metadata such as: Transaction Reference ID, Paid Amount, Payment Status (e.g. verified), Timestamp, and uploaded payment verification receipts.
                </p>
              </div>
            </section>

            {/* SECTION 6: Technical Data */}
            <section id="technical-data" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  06
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Technical Data &amp; Diagnostic Logs
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                When you access the Platform, our cloud hosting servers automatically log standard network telemetry, including your IP address, browser type, device operating system, referring URL, and page request timestamps. This data is utilized solely for system security audits, detecting malicious bot activities, and troubleshooting technical errors.
              </p>
            </section>

            {/* SECTION 7: Cookies */}
            <section id="cookies" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  07
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Cookies &amp; Local Storage Usage
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We use cookies and browser local storage technologies for strictly functional and performance purposes:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Authentication &amp; Sessions:</strong>
                  <span className="text-slate-600 leading-relaxed">Maintaining your secure logged-in state across page views and dashboard tabs.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">User Preferences:</strong>
                  <span className="text-slate-600 leading-relaxed">Remembering UI settings, active filters, and submission drafts.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Security Tokens:</strong>
                  <span className="text-slate-600 leading-relaxed">Preventing cross-site request forgery (CSRF) and validating session authenticity.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Platform Analytics:</strong>
                  <span className="text-slate-600 leading-relaxed">Aggregated insights into page performance and student navigation bottlenecks.</span>
                </div>
              </div>
            </section>

            {/* SECTION 8: How We Use Information */}
            <section id="how-we-use-information" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  08
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  How We Use Your Personal Information
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We process your personal information strictly for legitimate educational, operational, and contractual purposes, including:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li>Reviewing and processing your internship applications and cohort enrollment.</li>
                <li>Providing you with your personalized student dashboard, task tracking, and milestone guides.</li>
                <li>Conducting code audits, project evaluations, mentor feedback reviews, and grade assessments.</li>
                <li>Generating, issuing, and maintaining immutable digital credentials upon program completion.</li>
                <li>Operating the public credential verification search engine (<code>/verify</code>).</li>
                <li>Delivering essential administrative notifications, submission status alerts, and feedback summaries.</li>
                <li>Detecting and mitigating academic dishonesty, duplicate applications, fraud, or cybersecurity threats.</li>
                <li>Complying with applicable legal, accounting, and regulatory obligations.</li>
              </ul>
            </section>

            {/* SECTION 9: Public Credentials */}
            <section id="public-credentials" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  09
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Public Credential Verification Data
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                When an employer, university, or recruiter validates a student certificate on our public verification portal, the system displays limited verification data.
              </p>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                <strong className="text-slate-900 font-bold block">Publicly Visible Verification Attributes:</strong>
                <p>Student Name, Program Domain, Internship Title, Credential Unique ID, Issue Date, Grade / Final Score, Verified Skills, and Verification Status.</p>
                <p className="text-[11px] text-slate-500 pt-1">
                  Private student information such as personal phone numbers, physical residential addresses, payment records, and account passwords are never displayed on public verification lookups.
                </p>
              </div>
            </section>

            {/* SECTION 10: Public Project Information */}
            <section id="public-project-information" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Public Project Links &amp; Source Code Repositories
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                As part of program deliverables, students submit links to third-party repositories (GitHub/GitLab) and live deployment URLs.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Please be aware that repositories marked &ldquo;Public&rdquo; on third-party services can be viewed by anyone on the internet. Students are solely responsible for ensuring they do not commit private secrets, confidential credentials, or proprietary employer information in their public code repositories.
              </p>
            </section>

            {/* SECTION 11: Data Sharing */}
            <section id="data-sharing" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  11
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Data Sharing &amp; No-Sale Principle
                </h2>
              </div>
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs text-emerald-950 font-medium space-y-1.5">
                <strong className="block text-emerald-900 font-bold text-sm">We Do NOT Sell Student Data:</strong>
                <p>
                  <strong>SKILL SET GO Edutech does NOT sell, rent, or trade your personal information or student profiles to third-party advertisers or data brokers as a commercial business model.</strong>
                </p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                We only share personal data with trusted third-party service providers bound by strict confidentiality and data protection obligations to perform core infrastructure tasks (e.g., cloud hosting, database management, transactional email delivery, payment processing, security audits), or when compelled by lawful legal processes.
              </p>
            </section>

            {/* SECTION 12: Third-Party Service Providers */}
            <section id="third-party-providers" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  12
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Third-Party Service Providers
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To deliver a modern and reliable learning platform, we utilize specialized cloud infrastructure providers:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-0.5">Google Cloud / Identity:</strong>
                  <span className="text-slate-600">OAuth single sign-on authentication and cloud infrastructure.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-0.5">Supabase / PostgreSQL:</strong>
                  <span className="text-slate-600">Secure relational database storage with Row Level Security (RLS).</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-0.5">Vercel / Cloud Run:</strong>
                  <span className="text-slate-600">High-performance frontend hosting, CDN caching, and edge routing.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-0.5">Payment Processors:</strong>
                  <span className="text-slate-600">PCI-compliant transactional payment processing for verified tracks.</span>
                </div>
              </div>
            </section>

            {/* SECTION 13: Data Security */}
            <section id="data-security" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  13
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Data Security &amp; Technical Safeguards
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We implement industry-standard administrative, physical, and technical safeguards to protect your personal data, including:
              </p>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">• <strong>Encryption in Transit:</strong> All web traffic is encrypted using modern TLS/HTTPS cryptographic protocols.</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">• <strong>Row Level Security (RLS):</strong> Database architecture enforces strict isolation so students only access their own submissions.</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">• <strong>Restricted Role Access:</strong> Administrative permissions are strictly partitioned using role-based access control (RBAC).</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">• <strong>Cryptographic Verification Hashes:</strong> Digital credential integrity is secured using algorithmic verification signatures.</div>
              </div>
              <p className="text-xs text-slate-500 italic">
                *While we employ robust safeguards, please note that no electronic transmission or cloud storage system can be guaranteed to be 100% impenetrable. We encourage students to use strong unique passwords and maintain vigilance over their account credentials.
              </p>
            </section>

            {/* SECTION 14: Data Retention */}
            <section id="data-retention" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  14
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Data Retention Schedule
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We retain personal information for as long as necessary to fulfill the educational purposes for which it was collected, maintain your student account, enable long-term certificate verification for employers, and satisfy statutory recordkeeping requirements.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Issued credential verification records are retained indefinitely to ensure that your certificates remain verifiable by third parties in the future, unless you explicitly request credential revocation.
              </p>
            </section>

            {/* SECTION 15: Privacy Requests */}
            <section id="privacy-requests" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  15
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Your Privacy Rights &amp; Requests
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Depending on your location and applicable privacy laws, you may exercise specific rights regarding your personal data:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Right to Access:</strong>
                  <span className="text-slate-600">Request a copy of the personal information we hold concerning you.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Right to Rectification:</strong>
                  <span className="text-slate-600">Update inaccurate or incomplete academic or profile details in your account.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Right to Erasure:</strong>
                  <span className="text-slate-600">Request deletion of your student account where retention is not legally mandated.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Right to Withdraw Consent:</strong>
                  <span className="text-slate-600">Withdraw consent for non-essential communications at any time.</span>
                </div>
              </div>
            </section>

            {/* SECTION 16: Marketing Communications */}
            <section id="marketing-communications" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  16
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Communications &amp; Opt-Out Preferences
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may periodically send you announcements regarding new internship programs, technical workshops, learning tracks, and platform enhancements.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                You can opt out of promotional newsletters at any time by clicking the &ldquo;Unsubscribe&rdquo; link in emails. Please note that you will continue to receive transactional service emails (e.g. account verification, password resets, assignment feedback, and certificate issuance notices).
              </p>
            </section>

            {/* SECTION 17: Minors */}
            <section id="minors" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  17
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Minors &amp; Student Age Considerations
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech primarily serves higher education college students, adult learners, and trainees. If a learner is under the legal age of majority in their jurisdiction, participation is subject to parental or legal guardian consent where required by applicable laws. We do not knowingly collect personal data from children under 13 years of age.
              </p>
            </section>

            {/* SECTION 18: Third-Party Websites */}
            <section id="third-party-websites" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  18
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  External Third-Party Websites &amp; Links
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our platform contains external links to third-party tools, documentation libraries, GitHub, LinkedIn, and cloud hosting providers. We do not control and are not responsible for the content, privacy policies, or practices of external websites. We encourage you to review the privacy notices of every external site you visit.
              </p>
            </section>

            {/* SECTION 19: Data Breach Response */}
            <section id="data-breach-response" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  19
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Security Incident &amp; Breach Notification
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                In the event of a verified security incident or data breach affecting personal information, SKILL SET GO Edutech will take prompt steps to investigate, contain, and remediate the vulnerability, and notify affected users and regulatory authorities in accordance with applicable legal requirements.
              </p>
            </section>

            {/* SECTION 20: Changes to Policy */}
            <section id="changes-to-policy" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  20
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Updates to this Privacy Policy
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may revise this Privacy Policy periodically to reflect enhancements to our platform features, evolving data practices, or changes in legal regulations. When updates occur, the revised document will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
              </p>
            </section>

            {/* SECTION 21: Privacy Contact */}
            <section id="privacy-contact" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  21
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Privacy Contact &amp; Data Protection Inquiries
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you have questions, privacy requests, or wish to exercise your rights under this Privacy Policy, please contact our designated privacy coordinator:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    Privacy Inquiries Email
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    privacy@skillsetgo.com
                  </div>
                  <div className="text-slate-500 text-[11px]">Attention: Data Protection / Grievance Officer</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    Legal Entity
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    SKILL SET GO Edutech Private Limited
                  </div>
                  <div className="text-slate-500 text-[11px]">SKILL SET GO Edutech</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 sm:col-span-2">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    Official Registered Address
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    Tech Hub, Outer Ring Road, Bengaluru, Karnataka 560103, India
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>

      </div>

    </div>
  );
};
