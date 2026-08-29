import React, { useState } from 'react';
import { X, CheckCircle2, Sparkles, ShieldCheck, Clock, FileText } from 'lucide-react';
import { Internship, PageRoute } from '../types';

interface ApplicationModalProps {
  isOpen: boolean;
  internship: Internship | null;
  onClose: () => void;
  onNavigate?: (route: PageRoute) => void;
}

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  internship,
  onClose,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [year, setYear] = useState('3rd Year');
  const [track, setTrack] = useState<'free' | 'verified'>('verified');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setCollege('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative border border-slate-100 my-8">
        <button
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full mx-auto flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Application Received!</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Thank you, <span className="font-semibold text-slate-900">{fullName}</span>. Your application for <span className="font-semibold text-indigo-700">{internship?.title || 'this internship'}</span> has been submitted to the SKILL SET GO review committee.
            </p>
            <div className="p-4 bg-slate-50 rounded-xl text-left space-y-2 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Clock className="w-4 h-4 text-indigo-600" />
                <span>Next Steps in the SKILL SET GO Process:</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                <li>Application review within 24 hours.</li>
                <li>Selection email with cohort onboarding link sent to {email}.</li>
                <li>{track === 'verified' ? 'Verified track selected: Payment gateway will be available upon selection.' : 'Free track selected: Zero tuition fees required.'}</li>
              </ul>
            </div>
            <button
              onClick={handleResetAndClose}
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
            >
              Return to Platform
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Application Process
              </span>
              <span className="text-xs text-slate-500">No payment required now</span>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
              Apply for Internship
            </h3>
            <p className="text-sm text-indigo-600 font-medium mb-6">
              {internship?.title || 'SKILL SET GO Experiential Track'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  College Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rahul@college.edu.in"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    College / University
                  </label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. IIT / NIT / State University"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Current Year
                  </label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year / Final</option>
                    <option value="Recent Graduate">Recent Graduate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Choose Track
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTrack('free')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      track === 'free'
                        ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-sm text-slate-900">Free Core Track</div>
                    <div className="text-xs text-slate-500 mt-0.5">Self-paced project tasks</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrack('verified')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      track === 'verified'
                        ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-sm text-indigo-900 flex items-center gap-1">
                      Verified Track <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{internship?.fee || 'With verifiable credential'}</div>
                  </button>
                </div>
              </div>

              <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Applications are reviewed through the SKILL SET GO admission process. Payment gateways are not active during this initial evaluation phase.
                </span>
              </div>

              {/* Legal Consent Acknowledgement */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed font-medium">
                By submitting this application, you agree to the SKILL SET GO Edutech{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate?.('terms');
                  }}
                  className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>{' '}
                and acknowledge the{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate?.('privacy');
                  }}
                  className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                >
                  Privacy Policy
                </button>.
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-all shadow-md shadow-emerald-200 cursor-pointer"
              >
                Submit Application Now
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
