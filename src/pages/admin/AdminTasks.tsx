import React, { useEffect, useState } from 'react';
import { CheckSquare, Plus, Edit, Trash2, CheckCircle2, XCircle, ArrowLeft, X } from 'lucide-react';
import { InternshipTask, Internship, PageRoute } from '../../types';
import { fetchAllInternships } from '../../lib/adminData';
import { fetchInternshipTasks } from '../../lib/studentData';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

interface AdminTasksProps {
  internshipId?: string;
  onNavigate: (route: PageRoute) => void;
}

export const AdminTasks: React.FC<AdminTasksProps> = ({ internshipId: initialInternshipId, onNavigate }) => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [selectedInternshipId, setSelectedInternshipId] = useState<string>(initialInternshipId || '1');
  const [tasks, setTasks] = useState<InternshipTask[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingTask, setEditingTask] = useState<Partial<InternshipTask> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const iRes = await fetchAllInternships();
      setInternships(iRes);
      if (!selectedInternshipId && iRes.length > 0) {
        setSelectedInternshipId(iRes[0].id);
      }
      if (selectedInternshipId) {
        const tRes = await fetchInternshipTasks(selectedInternshipId);
        if (tRes.data) setTasks(tRes.data);
      }
      setLoading(false);
    }
    load();
  }, [selectedInternshipId]);

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;

    const newTask: InternshipTask = {
      id: editingTask.id || 'task-' + Math.random().toString(36).substring(2, 9),
      internship_id: selectedInternshipId,
      week: editingTask.week || 'Week 1',
      title: editingTask.title || '',
      description: editingTask.description || '',
      is_published: editingTask.is_published ?? true
    };

    if (isSupabaseConfigured && supabase) {
      await supabase.from('tasks').upsert([newTask]);
    } else {
      const mockKey = `ssg_mock_tasks_${selectedInternshipId}`;
      const existing = tasks.filter(t => t.id !== newTask.id);
      const updated = [...existing, newTask];
      localStorage.setItem(mockKey, JSON.stringify(updated));
    }

    setTasks(prev => {
      const idx = prev.findIndex(t => t.id === newTask.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newTask;
        return copy;
      }
      return [...prev, newTask];
    });

    setSuccessMsg('Task saved successfully!');
    setEditingTask(null);
    setIsCreating(false);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    if (isSupabaseConfigured && supabase) {
      await supabase.from('tasks').delete().eq('id', taskId);
    }
    setTasks(prev => prev.filter(t => t.id !== taskId));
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
          <h1 className="text-2xl font-bold text-white tracking-tight">Curriculum Tasks Manager</h1>
          <p className="text-sm text-slate-400">Configure weekly projects, instructions, and scoring criteria for internships.</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedInternshipId}
            onChange={(e) => setSelectedInternshipId(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {internships.map(i => (
              <option key={i.id} value={i.id}>{i.title}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setIsCreating(true);
              setEditingTask({
                week: 'Week 1',
                title: '',
                description: '',
                is_published: true
              });
            }}
            className="py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-900/50 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Task
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium">
          {successMsg}
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
            <CheckSquare className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No tasks configured for this internship</h3>
            <p className="text-sm text-slate-500">Click 'Add Task' above to create weekly milestones.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {task.week}
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                    task.is_published ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {task.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{task.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{task.description}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => {
                    setEditingTask(task);
                    setIsCreating(false);
                  }}
                  className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="p-2.5 rounded-xl bg-red-950/30 text-red-400 hover:bg-red-950 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit / Create Task Modal */}
      {(editingTask || isCreating) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => { setEditingTask(null); setIsCreating(false); }}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white">{isCreating ? 'Create Task' : 'Edit Task'}</h2>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Week</label>
                  <input
                    type="text"
                    required
                    value={editingTask?.week || 'Week 1'}
                    onChange={(e) => setEditingTask(prev => prev ? ({ ...prev, week: e.target.value }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Status</label>
                  <select
                    value={editingTask?.is_published ? 'true' : 'false'}
                    onChange={(e) => setEditingTask(prev => prev ? ({ ...prev, is_published: e.target.value === 'true' }) : null)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="true">Published</option>
                    <option value="false">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={editingTask?.title || ''}
                  onChange={(e) => setEditingTask(prev => prev ? ({ ...prev, title: e.target.value }) : null)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Instructions & Description</label>
                <textarea
                  rows={4}
                  required
                  value={editingTask?.description || ''}
                  onChange={(e) => setEditingTask(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => { setEditingTask(null); setIsCreating(false); }}
                  className="flex-1 py-3 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-sm font-semibold shadow-lg shadow-indigo-900/50 transition-colors"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
