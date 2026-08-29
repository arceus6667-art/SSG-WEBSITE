import React, { useState, useEffect } from 'react';
import { Calendar, Users, Award, Plus, Layers, CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import { Cohort, InternshipTemplate, getStoredCohorts, saveStoredCohorts, getStoredTemplates, logNotificationEvent } from '../../lib/adminData';

interface AdminCohortsProps {
  onNavigate: (route: string) => void;
}

export const AdminCohorts: React.FC<AdminCohortsProps> = ({ onNavigate }) => {
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [templates, setTemplates] = useState<InternshipTemplate[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // New cohort form state
  const [cohortName, setCohortName] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [startDate, setStartDate] = useState('2026-09-01');
  const [endDate, setEndDate] = useState('2026-09-30');
  const [enrollmentDeadline, setEnrollmentDeadline] = useState('2026-08-31');

  useEffect(() => {
    const cList = getStoredCohorts();
    const tList = getStoredTemplates();
    setCohorts(cList);
    setTemplates(tList);
    if (tList.length > 0) {
      setSelectedTemplateId(tList[0].id);
    }
  }, []);

  const handleCreateCohort = (e: React.FormEvent) => {
    e.preventDefault();
    const tmpl = templates.find(t => t.id === selectedTemplateId);
    if (!tmpl) return;

    const newCohort: Cohort = {
      id: 'coh-' + Math.random().toString(36).substring(2, 9),
      name: cohortName,
      internship_template_id: tmpl.id,
      internship_title: tmpl.title,
      start_date: startDate,
      end_date: endDate,
      enrollment_deadline: enrollmentDeadline,
      status: 'Open',
      total_students: 0,
      free_students: 0,
      verified_students: 0,
      completion_rate: 0,
      average_score: 0,
      projects_submitted: 0,
      credentials_issued: 0,
      created_at: new Date().toISOString()
    };

    const updated = [newCohort, ...cohorts];
    saveStoredCohorts(updated);
    setCohorts(updated);
    setShowModal(false);
    setCohortName('');
    setSuccessMsg(`Successfully created cohort "${cohortName}" from template "${tmpl.title}".`);
    logNotificationEvent('COHORT', 'New Cohort Created', `Cohort ${cohortName} created from template ${tmpl.title}`);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800">
            Cohort Management & Templates
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">Internship Cohorts & Templates</h1>
          <p className="text-sm text-slate-400">Create cohorts from reusable internship templates, manage schedules, and track cohort metrics.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-3 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-900/40"
        >
          <Plus className="w-4 h-4" /> Create Cohort From Template
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-sm rounded-2xl font-medium flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-400 hover:text-emerald-200">×</button>
        </div>
      )}

      {/* Templates Overview */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" /> Reusable Internship Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templates.map(tmpl => (
            <div key={tmpl.id} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 uppercase tracking-wider">
                {tmpl.domain}
              </span>
              <h3 className="text-lg font-bold text-white">{tmpl.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{tmpl.description}</p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-300">
                <div className="flex justify-between"><span className="text-slate-500">Duration:</span> <span className="font-semibold">{tmpl.duration}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Fee:</span> <span className="font-semibold">{tmpl.fee}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Min Projects:</span> <span className="font-semibold">{tmpl.min_projects} Required</span></div>
              </div>
              <button
                onClick={() => {
                  setSelectedTemplateId(tmpl.id);
                  setCohortName(`${tmpl.domain} — Batch Sep 2026`);
                  setShowModal(true);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-indigo-400 text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                Create Cohort From Template <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Active Cohorts List */}
      <div className="space-y-4 pt-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-400" /> Active & Upcoming Cohorts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cohorts.map(coh => (
            <div key={coh.id} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  coh.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                  coh.status === 'Open' ? 'bg-blue-950 text-blue-300 border border-blue-800' : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}>
                  Status: {coh.status}
                </span>
                <span className="text-xs font-semibold text-slate-400">{coh.start_date} to {coh.end_date}</span>
              </div>

              <h3 className="text-xl font-bold text-white">{coh.name}</h3>
              <p className="text-xs text-indigo-400 font-semibold">{coh.internship_title}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 block font-medium">Students</span>
                  <span className="text-lg font-bold text-white">{coh.total_students}</span>
                </div>
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 block font-medium">Verified</span>
                  <span className="text-lg font-bold text-emerald-400">{coh.verified_students}</span>
                </div>
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 block font-medium">Completion</span>
                  <span className="text-lg font-bold text-indigo-400">{coh.completion_rate}%</span>
                </div>
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 block font-medium">Credentials</span>
                  <span className="text-lg font-bold text-amber-400">{coh.credentials_issued}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CREATE COHORT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Create Cohort From Template</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white text-xl font-bold">×</button>
            </div>

            <form onSubmit={handleCreateCohort} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Select Internship Template *</label>
                <select
                  value={selectedTemplateId}
                  onChange={e => setSelectedTemplateId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                >
                  {templates.map(t => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Cohort Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Batch September 2026 — Web Dev"
                  value={cohortName}
                  onChange={e => setCohortName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Enrollment Deadline *</label>
                <input
                  type="date"
                  required
                  value={enrollmentDeadline}
                  onChange={e => setEnrollmentDeadline(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 shadow-md shadow-indigo-900"
                >
                  Launch Cohort
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
