import React, { useEffect, useState } from 'react';
import { ClipboardList, CheckCircle2, Clock, Check, XCircle, Search } from 'lucide-react';
import { Enrollment, PageRoute } from '../../types';
import { fetchAllEnrollments } from '../../lib/adminData';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export const AdminEnrollments: React.FC = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchAllEnrollments();
      setEnrollments(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleUpdateStatus = async (enrId: string, status: 'Active' | 'Completed' | 'Pending Payment') => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('enrollments').update({ status }).eq('id', enrId);
    }
    setEnrollments(prev => prev.map(e => e.id === enrId ? { ...e, status } : e));
  };

  const filtered = enrollments.filter(e => 
    e.internship_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.domain?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold text-white tracking-tight">Student Enrollments ({enrollments.length})</h1>
          <p className="text-sm text-slate-400">Manage student enrollment tracks, progress percentages, and status workflows.</p>
        </div>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search enrollments..."
            className="w-full sm:w-80 pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="p-4">Internship Program</th>
                <th className="p-4">Track</th>
                <th className="p-4">Progress</th>
                <th className="p-4">Start Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">No enrollments found.</td>
                </tr>
              ) : (
                filtered.map((enr) => (
                  <tr key={enr.id} className="hover:bg-slate-900/60 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white">{enr.internship_title}</div>
                      <div className="text-xs text-slate-400">{enr.domain} • {enr.duration}</div>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                        enr.track === 'Verified' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-slate-800 text-slate-300'
                      }`}>
                        {enr.track}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${enr.progress}%` }} />
                        </div>
                        <span className="text-xs font-bold text-slate-300">{enr.progress}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-400 text-xs">{enr.start_date}</td>
                    <td className="p-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        enr.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        enr.status === 'Completed' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {enr.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {enr.status !== 'Active' && (
                          <button
                            onClick={() => handleUpdateStatus(enr.id, 'Active')}
                            title="Activate"
                            className="p-2 rounded-lg bg-emerald-950/30 text-emerald-400 hover:bg-emerald-900/50"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {enr.status !== 'Completed' && (
                          <button
                            onClick={() => handleUpdateStatus(enr.id, 'Completed')}
                            title="Mark Completed"
                            className="p-2 rounded-lg bg-purple-950/30 text-purple-400 hover:bg-purple-900/50"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        {enr.status !== 'Pending Payment' && (
                          <button
                            onClick={() => handleUpdateStatus(enr.id, 'Pending Payment')}
                            title="Set Pending Payment"
                            className="p-2 rounded-lg bg-amber-950/30 text-amber-400 hover:bg-amber-900/50"
                          >
                            <Clock className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
