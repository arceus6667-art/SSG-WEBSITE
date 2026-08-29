import React, { useState, useEffect } from 'react';
import { CheckCircle2, Shield, ArrowLeft, Award, BookOpen, Clock, Building, User, Mail, Phone, Github, Linkedin, AlertCircle, Sparkles, Check } from 'lucide-react';
import { Internship, PageRoute, StudentProfile } from '../types';
import { getActiveUser, updateStudentProfile } from '../lib/studentData';
import { getAdminSettings, fetchAllInternships } from '../lib/adminData';
import { sendEmail } from '../lib/emailService';

interface ApplyPageProps {
  slug: string;
  onNavigate: (route: PageRoute, slugOrId?: string) => void;
  onOpenLogin: () => void;
}

export const ApplyPage: React.FC<ApplyPageProps> = ({ slug, onNavigate, onOpenLogin }) => {
  const [internship, setInternship] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [adminSettings, setAdminSettings] = useState<any>(null);

  // Form state
  const [track, setTrack] = useState<'Free' | 'Verified'>('Verified');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('B.Tech');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [academicYear, setAcademicYear] = useState('3rd Year');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  // Payment state for verified track
  const [transactionRef, setTransactionRef] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const internships = await fetchAllInternships();
      const found = internships.find(i => i.slug === slug || i.id === slug) || internships[0];
      setInternship(found || null);

      const settings = await getAdminSettings();
      setAdminSettings(settings);

      const currentUser = await getActiveUser();
      setUser(currentUser);
      if (currentUser) {
        setEmail(currentUser.email || '');
        setFullName(currentUser.full_name || 'Rahul Sharma');
        setPhone('+91 98765 43210');
        setCollege('Indian Institute of Technology (IIT) Delhi');
        setGithubUrl('https://github.com/rahulsharma');
        setLinkedinUrl('https://linkedin.com/in/rahulsharma-dev');
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setErrorMsg('Please sign in or register before submitting your application.');
      onOpenLogin();
      return;
    }

    if (track === 'Verified' && !transactionRef.trim()) {
      setErrorMsg('Please enter your transaction reference / UTR number for verification.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      // 1. Update Student Profile in localStorage / mock
      const updatedProfile: Partial<StudentProfile> = {
        full_name: fullName,
        phone,
        college,
        degree,
        branch,
        academic_year: academicYear,
        github_url: githubUrl,
        linkedin_url: linkedinUrl,
      };
      if (user?.id) {
        await updateStudentProfile(user.id, updatedProfile);
      }

      // 2. Mock persist enrollment in localStorage
      const existingEnrollments = JSON.parse(localStorage.getItem('ssg_student_enrollments') || '[]');
      const newEnrollment = {
        id: 'ENR-' + Date.now().toString().slice(-6),
        user_id: user.id || 'usr_demo',
        internship_id: internship?.id,
        internship_title: internship?.title,
        internship_slug: internship?.slug,
        track,
        payment_status: track === 'Free' ? 'approved' : 'pending_verification',
        payment_reference: transactionRef || null,
        payment_proof_url: proofUrl || null,
        created_at: new Date().toISOString(),
        progress_percentage: 0,
        status: 'active'
      };
      existingEnrollments.push(newEnrollment);
      localStorage.setItem('ssg_student_enrollments', JSON.stringify(existingEnrollments));

      // 3. Send confirmation email
      try {
        await sendEmail({
          to: email,
          subject: `Enrollment Confirmed: ${internship?.title} (${track} Track)`,
          template: 'application_received',
          data: {
            studentName: fullName,
            internshipTitle: internship?.title,
            track,
            enrollmentId: newEnrollment.id
          }
        });
      } catch (err) {
        console.warn('Email trigger non-blocking:', err);
      }

      onNavigate('application-success', newEnrollment.id);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!internship) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-900">Internship Not Found</h2>
        <button onClick={() => onNavigate('internships')} className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl">
          Return to Internships
        </button>
      </div>
    );
  }

  const verifiedFee = adminSettings?.internshipFee || 1499;

  return (
    <div className="min-h-screen bg-slate-50/70 py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header & Back */}
        <div>
          <button
            onClick={() => onNavigate('internship-detail', internship.slug)}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-emerald-700 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Internship Details
          </button>
          
          <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="text-xs font-black px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
              {internship.domain}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{internship.title}</h1>
            <div className="flex flex-wrap items-center gap-6 mt-4 text-sm text-slate-600 font-bold">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-600" /> {internship.duration}</span>
              <span className="flex items-center gap-1.5"><Building className="w-4 h-4 text-emerald-600" /> {internship.mode}</span>
              <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-emerald-600" /> {internship.project_count} Real Projects</span>
            </div>
          </div>
        </div>

        {!user && (
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 flex items-start gap-4 shadow-sm">
            <AlertCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">Student Account Required</h3>
              <p className="text-sm text-slate-600 font-medium">Please sign in or create your student account to submit your application.</p>
              <button
                onClick={onOpenLogin}
                className="btn-3d-green text-white px-5 py-2.5 rounded-xl font-bold text-sm"
              >
                Sign In / Register Student Account
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl font-bold">
            {errorMsg}
          </div>
        )}

        {/* Application Form */}
        <form onSubmit={handleSubmitApplication} className="space-y-8">
          
          {/* Track Selection */}
          <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900">1. Select Your Internship Track</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Verified Track */}
              <div
                onClick={() => setTrack('Verified')}
                className={`cursor-pointer rounded-3xl p-6 border-2 transition-all relative ${
                  track === 'Verified' ? 'border-emerald-500 bg-emerald-50/50 shadow-md ring-2 ring-emerald-200' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-emerald-600 text-white">Recommended</span>
                  <input type="radio" checked={track === 'Verified'} onChange={() => setTrack('Verified')} className="w-5 h-5 text-emerald-600 accent-emerald-600" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Verified Internship Track</h3>
                <p className="text-2xl font-black text-emerald-700 mt-2">₹{verifiedFee} <span className="text-xs font-bold text-slate-500">/ full program</span></p>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Official verified credential with cryptographic ID</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Senior mentor code reviews & feedback</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Letter of Recommendation & college documentation</li>
                </ul>
              </div>

              {/* Free Track */}
              <div
                onClick={() => setTrack('Free')}
                className={`cursor-pointer rounded-3xl p-6 border-2 transition-all relative ${
                  track === 'Free' ? 'border-emerald-500 bg-emerald-50/50 shadow-md ring-2 ring-emerald-200' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-700">Self-Paced</span>
                  <input type="radio" checked={track === 'Free'} onChange={() => setTrack('Free')} className="w-5 h-5 text-emerald-600 accent-emerald-600" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Free Experience Track</h3>
                <p className="text-2xl font-black text-slate-900 mt-2">₹0 <span className="text-xs font-bold text-slate-500">/ free forever</span></p>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Full access to weekly tasks & starter code</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Hands-on real world project experience</li>
                  <li className="flex items-center gap-2 text-slate-400"><span>✕</span> No certificate or mentor code reviews</li>
                </ul>
              </div>

            </div>
          </div>

          {/* Student Profile Details */}
          <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900">2. Student Profile & Academic Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  disabled
                  value={email}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-500 cursor-not-allowed font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">College / University Name</label>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Degree</label>
                <input
                  type="text"
                  required
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Branch / Specialization</label>
                <input
                  type="text"
                  required
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Academic Year</label>
                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-medium"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year / Final Year</option>
                  <option value="Recent Graduate">Recent Graduate</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">GitHub Profile URL</label>
                <input
                  type="url"
                  placeholder="https://github.com/username"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">LinkedIn Profile URL</label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          </div>

          {/* Payment Section (Only if Verified Track) */}
          {track === 'Verified' && (
            <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-black text-slate-900">3. Fee Payment Details</h2>
                  <p className="text-sm text-slate-500 font-medium">Complete payment and submit your transaction UTR number.</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block font-bold">Total Amount</span>
                  <span className="text-2xl font-black text-emerald-700">₹{verifiedFee}</span>
                </div>
              </div>

              <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl space-y-3 font-mono text-xs sm:text-sm border border-emerald-500/30">
                <p className="text-emerald-400 font-bold uppercase tracking-wider text-xs">Direct UPI & Bank Transfer Details</p>
                <p>{adminSettings?.paymentInstructions || 'UPI ID: skillsetgo@upi | Bank Transfer: HDFC Bank A/C 50200012345678, IFSC: HDFC0001234'}</p>
                <p className="text-slate-400 text-xs font-sans">Scan any UPI app (Google Pay, PhonePe, Paytm) or transfer directly to the bank account above.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Transaction Reference / UTR Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UPI/2026/98410293 or UTR# 429183"
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Payment Receipt Screenshot URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://imgur.com/screenshot.png"
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>
              </div>

              {/* Payment Legal Consent Acknowledgement */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed font-medium">
                By proceeding, you agree to the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                {', '}
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                >
                  Privacy Policy
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('refund-policy')}
                  className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                >
                  Refund Policy
                </button>.
              </div>
            </div>
          )}

          {/* Application Submission Consent */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-2xl text-xs text-slate-700 leading-relaxed font-medium text-center sm:text-left">
            By submitting this application, you agree to the SKILL SET GO Edutech{' '}
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
            >
              Terms &amp; Conditions
            </button>{' '}
            and acknowledge the{' '}
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
            >
              Privacy Policy
            </button>.
          </div>

          <div className="pt-2 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => onNavigate('internship-detail', internship.slug)}
              className="px-6 py-3.5 rounded-2xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !user}
              className="btn-3d-green text-white px-8 py-3.5 rounded-2xl font-black text-sm disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Submitting Application...' : (track === 'Verified' ? 'Submit Application & Payment' : 'Submit Free Application')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
