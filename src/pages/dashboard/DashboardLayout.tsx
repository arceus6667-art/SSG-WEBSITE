import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  User, 
  BookOpen, 
  CheckSquare, 
  Award, 
  LogOut, 
  Sparkles, 
  Menu, 
  X,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { PageRoute, StudentProfile } from '../../types';
import { getActiveUser, fetchStudentProfile, signOutStudent, AuthUser } from '../../lib/studentData';

interface DashboardLayoutProps {
  currentRoute: PageRoute;
  selectedTaskId?: string;
  onNavigate: (route: PageRoute, taskId?: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentRoute,
  onNavigate,
  children
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const u = await getActiveUser();
      if (!u) {
        onNavigate('home');
        return;
      }
      setUser(u);
      const { data: p } = await fetchStudentProfile(u.id);
      if (p) {
        setProfile(p);
      }
    }
    loadUser();
  }, [currentRoute]);

  const handleLogout = async () => {
    await signOutStudent();
    onNavigate('home');
  };

  // Calculate profile completion percentage
  const calculateProfileCompletion = (p: StudentProfile | null): number => {
    if (!p) return 20;
    const fields = [p.full_name, p.email, p.phone, p.college, p.degree, p.branch, p.academic_year, p.linkedin_url, p.github_url, p.resume_url];
    const filled = fields.filter(f => f && f.trim() !== '' && !f.includes('Not specified')).length;
    return Math.round((filled / fields.length) * 100);
  };

  const completionPct = calculateProfileCompletion(profile);

  const navItems = [
    { label: 'Overview', route: 'dashboard' as PageRoute, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'My Profile', route: 'dashboard-profile' as PageRoute, icon: <User className="w-5 h-5" /> },
    { label: 'Internship Info', route: 'dashboard-internship' as PageRoute, icon: <BookOpen className="w-5 h-5" /> },
    { label: 'Weekly Roadmap', route: 'dashboard-tasks' as PageRoute, icon: <CheckSquare className="w-5 h-5" /> },
    { label: 'Major Projects', route: 'dashboard-internship-projects' as PageRoute, icon: <Sparkles className="w-5 h-5" /> },
    { label: 'Submissions', route: 'dashboard-submissions' as PageRoute, icon: <CheckSquare className="w-5 h-5" /> },
    { label: 'Final Completion', route: 'dashboard-internship-completion' as PageRoute, icon: <Award className="w-5 h-5" /> },
    { label: 'Credentials', route: 'dashboard-credentials' as PageRoute, icon: <Award className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs h-16 flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div 
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-slate-900 hidden sm:inline">SKILL SET GO</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 ml-1">Student Portal</span>
            </div>
          </div>
        </div>

        {/* Top Right Profile Summary */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-bold text-slate-900">{profile?.full_name || user?.full_name || 'Student'}</span>
            <span className="text-xs text-slate-500">{profile?.college || 'Student Scholar'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center border-2 border-indigo-200">
              {(profile?.full_name || user?.full_name || 'S').charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar (Desktop & Mobile Overlay) */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 pt-16 lg:pt-0 lg:static flex flex-col transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Profile Completion Card inside Sidebar */}
          <div className="p-4 m-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
              <span>Profile Completion</span>
              <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full">{completionPct}%</span>
            </div>
            <div className="w-full bg-indigo-200/60 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${completionPct}%` }}
              />
            </div>
            {completionPct < 100 && (
              <button
                onClick={() => { onNavigate('dashboard-profile'); setSidebarOpen(false); }}
                className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 pt-1"
              >
                Complete profile <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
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
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-200">
              <button
                onClick={() => {
                  onNavigate('admin');
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors border border-purple-200"
              >
                <ShieldCheck className="w-5 h-5 text-purple-600" /> Admin Portal
              </button>
            </div>
          </nav>

          {/* Bottom Logout & Security Badge */}
          <div className="p-4 border-t border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>RLS Protected Session</span>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
