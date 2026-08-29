import React, { useEffect, useState } from 'react';
import { 
  Users, 
  BookOpen, 
  ClipboardList, 
  CreditCard, 
  FileCheck, 
  Award, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { PageRoute } from '../../types';
import { fetchAdminStats, fetchAllPayments, fetchAllEnrollments, fetchAllSubmissions } from '../../lib/adminData';

interface AdminDashboardProps {
  onNavigate: (route: PageRoute) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState<any>(null);
  const [recentPayments, setRecentPayments] = useState<any[]>([]);
  const [recentSubmissions, setRecentSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const s = await fetchAdminStats();
      const p = await fetchAllPayments();
      const sub = await fetchAllSubmissions();
      setStats(s);
      setRecentPayments(p.slice(0, 5));
      setRecentSubmissions(sub.slice(0, 5));
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const formatCurrency = (amt: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt) || `₹${amt}`;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
            <ShieldAlert className="w-3.5 h-3.5" /> Admin Control Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Platform Operations Overview</h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Monitor student enrollments, verify manual payments, evaluate project task submissions, and issue credentials.
          </p>
        </div>
        <div className="bg-indigo-600/20 border border-indigo-500/30 p-4 rounded-2xl flex items-center gap-4">
          <div>
            <span className="text-xs text-indigo-300 uppercase tracking-wider block font-semibold">Total Revenue</span>
            <span className="text-2xl font-bold text-white">₹{stats.revenue.toLocaleString()}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => onNavigate('admin-students')}
          className="bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Registered</span>
          </div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Total Students</span>
          <h3 className="text-2xl font-bold text-white mt-1">{stats.totalStudents}</h3>
        </div>

        <div 
          onClick={() => onNavigate('admin-enrollments')}
          className="bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ClipboardList className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stats.activeEnrollments} Active</span>
          </div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Active Enrollments</span>
          <h3 className="text-2xl font-bold text-white mt-1">{stats.activeEnrollments}</h3>
        </div>

        <div 
          onClick={() => onNavigate('admin-payments')}
          className="bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">{stats.pendingPayments} Pending</span>
          </div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Pending Payments</span>
          <h3 className="text-2xl font-bold text-white mt-1">{stats.pendingPayments}</h3>
        </div>

        <div 
          onClick={() => onNavigate('admin-submissions')}
          className="bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">{stats.pendingSubmissions} Queue</span>
          </div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Pending Submissions</span>
          <h3 className="text-2xl font-bold text-white mt-1">{stats.pendingSubmissions}</h3>
        </div>
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800">
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Free Track</span>
          <h4 className="text-xl font-bold text-white mt-1">{stats.freeEnrollments}</h4>
        </div>
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Verified Track</span>
          <h4 className="text-xl font-bold text-indigo-400 mt-1">{stats.verifiedEnrollments}</h4>
        </div>
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Completed</span>
          <h4 className="text-xl font-bold text-emerald-400 mt-1">{stats.completedInternships}</h4>
        </div>
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Credentials Issued</span>
          <h4 className="text-xl font-bold text-purple-400 mt-1">{stats.credentialsIssued}</h4>
        </div>
      </div>

      {/* Recent Activity Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Payments Table Preview */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-amber-400" /> Recent Payment Verification
            </h3>
            <button
              onClick={() => onNavigate('admin-payments')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentPayments.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{p.student_name}</h4>
                  <p className="text-xs text-slate-400">{p.internship_title}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-indigo-400">₹{p.amount}</span>
                  <span className={`block text-xs font-semibold px-2 py-0.5 rounded-full capitalize mt-1 ${
                    p.payment_status === 'verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {p.payment_status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Submissions Preview */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-purple-400" /> Recent Submissions
            </h3>
            <button
              onClick={() => onNavigate('admin-submissions')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentSubmissions.map((sub) => (
              <div key={sub.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-indigo-400">Task Submission</span>
                  <a href={sub.submission_url} target="_blank" rel="noreferrer" className="text-sm font-bold text-white hover:underline block truncate max-w-xs">
                    {sub.submission_url}
                  </a>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                  sub.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {sub.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
