import React, { useState } from 'react';
import { X, LogIn, UserPlus, Lock, Mail, User, Sparkles, ShieldCheck, ArrowRight, CheckCircle2, Key, Info, Copy, Check, ExternalLink } from 'lucide-react';
import { signInStudent, signUpStudent, resetPassword, signInWithGoogle } from '../lib/studentData';
import { getGoogleClientId } from '../lib/googleAuth';
import { PageRoute } from '../types';
import { Logo } from './Logo';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleConfigGuide, setShowGoogleConfigGuide] = useState(false);
  const [copiedOrigin, setCopiedOrigin] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const hasConfiguredClientId = !!getGoogleClientId();
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';

  const copyOriginToClipboard = () => {
    navigator.clipboard.writeText(currentOrigin);
    setCopiedOrigin(true);
    setTimeout(() => setCopiedOrigin(false), 2000);
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setGoogleLoading(true);

    try {
      const { user, error } = await signInWithGoogle();
      if (error) {
        setErrorMsg(error);
      } else if (user) {
        setSuccessMsg(`Signed in as ${user.full_name || user.email}! Loading your student portal...`);
        setTimeout(() => {
          onClose();
          onNavigate('dashboard');
        }, 800);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Google authentication failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const { user, error } = await signInStudent(email, password);
        if (error) {
          setErrorMsg(error);
        } else if (user) {
          setSuccessMsg('Login successful! Redirecting to dashboard...');
          setTimeout(() => {
            onClose();
            onNavigate('dashboard');
          }, 800);
        }
      } else if (mode === 'signup') {
        if (!fullName.trim()) {
          setErrorMsg('Please enter your full name.');
          setLoading(false);
          return;
        }
        if (!termsAccepted) {
          setErrorMsg('You must agree to the Terms & Conditions and acknowledge the Privacy Policy to create an account.');
          setLoading(false);
          return;
        }
        const { user, error } = await signUpStudent(email, password, fullName);
        if (error) {
          setErrorMsg(error);
        } else if (user) {
          setSuccessMsg('Account created successfully! Welcome to SKILL SET GO.');
          setTimeout(() => {
            onClose();
            onNavigate('dashboard');
          }, 900);
        }
      } else if (mode === 'forgot') {
        const { error } = await resetPassword(email);
        if (error) {
          setErrorMsg(error);
        } else {
          setSuccessMsg('Password reset instructions sent to your email.');
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative border-2 border-emerald-100 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-3 mb-6">
          <div className="flex justify-center">
            <Logo variant="compact" size="md" with3DEffect={true} />
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">
            {mode === 'login' && 'Student Portal Login'}
            {mode === 'signup' && 'Create Student Account'}
            {mode === 'forgot' && 'Reset Password'}
          </h3>
          <p className="text-xs text-slate-600 font-medium">
            {mode === 'login' && 'Access your active internships, tasks, and verified credentials.'}
            {mode === 'signup' && 'Join SKILL SET GO to start project-based internships.'}
            {mode === 'forgot' && 'Enter your registered email to receive reset instructions.'}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        {mode !== 'forgot' && (
          <div className="flex bg-emerald-50/80 p-1 rounded-2xl mb-5 border border-emerald-100">
            <button
              type="button"
              onClick={() => { setMode('login'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'login' ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200/60' : 'text-slate-600 hover:text-emerald-700'
              }`}
            >
              Existing Login
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'signup' ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200/60' : 'text-slate-600 hover:text-emerald-700'
              }`}
            >
              New Student Signup
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Sign in with Google Button (for Login and Signup modes) */}
        {mode !== 'forgot' && (
          <div className="space-y-3 mb-5">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading || googleLoading}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl sm:rounded-2xl border-2 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 active:bg-slate-100 text-slate-800 font-bold text-sm shadow-sm hover:shadow transition-all cursor-pointer min-h-[48px] bg-white group disabled:opacity-60"
            >
              {googleLoading ? (
                <span className="w-5 h-5 border-2 border-slate-400 border-t-emerald-600 rounded-full animate-spin" />
              ) : (
                <svg className="w-5 h-5 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>
                {googleLoading
                  ? 'Connecting to Google...'
                  : mode === 'signup'
                  ? 'Sign up with Google'
                  : 'Sign in with Google'}
              </span>
            </button>

            {/* Google OAuth setup info toggle */}
            <div className="flex items-center justify-between px-1 text-[11px]">
              <span className="text-slate-500 flex items-center gap-1 font-medium">
                <span className={`w-2 h-2 rounded-full ${hasConfiguredClientId ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                {hasConfiguredClientId ? 'Live Google OAuth Active' : 'Instant 1-Click Google Sign-In'}
              </span>
              <button
                type="button"
                onClick={() => setShowGoogleConfigGuide(!showGoogleConfigGuide)}
                className="text-emerald-700 hover:text-emerald-900 font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                <Key className="w-3 h-3 text-emerald-600" />
                <span>{showGoogleConfigGuide ? 'Hide Setup Info' : 'Google Key Setup'}</span>
              </button>
            </div>

            {/* Collapsible Google Client ID Guide */}
            {showGoogleConfigGuide && (
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-2.5 text-xs animate-fadeIn text-slate-700">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-emerald-600" />
                    Google OAuth Client ID Setup
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    {hasConfiguredClientId ? 'Configured' : 'Ready to Connect'}
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  To enable live Google accounts from Google Cloud Console:
                </p>

                <div className="space-y-1.5 bg-white p-2.5 rounded-xl border border-slate-200 font-mono text-[10px]">
                  <div className="text-slate-500 font-sans font-bold">1. Authorized JavaScript Origin:</div>
                  <div className="flex items-center justify-between gap-2 bg-slate-50 px-2 py-1 rounded border border-slate-200 break-all text-slate-800 font-semibold">
                    <span>{currentOrigin || 'Your current app URL'}</span>
                    <button
                      type="button"
                      onClick={copyOriginToClipboard}
                      className="p-1 text-slate-500 hover:text-emerald-700 shrink-0 cursor-pointer"
                      title="Copy Origin"
                    >
                      {copiedOrigin ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="text-slate-500 font-sans font-bold pt-1">2. Environment Variable Name:</div>
                  <div className="bg-slate-50 px-2 py-1 rounded border border-slate-200 text-emerald-800 font-bold">
                    VITE_GOOGLE_CLIENT_ID
                  </div>
                </div>

                <p className="text-[10px] text-slate-500">
                  Add <code className="font-bold text-slate-700">VITE_GOOGLE_CLIENT_ID</code> in AI Studio Settings (or .env). The app will automatically switch from simulated 1-click mode to live Google OAuth popups!
                </p>
              </div>
            )}

            {/* Divider */}
            <div className="relative flex items-center justify-center pt-1">
              <div className="border-t border-slate-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider absolute">
                Or with email
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@skillsetgo.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setErrorMsg(null); setSuccessMsg(null); }}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-800 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>
            </div>
          )}

          {/* Mandatory Consent Checkbox for Signup */}
          {mode === 'signup' && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-slate-700">
                <input
                  type="checkbox"
                  id="signup-terms-consent"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
                />
                <span className="leading-relaxed text-[11px] font-medium text-slate-600">
                  I agree to the SKILL SET GO Edutech{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onNavigate('terms');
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
                      onNavigate('privacy');
                    }}
                    className="text-emerald-700 hover:text-emerald-900 underline font-bold inline cursor-pointer"
                  >
                    Privacy Policy
                  </button>.
                </span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || googleLoading || (mode === 'signup' && !termsAccepted)}
            className="btn-3d-primary text-white w-full py-3.5 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer min-h-[46px] transition-opacity"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                {mode === 'login' && 'Sign In with Email'}
                {mode === 'signup' && 'Complete Registration'}
                {mode === 'forgot' && 'Send Reset Instructions'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {mode === 'forgot' && (
            <button
              type="button"
              onClick={() => { setMode('login'); setErrorMsg(null); setSuccessMsg(null); }}
              className="w-full py-2 text-xs font-bold text-slate-600 hover:text-slate-900 text-center cursor-pointer"
            >
              Back to Login
            </button>
          )}

          <div className="pt-2 text-center border-t border-slate-100">
            <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Official Verification & Security System
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
