import React, { useEffect, useState } from 'react';
import { Award, ShieldCheck, ShieldAlert, Plus, ExternalLink, CheckCircle2, X } from 'lucide-react';
import { Credential, PageRoute } from '../../types';
import { fetchAllCredentials, generateCredential, revokeCredential, fetchAllStudents, fetchAllEnrollments } from '../../lib/adminData';

interface AdminCredentialsProps {
  onNavigate: (route: PageRoute) => void;
}

export const AdminCredentials: React.FC<AdminCredentialsProps> = ({ onNavigate }) => {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedInternshipTitle, setSelectedInternshipTitle] = useState('Full Stack Web Development Internship');
  const [selectedDomain, setSelectedDomain] = useState('Software Engineering');
  const [selectedGrade, setSelectedGrade] = useState('Grade A+ (Distinction)');
  const [finalScore, setFinalScore] = useState(95);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const c = await fetchAllCredentials();
      const s = await fetchAllStudents();
      const e = await fetchAllEnrollments();
      setCredentials(c);
      setStudents(s);
      setEnrollments(e);
      if (s.length > 0) setSelectedStudentId(s[0].id);
      setLoading(false);
    }
    load();
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === selectedStudentId);
    if (!st) return;

    const { credential, error } = await generateCredential({
      student_id: st.id,
      student_name: st.full_name,
      internship_title: selectedInternshipTitle,
      domain: selectedDomain,
      grade: selectedGrade,
      final_score: finalScore,
      skills_verified: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS']
    });

    if (!error && credential) {
      setSuccessMsg(`Successfully generated verified credential: ${credential.credential_id}`);
      const updated = await fetchAllCredentials();
      setCredentials(updated);
      setIsModalOpen(false);
      setTimeout(() => setSuccessMsg(null), 4000);
    }
  };

  const handleRevoke = async (id: string) => {
    if (!confirm('Are you sure you want to revoke this credential?')) return;
    await revokeCredential(id);
    const updated = await fetchAllCredentials();
    setCredentials(updated);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Verified Credentials & Badges ({credentials.length})</h1>
          <p className="text-sm text-slate-400">Issue tamper-proof certificates with unique cryptographic verification codes.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-900/50 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Issue New Credential
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium">
          {successMsg}
        </div>
      )}

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {credentials.map((cred) => (
          <div key={cred.id} className="bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-indigo-400 font-mono">{cred.credential_id}</span>
                    <h4 className="text-xs text-slate-400">{cred.domain}</h4>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                  cred.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {cred.status}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{cred.internship_title}</h3>
                <p className="text-xs text-slate-400 mt-1">Issued to: <strong className="text-slate-200">{cred.student_name_masked || 'Verified Student'}</strong> • Grade: <strong className="text-emerald-400">{cred.grade}</strong></p>
              </div>

              {cred.skills_verified && (
                <div className="flex flex-wrap gap-1.5">
                  {cred.skills_verified.map((s, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">{cred.issue_date}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('verify')}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Verify <ExternalLink className="w-3 h-3" />
                </button>
                {cred.status === 'active' && (
                  <button
                    onClick={() => handleRevoke(cred.id)}
                    className="px-3 py-1.5 rounded-xl bg-red-950/30 text-red-400 hover:bg-red-950 text-xs font-semibold transition-colors"
                  >
                    Revoke
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generate Credential Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white">Issue Verified Credential</h2>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Select Student</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.full_name} ({s.email})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Internship Title</label>
                <input
                  type="text"
                  required
                  value={selectedInternshipTitle}
                  onChange={(e) => setSelectedInternshipTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Domain</label>
                  <input
                    type="text"
                    required
                    value={selectedDomain}
                    onChange={(e) => setSelectedDomain(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Final Score (/100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={finalScore}
                    onChange={(e) => setFinalScore(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Grade / Distinction</label>
                <input
                  type="text"
                  required
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-sm font-semibold shadow-lg shadow-indigo-950/50 transition-colors"
                >
                  Generate & Issue ID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
