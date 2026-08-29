import React, { useEffect, useState } from 'react';
import { Award, ShieldCheck, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { Credential, PageRoute } from '../../types';
import { getActiveUser, fetchStudentCredentials } from '../../lib/studentData';

interface DashboardCredentialsProps {
  onNavigate: (route: PageRoute) => void;
}

export const DashboardCredentials: React.FC<DashboardCredentialsProps> = ({ onNavigate }) => {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const user = await getActiveUser();
      if (!user) return;
      const { data } = await fetchStudentCredentials(user.id);
      if (data) {
        setCredentials(data);
      }
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Verified Credentials & Badges</h1>
        <p className="text-sm text-slate-600">Your officially issued internship credentials secured on the SKILL SET GO registry.</p>
      </div>

      {credentials.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4">
          <Award className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">No credentials issued yet</h3>
          <p className="text-sm text-slate-500">Complete all internship tasks to earn your verified certificate and skills badge.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credentials.map((cred) => (
            <div key={cred.id} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-indigo-700">{cred.credential_id}</span>
                    <h3 className="text-xs text-slate-500">{cred.domain}</h3>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {cred.status}
                </span>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-900">{cred.internship_title}</h4>
                <p className="text-xs text-slate-500 mt-1">Grade: <strong className="text-slate-800">{cred.grade || 'Distinction'}</strong> {cred.final_score ? `• Score: ${cred.final_score}/100` : ''}</p>
              </div>

              {cred.skills_verified && cred.skills_verified.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {cred.skills_verified.map((skill, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Issued: {cred.issue_date}
                </span>
                <button
                  onClick={() => onNavigate('verify')}
                  className="py-2 px-4 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Verify Credential <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
