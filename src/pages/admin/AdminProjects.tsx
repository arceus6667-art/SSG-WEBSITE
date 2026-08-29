import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Edit2, Trash2, CheckCircle2, Shield, Layers, FileText, Clock } from 'lucide-react';
import { MajorProject } from '../../types';
import { getMajorProjectsForDomain } from '../../lib/projectData';

interface AdminProjectsProps {
  onNavigate: (route: string) => void;
}

export const AdminProjects: React.FC<AdminProjectsProps> = ({ onNavigate }) => {
  const [selectedDomain, setSelectedDomain] = useState('web-development');
  const [projects, setProjects] = useState<MajorProject[]>([]);
  const [editingProject, setEditingProject] = useState<MajorProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [description, setDescription] = useState('');
  const [expectedOutcome, setExpectedOutcome] = useState('');
  const [techs, setTechs] = useState('React, Node.js, PostgreSQL');
  const [deliverables, setDeliverables] = useState('GitHub Repo, Vercel Link, LinkedIn Post');
  const [effort, setEffort] = useState('15-20 hours');

  useEffect(() => {
    loadDomainProjects(selectedDomain);
  }, [selectedDomain]);

  const loadDomainProjects = (dom: string) => {
    const list = getMajorProjectsForDomain(dom);
    setProjects(list);
  };

  const handleOpenAdd = () => {
    setEditingProject(null);
    setTitle('');
    setDescription('');
    setExpectedOutcome('');
    setTechs('React, TypeScript, Node.js');
    setDeliverables('GitHub repository, Deployed live URL, LinkedIn showcase post');
    setEffort('15-20 hours');
    setDifficulty('Intermediate');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proj: MajorProject) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setDescription(proj.description);
    setExpectedOutcome(proj.expected_outcome);
    setTechs(proj.suggested_technologies.join(', '));
    setDeliverables(proj.required_deliverables.join(', '));
    setEffort(proj.estimated_effort);
    setDifficulty(proj.difficulty);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      id: editingProject ? editingProject.id : 'proj-' + Math.random().toString(36).substring(2, 9),
      internship_id: editingProject ? editingProject.internship_id : '1',
      title,
      description,
      difficulty,
      expected_outcome: expectedOutcome,
      suggested_technologies: techs.split(',').map(t => t.trim()),
      required_deliverables: deliverables.split(',').map(d => d.trim()),
      estimated_effort: effort
    };

    if (editingProject) {
      setProjects(projects.map(p => p.id === updated.id ? updated : p));
      setSuccessMsg('Major project successfully updated.');
    } else {
      setProjects([updated, ...projects]);
      setSuccessMsg('New major project successfully created.');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this project?')) {
      setProjects(projects.filter(p => p.id !== id));
      setSuccessMsg('Project removed successfully.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800">
            Admin Project Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">Domain Major Projects & Deliverables</h1>
          <p className="text-sm text-slate-400">Manage the 10 official major projects per domain and custom project approval options.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-900/40"
        >
          <Plus className="w-4 h-4" /> Add Major Project
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-sm rounded-2xl font-medium flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-400 hover:text-emerald-200">×</button>
        </div>
      )}

      {/* Domain Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'web-development', label: 'Web Development' },
          { key: 'artificial-intelligence', label: 'Artificial Intelligence & ML' },
          { key: 'data-science', label: 'Data Science & Analytics' },
          { key: 'cloud-devops', label: 'Cloud & DevOps' },
        ].map(dom => (
          <button
            key={dom.key}
            onClick={() => setSelectedDomain(dom.key)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedDomain === dom.key
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {dom.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj, idx) => (
          <div key={proj.id} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 text-indigo-400 border border-slate-800">
                  Project #{idx + 1} • {proj.difficulty}
                </span>
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" /> {proj.estimated_effort}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{proj.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{proj.description}</p>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Suggested Technologies:</span>
                <div className="flex flex-wrap gap-1.5">
                  {proj.suggested_technologies.map((t, i) => (
                    <span key={i} className="text-xs px-2.5 py-0.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Required Deliverables:</span>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5">
                  {proj.required_deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800">
                Active in Catalog
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(proj)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                  title="Edit Project"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(proj.id)}
                  className="p-2 rounded-xl bg-red-950/60 text-red-400 hover:bg-red-900/60 transition-colors"
                  title="Remove Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">{editingProject ? 'Edit Major Project' : 'Create New Major Project'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white text-xl font-bold">×</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-955 border border-slate-800 text-sm text-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Difficulty *</label>
                  <select
                    value={difficulty}
                    onChange={e => setDifficulty(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Estimated Effort *</label>
                  <input
                    type="text"
                    required
                    value={effort}
                    onChange={e => setEffort(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Expected Outcome *</label>
                <input
                  type="text"
                  required
                  value={expectedOutcome}
                  onChange={e => setExpectedOutcome(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Suggested Technologies (Comma separated) *</label>
                <input
                  type="text"
                  required
                  value={techs}
                  onChange={e => setTechs(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Required Deliverables (Comma separated) *</label>
                <input
                  type="text"
                  required
                  value={deliverables}
                  onChange={e => setDeliverables(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 shadow-md shadow-indigo-900"
                >
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
