import React, { useEffect, useState } from 'react';
import { BookOpen, Plus, Edit, CheckCircle2, XCircle, DollarSign, Clock, CheckSquare, Sparkles, X } from 'lucide-react';
import { Internship, PageRoute } from '../../types';
import { fetchAllInternships, saveInternship } from '../../lib/adminData';

interface AdminInternshipsProps {
  onNavigate: (route: PageRoute, slugOrId?: string) => void;
}

export const AdminInternships: React.FC<AdminInternshipsProps> = ({ onNavigate }) => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingInternship, setEditingInternship] = useState<Internship | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchAllInternships();
      setInternships(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInternship) return;
    const { error } = await saveInternship(editingInternship);
    if (!error) {
      setSuccessMsg('Internship saved successfully!');
      const updated = await fetchAllInternships();
      setInternships(updated);
      setEditingInternship(null);
      setIsCreating(false);
      setTimeout(() => setSuccessMsg(null), 3500);
    }
  };

  const handleToggleActive = async (internship: Internship) => {
    const updated = { ...internship, is_active: !internship.is_active };
    await saveInternship(updated);
    const all = await fetchAllInternships();
    setInternships(all);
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
          <h1 className="text-2xl font-bold text-white tracking-tight">Internship Catalog ({internships.length})</h1>
          <p className="text-sm text-slate-400">Create and manage internship programs, pricing tiers, eligibility, and curriculum tracks.</p>
        </div>
        <button
          onClick={() => {
            setIsCreating(true);
            setEditingInternship({
              id: 'int-' + Math.random().toString(36).substring(2, 9),
              title: '',
              slug: '',
              domain: 'Software Engineering',
              duration: '8 Weeks',
              mode: 'Online / Remote',
              project_count: 4,
              fee: '4999',
              free_available: true,
              verified_available: true,
              description: '',
              eligibility: 'Open to all students',
              skills: ['React', 'TypeScript'],
              pricing: { free: '₹0', verified: '₹4,999' },
              what_you_will_build: ['Production SaaS App'],
              how_it_works: ['Weekly Tasks', 'Mentor Review'],
              is_active: true
            });
          }}
          className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-900/50 flex items-center justify-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Create New Internship
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium">
          {successMsg}
        </div>
      )}

      {/* Internships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {internships.map((int) => (
          <div key={int.id} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {int.domain}
                </span>
                <button
                  onClick={() => handleToggleActive(int)}
                  className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 ${
                    int.is_active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {int.is_active ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                  {int.is_active ? 'Active' : 'Inactive'}
                </button>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{int.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{int.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 text-xs">
                <div>
                  <span className="text-slate-500 block">Duration</span>
                  <span className="font-bold text-white">{int.duration}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Verified Fee</span>
                  <span className="font-bold text-indigo-400">₹{int.fee}</span>
                </div>
              </div>

              {int.skills && int.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {int.skills.map((skill, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setEditingInternship(int);
                  setIsCreating(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit className="w-3.5 h-3.5" /> Edit Program
              </button>
              <button
                onClick={() => onNavigate('admin-tasks', int.id)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-indigo-500/30"
              >
                <CheckSquare className="w-3.5 h-3.5" /> Manage Tasks
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {(editingInternship || isCreating) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => { setEditingInternship(null); setIsCreating(false); }}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white">
              {isCreating ? 'Create New Internship Program' : 'Edit Internship Program'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingInternship?.title || ''}
                  onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') }) : null)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Domain</label>
                  <input
                    type="text"
                    required
                    value={editingInternship?.domain || ''}
                    onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, domain: e.target.value }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Duration</label>
                  <input
                    type="text"
                    required
                    value={editingInternship?.duration || ''}
                    onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, duration: e.target.value }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Fee (₹)</label>
                  <input
                    type="text"
                    required
                    value={editingInternship?.fee || ''}
                    onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, fee: e.target.value, pricing: { free: '₹0', verified: `₹${e.target.value}` } }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Eligibility</label>
                  <input
                    type="text"
                    required
                    value={editingInternship?.eligibility || ''}
                    onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, eligibility: e.target.value }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editingInternship?.description || ''}
                  onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={editingInternship?.skills?.join(', ') || ''}
                  onChange={(e) => setEditingInternship(prev => prev ? ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }) : null)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => { setEditingInternship(null); setIsCreating(false); }}
                  className="flex-1 py-3 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-sm font-semibold shadow-lg shadow-indigo-900/50 transition-colors"
                >
                  Save Internship
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
