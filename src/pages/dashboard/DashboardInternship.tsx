import React, { useEffect, useState } from 'react';
import { BookOpen, Calendar, Clock, CheckCircle2, Award, Sparkles, ArrowRight } from 'lucide-react';
import { Enrollment, PageRoute } from '../../types';
import { getActiveUser, fetchStudentEnrollments } from '../../lib/studentData';

interface DashboardInternshipProps {
  onNavigate: (route: PageRoute) => void;
}

export const DashboardInternship: React.FC<DashboardInternshipProps> = ({ onNavigate }) => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const user = await getActiveUser();
      if (!user) return;
      const { data } = await fetchStudentEnrollments(user.id);
      if (data) {
        setEnrollments(data);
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
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Enrolled Internships</h1>
        <p className="text-sm text-slate-600">Track your active enrollment, progress milestones, and internship schedule.</p>
      </div>

      {enrollments.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl mx-auto flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No active enrollments found</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">Explore our industry-backed internship catalog and enroll in a domain today.</p>
          <button
            onClick={() => onNavigate('internships')}
            className="py-2.5 px-6 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200"
          >
            Explore Internships
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {enrollments.map((enr) => (
            <div key={enr.id} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
                      {enr.domain}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                      {enr.status}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-50 text-purple-700">
                      Track: {enr.track}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 pt-2">{enr.internship_title}</h2>
                </div>
                <button
                  onClick={() => onNavigate('dashboard-tasks')}
                  className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 flex items-center gap-2 shrink-0"
                >
                  View Tasks <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl">
                <div>
                  <span className="text-xs text-slate-500 block">Duration</span>
                  <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <Clock className="w-4 h-4 text-indigo-600" /> {enr.duration}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Start Date</span>
                  <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-4 h-4 text-indigo-600" /> {enr.start_date}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Completion Target</span>
                  <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {enr.completion_date || 'Self-paced'}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Current Progress</span>
                  <span className="text-sm font-bold text-indigo-700 mt-0.5 block">{enr.progress}% Completed</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Milestone Progress</span>
                  <span>{enr.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-indigo-600 h-3 rounded-full transition-all duration-500" style={{ width: `${enr.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
