import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { updatePageSeo } from '../utils/seo';
import { 
  FileText, 
  ShieldCheck, 
  ChevronRight, 
  Search, 
  Printer, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  BookOpen, 
  ListFilter, 
  ChevronDown, 
  Scale, 
  CheckCircle2, 
  HelpCircle,
  Building2,
  Mail,
  MapPin,
  LifeBuoy
} from 'lucide-react';

interface TermsPageProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
}

interface TocItem {
  id: string;
  title: string;
  number: string;
}

const TOC_SECTIONS: TocItem[] = [
  { id: 'introduction', number: '1', title: 'Introduction' },
  { id: 'definitions', number: '2', title: 'Definitions' },
  { id: 'eligibility', number: '3', title: 'Eligibility' },
  { id: 'account-registration', number: '4', title: 'Account Registration' },
  { id: 'services', number: '5', title: 'Services' },
  { id: 'internship-nature', number: '6', title: 'Internship Nature & Educational Scope' },
  { id: 'free-and-paid-programs', number: '7', title: 'Free and Paid Experience Tracks' },
  { id: 'payments', number: '8', title: 'Payments & Financial Transactions' },
  { id: 'refunds-and-cancellation', number: '9', title: 'Refunds and Cancellation' },
  { id: 'tasks-and-deadlines', number: '10', title: 'Internship Tasks and Deadlines' },
  { id: 'major-projects', number: '11', title: 'Major Projects & Deliverables' },
  { id: 'integrity', number: '12', title: 'Academic and Professional Integrity' },
  { id: 'mentorship-and-evaluation', number: '13', title: 'Mentorship and Evaluation' },
  { id: 'completion-requirements', number: '14', title: 'Completion Requirements' },
  { id: 'certificates-and-credentials', number: '15', title: 'Certificates and Digital Credentials' },
  { id: 'credential-verification', number: '16', title: 'Public Credential Verification' },
  { id: 'student-generated-content', number: '17', title: 'Student-Generated Content' },
  { id: 'intellectual-property', number: '18', title: 'Intellectual Property Rights' },
  { id: 'public-project-links', number: '19', title: 'Public Project Links & Portfolios' },
  { id: 'third-party-services', number: '20', title: 'Third-Party Services' },
  { id: 'prohibited-use', number: '21', title: 'Prohibited Use & Code of Conduct' },
  { id: 'account-suspension', number: '22', title: 'Account Suspension & Termination' },
  { id: 'platform-availability', number: '23', title: 'Platform Availability & Uptime' },
  { id: 'disclaimer', number: '24', title: 'No Employment or Outcome Disclaimer' },
  { id: 'limitation-of-liability', number: '25', title: 'Limitation of Liability' },
  { id: 'indemnification', number: '26', title: 'Indemnification' },
  { id: 'changes-to-services', number: '27', title: 'Modifications to Services' },
  { id: 'changes-to-terms', number: '28', title: 'Updates to Terms' },
  { id: 'governing-law', number: '29', title: 'Governing Law and Jurisdiction' },
  { id: 'contact', number: '30', title: 'Legal & Organizational Contact' },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState<string>('introduction');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  useEffect(() => {
    updatePageSeo({
      title: 'Terms & Conditions | SKILL SET GO Edutech',
      description: 'Official Terms & Conditions governing virtual internships, evaluation services, student code of conduct, and digital credential verification at SKILL SET GO Edutech.',
      ogTitle: 'Terms & Conditions | SKILL SET GO Edutech',
      ogDescription: 'Read the official student agreement, academic integrity principles, and terms of service for SKILL SET GO Edutech.',
      canonicalPath: '/terms'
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
            <span className="text-emerald-800 font-bold">Terms & Conditions</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-full">
                <Scale className="w-3.5 h-3.5 text-emerald-600" />
                SKILL SET GO Edutech Legal Governance
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                Terms &amp; Conditions
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Welcome to <strong>SKILL SET GO Edutech</strong>. These Terms govern your access to and use of our technology platform, experiential-learning internships, practical tasks, projects, evaluation systems, and digital credential verification services.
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
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white shadow-xs"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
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
              <strong>Important Notice:</strong> This page contains important legal information regarding your rights, obligations, and the rules governing your use of <strong>SKILL SET GO Edutech</strong>. Please read these Terms thoroughly before registering, submitting applications, or enrolling in any program.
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

              {/* Help Box */}
              <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-2xl text-[11px] text-slate-600 space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                  Have legal questions?
                </div>
                <p>Contact our support team for clarifications regarding student guidelines.</p>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-emerald-700 font-bold hover:underline inline-block pt-1 cursor-pointer"
                >
                  Contact Support →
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
                  Introduction &amp; Agreement to Terms
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                These Terms and Conditions (&ldquo;<strong>Terms</strong>&rdquo;) constitute a legally binding agreement between you (&ldquo;<strong>User</strong>&rdquo;, &ldquo;<strong>Student</strong>&rdquo;, or &ldquo;<strong>You</strong>&rdquo;) and <strong>SKILL SET GO Edutech</strong> (&ldquo;<strong>SKILL SET GO</strong>&rdquo;, &ldquo;<strong>we</strong>&rdquo;, &ldquo;<strong>us</strong>&rdquo;, or &ldquo;<strong>our</strong>&rdquo;).
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                These Terms govern your access to and use of the <strong>SKILL SET GO Edutech</strong> website, web portal, experiential-learning internship programs, practical assignments, project evaluation mechanisms, digital credential issuance, and related educational services (collectively, the &ldquo;<strong>Platform</strong>&rdquo; or &ldquo;<strong>Services</strong>&rdquo;).
              </p>
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 text-xs text-emerald-950 font-medium space-y-2">
                <p className="font-bold">Affirmative Acceptance:</p>
                <p>
                  By creating an account, browsing the website, submitting an internship application, enrolling in any experience track, submitting tasks or projects, or otherwise using any part of the Platform, you acknowledge that you have read, understood, and agreed to be bound by these Terms and our Privacy Policy. If you do not agree with any provision of these Terms, you must not access or use our Services.
                </p>
              </div>
            </section>

            {/* SECTION 2: Definitions */}
            <section id="definitions" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Definitions
                </h2>
              </div>
              <p className="text-sm text-slate-600">
                For the purpose of these Terms, the following capitalized terms have the meanings set forth below:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">SKILL SET GO Edutech:</strong>
                  <span className="text-slate-600 leading-relaxed">The technology and experiential-learning organization operating the platform and experiential internship programs.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">User:</strong>
                  <span className="text-slate-600 leading-relaxed">Any person or entity who browses, accesses, applies to, or interacts with the platform.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Student / Learner:</strong>
                  <span className="text-slate-600 leading-relaxed">A registered individual actively participating or enrolled in one or more SKILL SET GO internship programs.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Platform:</strong>
                  <span className="text-slate-600 leading-relaxed">The software application, student dashboard, credential verification portal, and servers managed by SKILL SET GO Edutech.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Internship / Program:</strong>
                  <span className="text-slate-600 leading-relaxed">A structured, project-driven experiential-learning track designed to help learners build practical industry-relevant skills.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Submission:</strong>
                  <span className="text-slate-600 leading-relaxed">Any work, source code repository, deployment link, LinkedIn post, report, or documentation uploaded by a student for review.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Digital Credential:</strong>
                  <span className="text-slate-600 leading-relaxed">A digital certificate and verification record issued upon verified completion of program requirements.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <strong className="text-slate-900 block font-bold mb-1">Mentor / Evaluator:</strong>
                  <span className="text-slate-600 leading-relaxed">Industry professional or technical evaluator responsible for reviewing submissions and providing structured feedback.</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 sm:col-span-2">
                  <strong className="text-slate-900 block font-bold mb-1">Administrator:</strong>
                  <span className="text-slate-600 leading-relaxed">Designated personnel responsible for student cohort oversight, program management, and platform governance.</span>
                </div>
              </div>
            </section>

            {/* SECTION 3: Eligibility */}
            <section id="eligibility" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Eligibility &amp; Target Learners
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech programs primarily target college undergraduate and postgraduate students, recent graduates, technical trainees, and career-transitioning learners looking to acquire hands-on project experience.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5">
                <li>You must be at least the age of legal majority in your jurisdiction, or possess valid parental or legal guardian consent if a minor under applicable law.</li>
                <li>You agree to provide true, accurate, current, and complete information regarding your identity, academic institution, degree, and contact credentials.</li>
                <li>SKILL SET GO Edutech reserves the right to request reasonable verification documents (such as college ID or proof of enrollment) where necessary to validate student status.</li>
                <li>Any registration or application found to be based on false, impersonated, or deceptive information may be canceled immediately without recourse.</li>
              </ul>
            </section>

            {/* SECTION 4: Account Registration */}
            <section id="account-registration" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Account Registration &amp; Security
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To access the student portal, track progress, and submit assignments, you are required to register an account either via direct email credentials or integrated Google Sign-In.
              </p>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Account Confidentiality:</strong>
                  You are solely responsible for maintaining the confidentiality of your login credentials, password, and access tokens.
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">No Account Sharing:</strong>
                  Accounts are strictly individual and non-transferable. You must not permit any third party to access your account or complete assignments on your behalf.
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 font-bold block mb-1">Notification of Breach:</strong>
                  You agree to notify SKILL SET GO Edutech immediately upon discovering any unauthorized use or suspected security compromise of your student account.
                </div>
              </div>
            </section>

            {/* SECTION 5: Services */}
            <section id="services" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  05
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Platform Services &amp; Domain Offerings
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech offers structured experiential-learning internship programs across modern technological and digital domains, including but not limited to:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold text-slate-700">
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Artificial Intelligence &amp; ML</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Data Science &amp; Analytics</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Python Development</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Full Stack Web Development</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Mobile App Development</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Cybersecurity Engineering</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Cloud &amp; DevOps</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> UI/UX Design &amp; Product</span>
                <span className="p-2 bg-slate-100 rounded-lg flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Digital Marketing &amp; SEO</span>
              </div>
              <p className="text-xs text-slate-500 italic pt-1">
                <strong>Clarity on Affiliation:</strong> SKILL SET GO Edutech is an independent private educational and technology organization. Nothing on this website implies or constitutes an official government, UGC, AICTE, or statutory university affiliation unless explicitly documented and authorized.
              </p>
            </section>

            {/* SECTION 6: Internship Nature */}
            <section id="internship-nature" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  06
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Internship Nature &amp; Educational Scope
                </h2>
              </div>
              <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-2xl text-xs text-amber-950 leading-relaxed font-medium">
                <strong className="text-amber-900 font-bold block mb-1">Non-Employment Educational Scope:</strong>
                SKILL SET GO internships are structured, project-oriented experiential-learning programs designed exclusively for skill development, practical portfolio building, and technical evaluation. Participation in any internship program does <strong>NOT</strong> constitute an employer-employee relationship, apprenticeship, or staff contract with SKILL SET GO Edutech.
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Students must not represent themselves as employees, permanent agents, or commercial staff of SKILL SET GO Edutech on social platforms (e.g., LinkedIn) or resumes; they should accurately describe their role as &ldquo;Intern / Student Trainee at SKILL SET GO Edutech&rdquo;.
              </p>
            </section>

            {/* SECTION 7: Free and Paid Programs */}
            <section id="free-and-paid-programs" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  07
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Free Experience Track vs. Verified Track
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech offers different participation tiers across its catalog:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="font-bold text-slate-900 text-sm mb-1">Free Experience Track</div>
                  <p className="text-slate-600 leading-relaxed">
                    Provides access to curriculum modules, project task descriptions, documentation guidelines, and peer learning frameworks without assessment fee requirements.
                  </p>
                </div>
                <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                  <div className="font-bold text-emerald-950 text-sm mb-1">Verified Track</div>
                  <p className="text-emerald-900 leading-relaxed">
                    Includes structured mentor evaluations, project code review, comprehensive feedback, digitally signed certificate, and public online credential verification URL.
                  </p>
                </div>
              </div>
              <div className="p-3 bg-red-50/60 rounded-xl border border-red-200 text-xs text-red-950 font-medium">
                <strong>Important Principle:</strong> Payment of any administrative or verification fee for a Verified Track does <strong>NOT</strong> automatically guarantee program completion, certificate issuance, passing grades, recommendations, or job placement. Credentials are awarded solely upon authentic completion and evaluation approval.
              </div>
            </section>

            {/* SECTION 8: Payments */}
            <section id="payments" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  08
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Payments &amp; Financial Transactions
                </h2>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li>All applicable fees for Verified Tracks or premium evaluations are clearly displayed in the application or enrollment checkout flow prior to payment.</li>
                <li>Payments are processed securely via third-party payment gateways and verified payment mechanisms.</li>
                <li>SKILL SET GO Edutech does <strong>not</strong> collect or store full credit card numbers, CVVs, or cardholder banking passwords on its servers.</li>
                <li>Users may be required to furnish payment transaction IDs or transaction receipts to confirm enrollment in verified tracks.</li>
              </ul>
            </section>

            {/* SECTION 9: Refunds and Cancellation */}
            <section id="refunds-and-cancellation" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  09
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Refunds &amp; Cancellation Policy
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enrollment cancellations and refund eligibilities are governed strictly by the published <strong>Refund &amp; Cancellation Policy</strong> of SKILL SET GO Edutech.
              </p>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-xs text-slate-900">Official Refund &amp; Cancellation Policy</div>
                  <div className="text-xs text-slate-500">Read detailed guidelines regarding refund processing windows and track switches.</div>
                </div>
                <button
                  onClick={() => onNavigate('refund-policy')}
                  className="px-4 py-2 bg-[#14472d] hover:bg-[#0f3a24] text-white rounded-xl text-xs font-bold shrink-0 transition-colors cursor-pointer"
                >
                  View Refund Policy →
                </button>
              </div>
            </section>

            {/* SECTION 10: Tasks and Deadlines */}
            <section id="tasks-and-deadlines" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Internship Tasks, Submissions &amp; Deadlines
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To simulate authentic engineering workflow, each internship program is broken down into structured milestone tasks and project deliverables.
              </p>
              <div className="text-xs text-slate-600 space-y-2">
                <p>Depending on the program track, students must submit deliverables that may include:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-medium">
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">• GitHub / GitLab Repository URLs with commit history</div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">• Live Public Deployment URLs (Vercel, Netlify, Render, Cloud)</div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">• Professional LinkedIn Learning Milestone Posts</div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">• Technical Documentation &amp; Architecture Reports</div>
                </div>
                <p className="pt-2 text-slate-500">
                  Late submissions or unaddressed revision requests may impact evaluation timelines, scoring, or cohort completion dates.
                </p>
              </div>
            </section>

            {/* SECTION 11: Major Projects */}
            <section id="major-projects" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  11
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Major Projects &amp; Custom Project Approvals
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Comprehensive internship completion requires delivering specified major projects that demonstrate holistic technical mastery.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5">
                <li>Students may select projects from the pre-approved project library defined for each domain track.</li>
                <li>Students proposing custom self-designed projects must submit a formal problem statement, tech stack summary, and deliverables proposal for mentor/administrator approval prior to development.</li>
                <li>All major project submissions must include functioning code, clear setup instructions (README), and architectural writeups.</li>
              </ul>
            </section>

            {/* SECTION 12: Academic Integrity */}
            <section id="integrity" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  12
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Academic &amp; Professional Integrity Policy
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech maintains a strict zero-tolerance policy against academic dishonesty, fraudulent submissions, and misrepresentation.
              </p>
              <div className="p-4 bg-red-50/70 border border-red-200 rounded-2xl space-y-2 text-xs text-red-950">
                <strong className="font-bold block text-red-900">Strictly Prohibited Practices:</strong>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Direct plagiarism or wholesale copying of uncredited third-party source code.</li>
                  <li>Purchasing academic projects, hiring proxy developers, or submitting work produced by others.</li>
                  <li>Submitting false, dead, or inaccessible repository and deployment links to artificially claim task completion.</li>
                  <li>Falsifying LinkedIn URLs, project screenshots, or evaluation records.</li>
                  <li>Manipulating or attempting to tamper with digital credential verification hashes.</li>
                </ul>
              </div>
              <p className="text-xs text-slate-500">
                SKILL SET GO Edutech reserves the affirmative right to investigate, reject, or request live code walkthroughs for suspicious submissions, and revoke enrollments or credentials in cases of validated dishonesty.
              </p>
            </section>

            {/* SECTION 13: Mentorship and Evaluation */}
            <section id="mentorship-and-evaluation" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  13
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Mentorship &amp; Evaluation Feedback
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                In eligible verified tracks, technical evaluators and mentors provide constructive feedback, quality audits, and rubric-based scores.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluator feedback represents professional educational assessment. Mentors are not personal tutors and provide guidance within the scope of the program syllabus. Evaluator scores do not guarantee any specific external employment assessment outcome.
              </p>
            </section>

            {/* SECTION 14: Completion Requirements */}
            <section id="completion-requirements" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  14
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Program Completion Criteria
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To receive a formal verified completion record from SKILL SET GO Edutech, students must fulfill all stated program milestones, including:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-medium">✓ Completion of all mandatory weekly milestone tasks</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-medium">✓ Delivery of minimum required approved Major Projects</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-medium">✓ Submission of verified GitHub repos and live demo URLs</div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-medium">✓ Submission of the final Comprehensive Internship Report</div>
              </div>
            </section>

            {/* SECTION 15: Certificates and Credentials */}
            <section id="certificates-and-credentials" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  15
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Certificates &amp; Digital Credentials
                </h2>
              </div>
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2 text-xs text-emerald-950 font-medium">
                <strong className="block text-emerald-900 font-bold">Nature of Issued Credentials:</strong>
                <p>
                  Certificates and credentials issued by <strong>SKILL SET GO Edutech</strong> represent successful participation and demonstrated completion of our private experiential-learning programs.
                </p>
                <p>
                  <strong>No Government or University Equivalence:</strong> SKILL SET GO Edutech credentials are not university degrees, formal academic diplomas, statutory qualifications, government civil service credentials, or UGC/AICTE-accredited higher education certifications.
                </p>
              </div>
            </section>

            {/* SECTION 16: Credential Verification */}
            <section id="credential-verification" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  16
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Public Credential Verification System
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To protect student achievements against fraudulent tampering, SKILL SET GO Edutech provides a publicly accessible online verification system at <code>/verify</code>.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Public verification lookups display solely verified completion data, including: Student Name (partially masked for privacy where requested), Program Domain, Credential ID, Issue Date, and Verification Status. Private personal identifiers, financial data, and residential addresses are never exposed via the public verification portal.
              </p>
            </section>

            {/* SECTION 17: Student-Generated Content */}
            <section id="student-generated-content" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  17
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Student-Generated Content &amp; Submissions
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students retain ownership of their original project code and documentation. By submitting content through the platform, you represent and warrant that you hold all necessary rights, licenses, and permissions to submit such material.
              </p>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <strong className="font-bold block text-slate-900">Confidentiality Obligation:</strong>
                Students must NEVER upload company trade secrets, internal employer source code, proprietary API keys, passwords, database passwords, or unredacted personally identifiable data of third parties.
              </div>
            </section>

            {/* SECTION 18: Intellectual Property */}
            <section id="intellectual-property" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  18
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Intellectual Property of SKILL SET GO
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                All platform software, website layouts, curriculum documents, graphics, logos, trademarks, interactive assessments, task descriptions, and branding are the exclusive intellectual property of <strong>SKILL SET GO Edutech</strong> or its licensors.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                You are granted a limited, non-exclusive, non-transferable, revocable license to access course materials solely for personal educational study. You must not resell, mass redistribute, scrape, or commercially exploit platform curriculum without written authorization.
              </p>
            </section>

            {/* SECTION 19: Public Project Links */}
            <section id="public-project-links" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  19
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Public Project Links &amp; Portfolios
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                During program participation, students voluntarily share public third-party links (e.g., GitHub repositories, Vercel deployments, LinkedIn posts).
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                You acknowledge that public URLs are accessible across the internet and governed by the respective third-party hosting service. SKILL SET GO Edutech is not liable for content hosted on your external third-party accounts.
              </p>
            </section>

            {/* SECTION 20: Third-Party Services */}
            <section id="third-party-services" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  20
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Third-Party Services &amp; Integrations
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                The Platform integrates with or relies upon third-party providers, including Google Identity Services, Supabase, Vercel, GitHub, LinkedIn, and payment processors.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                These external providers operate independently and are governed by their own terms of service and privacy practices. SKILL SET GO Edutech is not responsible for outages, downtime, or policy changes initiated by third-party services.
              </p>
            </section>

            {/* SECTION 21: Prohibited Use */}
            <section id="prohibited-use" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  21
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Prohibited Use &amp; Code of Conduct
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                You agree not to engage in any of the following prohibited activities while accessing or using the Platform:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-5">
                <li>Attempting to bypass platform security, access unauthorized administrative interfaces, or probe system vulnerabilities.</li>
                <li>Deploying bots, automated scrapers, crawlers, or denial-of-service scripts against our servers.</li>
                <li>Harassing, threatening, defaming, or abusing other students, evaluators, or staff members.</li>
                <li>Using the platform for fraudulent credential claims, deceptive portfolio displays, or unlawful commercial schemes.</li>
                <li>Attempting to reverse-engineer or decompile platform software components.</li>
              </ul>
            </section>

            {/* SECTION 22: Account Suspension */}
            <section id="account-suspension" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  22
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Account Suspension &amp; Termination
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech reserves the right, in its sole discretion, to suspend, limit, or terminate user accounts, program enrollments, or credential verification access immediately and without prior notice in the event of:
              </p>
              <ul className="space-y-1 text-xs text-slate-600 list-disc pl-5">
                <li>Material violation of these Terms or academic integrity rules.</li>
                <li>Fraudulent identity representation or falsified payment proofs.</li>
                <li>Security incidents, system abuse, or unauthorized access attempts.</li>
                <li>Legal compliance directives from law enforcement or judicial authorities.</li>
              </ul>
            </section>

            {/* SECTION 23: Platform Availability */}
            <section id="platform-availability" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  23
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Platform Availability &amp; Maintenance
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                While we strive for high service uptime and reliability, uninterrupted or error-free operation is not guaranteed. The Platform may experience temporary interruptions due to scheduled server upgrades, hosting provider issues, technical glitches, or external network failures.
              </p>
            </section>

            {/* SECTION 24: Disclaimer */}
            <section id="disclaimer" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  24
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Disclaimer of Warranties &amp; Career Outcomes
                </h2>
              </div>
              <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2 leading-relaxed">
                <strong className="text-slate-900 font-bold block">No Career Outcome Guarantees:</strong>
                <p>
                  THE SERVICES, CURRICULUM, TASKS, EVALUATIONS, AND CREDENTIALS ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.
                </p>
                <p>
                  <strong>SKILL SET GO EDUTECH EXPRESSLY DISCLAIMS ANY GUARANTEE OF EMPLOYMENT, JOB PLACEMENT, INTERVIEW OFFERS, SALARY LEVELS, UNIVERSITY ACADEMIC CREDIT, OR SPECIFIC CAREER OUTCOMES.</strong>
                </p>
                <p>
                  Career decisions, job search performance, and technical interview outcomes remain solely the individual responsibility of the student.
                </p>
              </div>
            </section>

            {/* SECTION 25: Limitation of Liability */}
            <section id="limitation-of-liability" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  25
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Limitation of Liability
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                To the maximum extent permitted by applicable law, in no event shall SKILL SET GO Edutech, its founders, directors, mentors, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages (including loss of profits, data, goodwill, or career opportunities) arising out of or related to your use of the Platform.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our aggregate liability for all claims arising under these Terms shall not exceed the total amount paid by you to SKILL SET GO Edutech for the specific program in dispute during the twelve (12) months preceding the event giving rise to liability.
              </p>
            </section>

            {/* SECTION 26: Indemnification */}
            <section id="indemnification" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  26
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Indemnification
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                You agree to defend, indemnify, and hold harmless SKILL SET GO Edutech and its officers, directors, mentors, and agents from and against any claims, damages, obligations, losses, liabilities, costs, or debt (including legal fees) arising from your violation of these Terms, your submitted project content, your infringement of third-party intellectual property, or your fraudulent use of the Services.
              </p>
            </section>

            {/* SECTION 27: Changes to Services */}
            <section id="changes-to-services" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  27
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Modifications to Programs &amp; Services
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                We continually enhance our educational offerings and curriculum. SKILL SET GO Edutech reserves the right to update program syllabus modules, task prompts, evaluation rubrics, project lists, and platform features to maintain alignment with modern industry standards.
              </p>
            </section>

            {/* SECTION 28: Changes to Terms */}
            <section id="changes-to-terms" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  28
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Updates &amp; Amendments to Terms
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                We may revise these Terms from time to time. When changes are made, the updated Terms will be posted on this page with a revised &ldquo;Last Updated&rdquo; date. Continued use of the Platform after changes take effect constitutes acceptance of the revised Terms.
              </p>
            </section>

            {/* SECTION 29: Governing Law */}
            <section id="governing-law" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  29
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Governing Law &amp; Dispute Resolution
                </h2>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2">
                <p className="leading-relaxed">
                  These Terms and any dispute or claim arising out of or in connection with them shall be governed by and construed in accordance with the laws of:
                </p>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-mono text-emerald-800 font-bold">
                  Laws of India (Exclusive Jurisdiction: Bengaluru, Karnataka)
                </div>
                <p className="text-[11px] text-slate-500">
                  Any legal proceedings shall be subject to the exclusive jurisdiction of the competent courts located in Bengaluru, Karnataka, India.
                </p>
              </div>
            </section>

            {/* SECTION 30: Contact */}
            <section id="contact" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs scroll-mt-24 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-sm border border-emerald-200">
                  30
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Legal &amp; Organizational Contact Information
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you have questions, inquiries, or legal notices concerning these Terms &amp; Conditions, please contact us via the official channels below:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    Legal Entity
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    SKILL SET GO Edutech Private Limited
                  </div>
                  <div className="text-slate-500 text-[11px]">Brand: SKILL SET GO Edutech</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    Official Email
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    legal@skillsetgo.com
                  </div>
                  <div className="text-slate-500 text-[11px]">Inquiries: legal / student governance</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    Registered Business Address
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    Tech Hub, Outer Ring Road, Bengaluru, Karnataka 560103, India
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <LifeBuoy className="w-4 h-4 text-emerald-600" />
                    Student Support
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    support@skillsetgo.com
                  </div>
                  <button 
                    onClick={() => onNavigate('contact')}
                    className="text-emerald-700 hover:underline font-bold text-[11px] inline-block pt-1 cursor-pointer"
                  >
                    Open Support Desk →
                  </button>
                </div>
              </div>
            </section>

          </div>
        </div>

      </div>

    </div>
  );
};
