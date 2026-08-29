import React, { useEffect, useState } from 'react';
import { Users, Search, Mail, Building, Calendar, Award, ExternalLink, X, ShieldCheck } from 'lucide-react';
import { StudentProfile, Enrollment } from '../../types';
import { fetchAllStudents, fetchAllEnrollments } from '../../lib/adminData';

export const AdminStudents: React.FC = () => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const s = await fetchAllStudents();
      const e = await fetchAllEnrollments();
      setStudents(s);
      setEnrollments(e);
      setLoading(false);
    }
    load();
  }, []);

  const filteredStudents = students.filter(st => 
    st.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    st.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    st.college?.toLowerCase().includes(searchQuery.toLowerCase())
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
          <h1 className="text-2xl font-bold text-white tracking-tight">Registered Students ({students.length})</h1>
          <p className="text-sm text-slate-400">View student profiles, academic details, and enrollment histories.</p>
        </div>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, college..."
            className="w-full sm:w-80 pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="p-4">Student Name</th>
                <th className="p-4">College / Degree</th>
                <th className="p-4">Academic Year</th>
                <th className="p-4">Enrollments</th>
                <th className="p-4">Joined Date</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">No students found matching your search.</td>
                </tr>
              ) : (
                filteredStudents.map((st) => {
                  const studentEnrollments = enrollments.filter(e => e.student_id === st.id);
                  return (
                    <tr 
                      key={st.id}
                      onClick={() => setSelectedStudent(st)}
                      className="hover:bg-slate-900/60 transition-colors cursor-pointer"
                    >
                      <td className="p-4">
                        <div className="font-bold text-white">{st.full_name}</div>
                        <div className="text-xs text-slate-400">{st.email}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-slate-200">{st.college || 'Not specified'}</div>
                        <div className="text-xs text-slate-400">{st.degree} {st.branch ? `• ${st.branch}` : ''}</div>
                      </td>
                      <td className="p-4 text-slate-300">
                        {st.academic_year || 'N/A'}
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-semibold text-xs">
                          {studentEnrollments.length} Active
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 text-xs">
                        {st.created_at ? new Date(st.created_at).toLocaleDateString() : 'August 2026'}
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-colors">
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setSelectedStudent(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                {selectedStudent.full_name?.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{selectedStudent.full_name}</h2>
                <p className="text-sm text-indigo-400">{selectedStudent.email}</p>
                {selectedStudent.role === 'admin' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Admin User
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 text-sm">
              <div>
                <span className="text-xs text-slate-400 block">College</span>
                <span className="font-semibold text-white">{selectedStudent.college || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Degree & Branch</span>
                <span className="font-semibold text-white">{selectedStudent.degree || 'N/A'} {selectedStudent.branch ? `(${selectedStudent.branch})` : ''}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Academic Year</span>
                <span className="font-semibold text-white">{selectedStudent.academic_year || 'N/A'}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Phone</span>
                <span className="font-semibold text-white">{selectedStudent.phone || 'Not provided'}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-200">Enrolled Internships</h3>
              {enrollments.filter(e => e.student_id === selectedStudent.id).length === 0 ? (
                <p className="text-xs text-slate-500">No active enrollments for this student.</p>
              ) : (
                enrollments.filter(e => e.student_id === selectedStudent.id).map(enr => (
                  <div key={enr.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-sm">
                    <div>
                      <div className="font-bold text-white">{enr.internship_title}</div>
                      <div className="text-xs text-slate-400">Track: {enr.track} • Progress: {enr.progress}%</div>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-emerald-500/10 text-emerald-400">{enr.status}</span>
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-800">
              {selectedStudent.github_url && (
                <a href={selectedStudent.github_url} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-semibold text-center flex items-center justify-center gap-1.5">
                  GitHub Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {selectedStudent.linkedin_url && (
                <a href={selectedStudent.linkedin_url} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-semibold text-center flex items-center justify-center gap-1.5">
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
