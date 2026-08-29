import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { updatePageSeo } from '../utils/seo';
import { 
  FileText, 
  ChevronRight, 
  Clock, 
  AlertCircle, 
  Printer, 
  CreditCard, 
  HelpCircle,
  Mail,
  Building2,
  MapPin,
  CheckCircle2,
  RefreshCw,
  Search,
  BookOpen,
  ListFilter,
  ChevronDown,
  ShieldCheck,
  LifeBuoy,
  Scale
} from 'lucide-react';

interface RefundPolicyPageProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
}

interface TocItem {
  id: string;
  title: string;
  number: string;
}

const TOC_SECTIONS: TocItem[] = [
  { id: 'scope-and-applicability', number: '1', title: 'Scope & Program Classification' },
  { id: 'definitions', number: '2', title: 'Commercial Definitions' },
  { id: 'pre-launch-notice', number: '3', title: 'Fee Transparency & Publication Matrix' },
  { id: 'free-tracks-policy', number: '4', title: 'Free Experience Tracks (Zero-Cost Guarantee)' },
  { id: 'verified-track-fees', number: '5', title: 'Verified Tracks & Evaluation Fees' },
  { id: 'duplicate-transactions', number: '6', title: 'Technical Duplicate Payment Refund' },
  { id: 'cancellation-window', number: '7', title: 'Cancellation Prior to Cohort Access' },
  { id: 'non-refundable-evaluations', number: '8', title: 'Non-Refundable Post-Evaluation Work' },
  { id: 'cohort-transfers', number: '9', title: 'Cohort Rescheduling & Exam Relief' },
  { id: 'domain-switches', number: '10', title: 'Domain Track Switching Policy' },
  { id: 'platform-technical-failures', number: '11', title: 'Technical Failures & Service Outages' },
  { id: 'gateway-charges', number: '12', title: 'Payment Gateway & Processing Charges' },
  { id: 'dispute-resolution', number: '13', title: 'Chargebacks & Dispute Resolution' },
  { id: 'request-procedure', number: '14', title: 'Refund Request Submission Procedure' },
  { id: 'processing-timelines', number: '15', title: 'Processing Timelines & Disbursals' },
  { id: 'policy-updates', number: '16', title: 'Modifications & Policy Updates' },
  { id: 'billing-contact', number: '17', title: 'Official Billing & Governance Contact' },
];

