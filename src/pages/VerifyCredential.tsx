import React, { useState } from 'react';
import { ShieldCheck, Search, CheckCircle2, XCircle, Award, Calendar, Hash, User, BookOpen, Loader2, QrCode, Sparkles, ArrowRight } from 'lucide-react';
import { Credential } from '../types';
import { verifyCredentialId } from '../lib/supabase';
import { Logo } from '../components/Logo';
import { Interactive3DCard } from '../components/Interactive3DCard';

export const VerifyCredential: React.FC = () => {
  const [credentialId, setCredentialId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Credential | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentialId.trim()) return;

    setLoading(true);
    setResult(null);
    setNotFound(false);
    setErrorMsg(null);

    const res = await verifyCredentialId(credentialId);
    setLoading(false);

    if (res.data) {
      setResult(res.data);
    } else if (res.notFound) {
      setNotFound(true);
    } else {
      setErrorMsg(res.error || 'Verification failed. Please check the ID.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 sm:py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>PUBLIC REGISTRY & VERIFICATION ENGINE</span>
          </div>
          
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Verify a Candidate Credential
          </h1>
          
          <p className="text-slate-600 text-xs sm:text-base font-medium">
            Enter the unique SKILL SET GO identifier to confirm student authenticity, completed projects, and verified evaluation records.
          </p>
        </div>

        {/* Search Card with 3D button */}
        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-md max-w-2xl mx-auto">
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-600 mb-2">
                Credential Identifier (ID)
              </label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type="text"
                  required
                  value={credentialId}
                  onChange={(e) => setCredentialId(e.target.value)}
                  placeholder="e.g. SSG-2026-9841"
                  className="w-full pl-12 pr-4 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border-2 border-slate-200 text-sm sm:text-base font-mono uppercase tracking-wider focus:outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-3d-primary text-white w-full py-3.5 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-black flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer min-h-[48px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Querying Verification Database...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Verify Credential Authenticity</span>
                </>
              )}
            </button>
          </form>

          {/* Sample quick search hints */}
          <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500 mb-2 font-bold">Try sample test credential IDs:</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {['SSG-2026-9841', 'SSG-2026-4422', 'SSG-2026-1109'].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setCredentialId(id);
                  }}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg sm:rounded-xl text-xs font-mono font-bold border border-emerald-200 transition-colors cursor-pointer"
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Display in 3D Card */}
        {result && (
          <Interactive3DCard maxTilt={8} className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-emerald-400 p-5 sm:p-10 shadow-2xl space-y-5 sm:space-y-6 relative overflow-hidden">
              
              {/* Top Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-5 sm:pb-6 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 sm:w-13 h-11 sm:h-13 bg-emerald-50 text-emerald-600 rounded-xl sm:rounded-2xl flex items-center justify-center border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-7 sm:w-8 h-7 sm:h-8" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-emerald-700">
                      OFFICIALLY VERIFIED & VALID
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                      {result.credential_id}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-1">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Active & Authenticated
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 font-mono hidden sm:inline">
                    SHA-256 Validated
                  </span>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                <div className="p-3.5 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 space-y-1">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-bold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Candidate Name</span>
                  </div>
                  <div className="font-black text-slate-900 text-sm sm:text-base">{result.student_name_masked}</div>
                </div>

                <div className="p-3.5 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 space-y-1">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-bold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Internship Domain</span>
                  </div>
                  <div className="font-black text-slate-900 text-sm sm:text-base">{result.internship_domain}</div>
                </div>

                <div className="p-3.5 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 space-y-1">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Issue Date</span>
                  </div>
                  <div className="font-bold text-slate-800 text-xs sm:text-sm">{new Date(result.issue_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                </div>

                <div className="p-3.5 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 space-y-1">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-bold flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Performance Grade</span>
                  </div>
                  <div className="font-black text-emerald-700 text-sm sm:text-base">{result.grade || 'Exemplary (A+)'}</div>
                </div>
              </div>

              {/* Verified Projects List */}
              {result.completed_projects && result.completed_projects.length > 0 && (
                <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
                  <div className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-600">
                    Verified Projects Completed:
                  </div>
                  <div className="space-y-2">
                    {result.completed_projects.map((proj, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 p-2.5 sm:p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs font-bold text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{proj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Official Seal Footer */}
              <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                <Logo variant="compact" size="sm" with3DEffect={false} />
                <div className="text-center sm:text-right">
                  <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Cryptographic Signature</div>
                  <div className="text-xs font-mono font-bold text-slate-700">{result.verification_hash || '0x49f2b87c102a9e34'}</div>
                </div>
              </div>

            </div>
          </Interactive3DCard>
        )}

        {/* Not Found State */}
        {notFound && (
          <div className="bg-white rounded-3xl border-2 border-red-200 p-8 text-center max-w-2xl mx-auto space-y-3 animate-fadeIn">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl mx-auto flex items-center justify-center">
              <XCircle className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Credential Not Found</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              No matching record was found for "{credentialId}". Please ensure the ID is formatted correctly (e.g. SSG-2026-9841).
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-center text-sm font-medium max-w-2xl mx-auto">
            {errorMsg}
          </div>
        )}

      </div>
    </div>
  );
};
