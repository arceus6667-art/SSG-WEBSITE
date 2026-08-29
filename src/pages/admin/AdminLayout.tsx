import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CheckSquare, 
  ClipboardList, 
  CreditCard, 
  FileCheck, 
  Award, 
  Settings,
  LogOut, 
  Sparkles, 
  Menu, 
  X, 
  ShieldAlert,
  ArrowLeft
} from 'lucide-react';
import { PageRoute } from '../../types';
import { signOutStudent } from '../../lib/studentData';

interface AdminLayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, slugOrId?: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', route: 'admin' as PageRoute, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Students', route: 'admin-students' as PageRoute, icon: <Users className="w-5 h-5" /> },
    { label: 'Internships', route: 'admin-internships' as PageRoute, icon: <BookOpen className="w-5 h-5" /> },
    { label: 'Cohorts', route: 'admin-cohorts' as PageRoute, icon: <Sparkles className="w-5 h-5" /> },
    { label: 'Projects', route: 'admin-projects' as PageRoute, icon: <Award className="w-5 h-5" /> },
    { label: 'Tasks', route: 'admin-tasks' as PageRoute, icon: <CheckSquare className="w-5 h-5" /> },
    { label: 'Enrollments', route: 'admin-enrollments' as PageRoute, icon: <ClipboardList className="w-5 h-5" /> },
    { label: 'Payments', route: 'admin-payments' as PageRoute, icon: <CreditCard className="w-5 h-5" /> },
    { label: 'Submissions', route: 'admin-submissions' as PageRoute, icon: <FileCheck className="w-5 h-5" /> },
    { label: 'Credentials', route: 'admin-credentials' as PageRoute, icon: <Award className="w-5 h-5" /> },
    { label: 'Settings', route: 'admin-settings' as PageRoute, icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-slate-950 border-b border-slate-800 h-16 flex items-center justify-between px-4 sm:px-8 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-slate-400 hover:bg-slate-800 rounded-xl transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div 
            onClick={() => onNavigate('admin')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-900">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-white hidden sm:inline">SKILL SET GO</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 ml-1.5 border border-indigo-500/30">Admin Command Center</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Student Portal
          </button>
          <div className="w-9 h-9 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-bold flex items-center justify-center text-sm">
            AD
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 border-r border-slate-800 pt-16 lg:pt-0 lg:static flex flex-col transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-4 border-b border-slate-800/80">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Navigation Menu</span>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => {
                    onNavigate(item.route);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <button
              onClick={async () => {
                await signOutStudent();
                onNavigate('home');
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-950/30 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Backdrop */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto overflow-y-auto bg-slate-900">
          {children}
        </main>
      </div>
    </div>
  );
};