export const RefundPolicyPage: React.FC<RefundPolicyPageProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState<string>('scope-and-applicability');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  useEffect(() => {
    updatePageSeo({
      title: 'Refund & Cancellation Policy | SKILL SET GO Edutech',
      description: 'Official Refund, Cancellation, and Fee Adjustment Policy for SKILL SET GO Edutech. Understand our free track guarantees, verified track evaluation policies, and refund procedures.',
      ogTitle: 'Refund & Cancellation Policy | SKILL SET GO Edutech',
      ogDescription: 'Read the official refund, cancellation, and cohort rescheduling terms for SKILL SET GO Edutech virtual internships and verified evaluations.',
      canonicalPath: '/refund-policy'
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
            <span className="text-slate-400">Legal &amp; Policies</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-emerald-800 font-bold">Refund &amp; Cancellation Policy</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-full">
                <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                SKILL SET GO Edutech Financial &amp; Enrollment Governance
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                Refund &amp; Cancellation Policy
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                This document outlines the clear refund rules, cancellation rights, cohort rescheduling allowances, and fee adjustment principles governing student enrollments and administrative services at <strong>SKILL SET GO Edutech</strong>.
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
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => onNavigate('refund-policy')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white shadow-xs"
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

          {/* Mandatory Notice Box */}
          <div className="mt-8 p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl flex items-start gap-3 text-xs text-emerald-950 font-medium leading-relaxed">
            <AlertCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p>
              <strong>Core Guarantee:</strong> Standard Experience Tracks at SKILL SET GO Edutech are free of tuition cost. The policies detailed below apply exclusively to optional paid Verified Track upgrades, human mentor evaluation allocations, administrative processing fees, and digital credential issuance.
            </p>
          </div>

        </div>
      </div>

      {/* Main Content Layout with Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Mobile TOC Accordion Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileTocOpen(!mobileTocOpen)}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs text-left"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <ListFilter className="w-4 h-4 text-emerald-600" />
              <span>Table of Contents ({TOC_SECTIONS.length} Sections)</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${mobileTocOpen ? 'rotate-180' : ''}`} />
          </button>

          {mobileTocOpen && (
            <div className="mt-2 p-4 bg-white rounded-2xl border border-slate-200 shadow-lg space-y-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="max-h-60 overflow-y-auto space-y-1 pr-1">
                {filteredToc.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      activeSection === section.id
                        ? 'bg-emerald-50 text-emerald-800 font-bold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate">{section.number}. {section.title}</span>
                    {activeSection === section.id && <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-2" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sticky Desktop TOC Sidebar (Cols 1-4) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-6 space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  Table of Contents
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {TOC_SECTIONS.length} Sections
                </span>
              </div>

              {/* Live Filter in TOC */}
              <div className="mt-3 relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search policy sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white text-slate-800 transition-colors"
                />
              </div>

              {/* Scrollable Nav List */}
              <div className="mt-3 max-h-[calc(100vh-280px)] overflow-y-auto space-y-1 pr-1.5 scrollbar-thin scrollbar-thumb-slate-200">
                {filteredToc.length === 0 ? (
                  <p className="text-xs text-slate-400 py-3 text-center">No matching sections found</p>
                ) : (
                  filteredToc.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between group cursor-pointer ${
                        activeSection === section.id
                          ? 'bg-emerald-50 text-emerald-900 font-bold shadow-2xs border border-emerald-200/60'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className={`text-[10px] font-mono font-bold w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          activeSection === section.id ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                        }`}>
                          {section.number}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </div>
                      {activeSection === section.id && (
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-700 shrink-0 ml-1" />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Quick Support Card */}
            <div className="p-4 bg-emerald-900 text-white rounded-3xl space-y-2 text-xs shadow-md">
              <div className="flex items-center gap-2 font-bold text-emerald-200">
                <LifeBuoy className="w-4 h-4" />
                Need Billing Support?
              </div>
              <p className="text-emerald-100 text-[11px] leading-relaxed">
                Have a question regarding transaction status or cohort rescheduling? Contact our billing desk directly.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full mt-2 py-2 px-3 bg-white text-emerald-900 font-bold rounded-xl text-xs hover:bg-emerald-50 transition-colors cursor-pointer text-center"
              >
                Open Support Desk
              </button>
            </div>
          </div>

          {/* Policy Text Clauses Container (Cols 5-12) */}
          <div className="lg:col-span-8 space-y-6">

            {/* 1. Scope & Program Classification */}
            <section id="scope-and-applicability" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">01</span>
                Scope &amp; Program Classification
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                This Refund and Cancellation Policy applies to all students, applicants, and educational partners engaging with online services provided by <strong>SKILL SET GO Edutech</strong> (&ldquo;Organization&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900 block">Free Experience Tracks:</span>
                  <p className="text-slate-600">Open-access project roadmaps, assignment briefs, and learning guides provided at zero charge.</p>
                </div>
                <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 space-y-1">
                  <span className="font-bold text-emerald-950 block">Verified Tracks &amp; Services:</span>
                  <p className="text-emerald-900">Paid tracks featuring individualized code reviews, mentor feedback, and verifiable digital certificate issuance.</p>
                </div>
              </div>
            </section>

            {/* 2. Commercial Definitions */}
            <section id="definitions" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">02</span>
                Commercial Definitions
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li><strong>&ldquo;Enrollment Fee&rdquo;</strong> refers to any one-time administrative fee remitted for enrollment in a Verified Track or premium assessment service.</li>
                <li><strong>&ldquo;Evaluation Service&rdquo;</strong> means the human or automated review and code assessment conducted on a student&rsquo;s submitted internship milestones.</li>
                <li><strong>&ldquo;Source Method&rdquo;</strong> refers to the original bank account, credit/debit card, UPI account, or digital wallet utilized by the student during transaction checkout.</li>
                <li><strong>&ldquo;Cohort Start Date&rdquo;</strong> means the officially scheduled date on which technical task releases and mentor allocations begin for a specific batch.</li>
              </ul>
            </section>

            {/* 3. Fee Transparency & Publication Matrix */}
            <section id="pre-launch-notice" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">03</span>
                Fee Transparency &amp; Publication Matrix
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech upholds complete transparency in all academic and administrative fees:
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs text-slate-700">
                <p className="font-semibold text-slate-900">Transparent Pre-Payment Presentation:</p>
                <p>
                  Before any transaction is finalized, the exact fee breakdown, tax components (such as GST if applicable), and inclusions are clearly displayed on the checkout modal and internship detail pages. Students will never encounter hidden recurring subscriptions or unannounced charges.
                </p>
              </div>
            </section>

            {/* 4. Free Experience Tracks (Zero-Cost Guarantee) */}
            <section id="free-tracks-policy" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">04</span>
                Free Experience Tracks (Zero-Cost Guarantee)
              </h2>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 leading-relaxed space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  100% Free Self-Paced Project Access
                </div>
                <p>
                  No payment or credit card details are ever required to register, access self-paced project guides, review problem statements, and submit code deliverables in Free Experience Tracks. Because no commercial fees are collected for Free Tracks, refund policies are non-applicable.
                </p>
              </div>
            </section>

            {/* 5. Verified Tracks & Evaluation Fees */}
            <section id="verified-track-fees" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">05</span>
                Verified Tracks &amp; Evaluation Fees
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Administrative and evaluation fees for Verified Tracks compensate technical mentors, system evaluators, cloud verification infrastructure, and cryptographic certificate issuance pipelines.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li>All fees are one-time charges per enrolled internship track batch.</li>
                <li>Enrollment is non-transferable to other individuals but may be rescheduled to future cohorts under Section 09.</li>
              </ul>
            </section>

            {/* 6. Technical Duplicate Payment Refund */}
            <section id="duplicate-transactions" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">06</span>
                Technical Duplicate Payment Refund
              </h2>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 space-y-2 leading-relaxed">
                <p className="font-bold text-slate-900">100% Full Refund for Technical Duplicates:</p>
                <p>
                  In the event of a network glitch, gateway timeout, or accidental duplicate charge where a student&rsquo;s account is debited more than once for a single enrollment, the duplicate excess amount will be refunded in full (100%) to the source payment method without deductions.
                </p>
                <p className="text-[11px] text-slate-500">
                  Please email your transaction IDs to <code className="text-emerald-800 font-bold font-mono">billing@skillsetgo.com</code> for immediate priority reconciliation.
                </p>
              </div>
            </section>

            {/* 7. Cancellation Prior to Cohort Access */}
            <section id="cancellation-window" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">07</span>
                Cancellation Prior to Cohort Access
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                If an enrolled student submits a written cancellation request prior to the scheduled cohort start date and before accessing proprietary mentor resources or verified project keys:
              </p>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li>Cancellation requests submitted at least <strong>48 hours before cohort start</strong> are eligible for a refund, less third-party payment gateway processing fees (typically 2-3%).</li>
                <li>Once batch onboarding has begun, resources are pre-allocated and standard non-refundable guidelines apply.</li>
              </ul>
            </section>

            {/* 8. Non-Refundable Post-Evaluation Work */}
            <section id="non-refundable-evaluations" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">08</span>
                Non-Refundable Post-Evaluation Work
              </h2>
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs text-amber-950 leading-relaxed space-y-2">
                <p className="font-bold text-amber-900">Service Completion Milestone:</p>
                <p>
                  Evaluation fees are deemed fully earned and strictly non-refundable once:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  <li>A student has submitted assignment code deliverables and technical reviews have commenced.</li>
                  <li>A student has accessed specialized mentor evaluations or 1-on-1 feedback sessions.</li>
                  <li>A verified completion certificate or digital credential has been issued to the student.</li>
                </ul>
              </div>
            </section>

            {/* 9. Cohort Rescheduling & Exam Relief */}
            <section id="cohort-transfers" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">09</span>
                Cohort Rescheduling &amp; Exam Relief
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We understand that university semester examinations, viva presentations, or unforeseen personal commitments may conflict with internship submission deadlines:
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 space-y-2 leading-relaxed">
                <p className="font-bold text-slate-900">Flexible Batch Transfer Guarantee:</p>
                <p>
                  Instead of forfeiting enrollment, students may request a <strong>free cohort transfer</strong> to a subsequent batch within 14 days of enrollment. Your progress and submitted milestones will be safely preserved.
                </p>
              </div>
            </section>

            {/* 10. Domain Track Switching Policy */}
            <section id="domain-switches" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">10</span>
                Domain Track Switching Policy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students wishing to switch to a different technical domain (e.g., from Frontend Development to Python Development) may do so before submitting their first milestone deliverable by contacting student support. No additional administrative fees will be levied for equal-tier track changes.
              </p>
            </section>

            {/* 11. Technical Failures & Service Outages */}
            <section id="platform-technical-failures" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">11</span>
                Technical Failures &amp; Service Outages
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                If the platform experiences severe technical unavailability exceeding 7 consecutive business days that prevents milestone submission or evaluation delivery:
              </p>
              <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5 leading-relaxed">
                <li>Submission deadlines will automatically be extended by an equivalent duration.</li>
                <li>Affected students may elect to receive a pro-rata refund or priority enrollment in an upcoming batch.</li>
              </ul>
            </section>

            {/* 12. Payment Gateway & Processing Charges */}
            <section id="gateway-charges" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">12</span>
                Payment Gateway &amp; Processing Charges
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Authorized refunds (excluding duplicate transaction errors) may be subject to non-recoverable payment gateway merchant discount rates (MDR) and banking charges imposed by intermediate payment processors.
              </p>
            </section>

            {/* 13. Chargebacks & Dispute Resolution */}
            <section id="dispute-resolution" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">13</span>
                Chargebacks &amp; Dispute Resolution
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students are strongly encouraged to contact our billing team at <code className="text-emerald-800 font-bold font-mono">billing@skillsetgo.com</code> prior to initiating a bank chargeback. Unverified or fraudulent chargeback claims will result in immediate suspension of account credentials and digital certificate revocation.
              </p>
            </section>

            {/* 14. Refund Request Submission Procedure */}
            <section id="request-procedure" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">14</span>
                Refund Request Submission Procedure
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                To submit a formal refund or fee inquiry, please email our billing department with the following verified details:
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-2 text-slate-700">
                <div className="font-bold text-slate-900">Required Information:</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Registered Student Full Name and Email Address</li>
                  <li>Internship Domain Track Name and Cohort ID</li>
                  <li>Payment Transaction Reference / Order ID</li>
                  <li>Clear description of the reason for the refund request</li>
                </ul>
              </div>
            </section>

            {/* 15. Processing Timelines & Disbursals */}
            <section id="processing-timelines" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">15</span>
                Processing Timelines &amp; Disbursals
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Upon written approval of a refund request by our finance desk:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">Internal Audit &amp; Approval:</span>
                  <p className="text-slate-600">2 to 3 business days from ticket submission.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">Bank Credit to Source:</span>
                  <p className="text-slate-600">5 to 7 business days depending on the student&rsquo;s acquiring bank/UPI network.</p>
                </div>
              </div>
            </section>

            {/* 16. Modifications & Policy Updates */}
            <section id="policy-updates" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">16</span>
                Modifications &amp; Policy Updates
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                SKILL SET GO Edutech reserves the right to revise this Refund and Cancellation Policy periodically to reflect changes in regulatory standards or operational workflows. The updated policy date at the top of this document indicates the effective date of revisions.
              </p>
            </section>

            {/* 17. Official Billing & Governance Contact */}
            <section id="billing-contact" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">17</span>
                Official Billing &amp; Governance Contact
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                For questions concerning payments, invoices, cohort transfers, or refund requests, please contact our administrative team:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    Billing Support Email
                  </div>
                  <div className="text-slate-900 font-semibold font-mono text-[11px]">
                    billing@skillsetgo.com
                  </div>
                  <div className="text-slate-500 text-[11px]">Subject: &ldquo;Refund / Billing Request - [Enrollment ID]&rdquo;</div>
                </div>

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

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 sm:col-span-2">
                  <div className="flex items-center gap-2 text-slate-500 font-bold">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    Registered Office Address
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
