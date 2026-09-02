import React, { useState, useEffect } from 'react';
import { PageRoute, Internship } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { ApplicationModal } from './components/ApplicationModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Home } from './pages/Home';
import { InternshipsList } from './pages/InternshipsList';
import { InternshipDetail } from './pages/InternshipDetail';
import { VerifyCredential } from './pages/VerifyCredential';
import { About } from './pages/About';
import { HowItWorks } from './pages/HowItWorks';
import { Contact } from './pages/Contact';
import { ApplyPage } from './pages/ApplyPage';
import { ApplicationSuccessPage } from './pages/ApplicationSuccessPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';

// Dashboard imports
import { DashboardLayout } from './pages/dashboard/DashboardLayout';
import { DashboardOverview } from './pages/dashboard/DashboardOverview';
import { DashboardProfile } from './pages/dashboard/DashboardProfile';
import { DashboardInternship } from './pages/dashboard/DashboardInternship';
import { DashboardTasks } from './pages/dashboard/DashboardTasks';
import { DashboardTaskDetail } from './pages/dashboard/DashboardTaskDetail';
import { DashboardProjects } from './pages/dashboard/DashboardProjects';
import { DashboardCompletion } from './pages/dashboard/DashboardCompletion';
import { DashboardSubmissions } from './pages/dashboard/DashboardSubmissions';
import { DashboardCredentials } from './pages/dashboard/DashboardCredentials';

// Admin imports
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminInternships } from './pages/admin/AdminInternships';
import { AdminCohorts } from './pages/admin/AdminCohorts';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminTasks } from './pages/admin/AdminTasks';
import { AdminEnrollments } from './pages/admin/AdminEnrollments';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminSubmissions } from './pages/admin/AdminSubmissions';
import { AdminCredentials } from './pages/admin/AdminCredentials';
import { AdminSettings } from './pages/admin/AdminSettings';

export default function App() {
  const getInitialRoute = (): { route: PageRoute; slug?: string } => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();

    if (path.includes('/terms') || hash.includes('terms')) return { route: 'terms' };
    if (path.includes('/privacy') || hash.includes('privacy')) return { route: 'privacy' };
    if (path.includes('/refund-policy') || hash.includes('refund')) return { route: 'refund-policy' };
    if (path.includes('/verify') || hash.includes('verify')) return { route: 'verify' };
    if (path.includes('/about') || hash.includes('about')) return { route: 'about' };
    if (path.includes('/how-it-works') || hash.includes('how-it-works')) return { route: 'how-it-works' };
    if (path.includes('/contact') || hash.includes('contact')) return { route: 'contact' };
    if (path.includes('/internships') || hash.includes('internships')) return { route: 'internships' };
    if (path.includes('/apply-success') || hash.includes('apply-success')) return { route: 'apply-success' };
    if (path.includes('/apply') || hash.includes('apply')) return { route: 'apply' };
    if (path.includes('/dashboard') || hash.includes('dashboard')) return { route: 'dashboard' };
    if (path.includes('/admin') || hash.includes('admin')) return { route: 'admin' };
    return { route: 'home' };
  };

  const initial = getInitialRoute();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [currentSlug, setCurrentSlug] = useState<string | undefined>(initial.slug);
  const [selectedTaskId, setSelectedTaskId] = useState<string | undefined>(undefined);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedInternshipForApply, setSelectedInternshipForApply] = useState<Internship | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentRoute, currentSlug, selectedTaskId]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = getInitialRoute();
      setCurrentRoute(parsed.route);
      if (parsed.slug) setCurrentSlug(parsed.slug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: PageRoute, slugOrId?: string) => {
    // Update browser URL history for clean routing and direct link sharing
    const routePaths: Partial<Record<PageRoute, string>> = {
      'home': '/',
      'terms': '/terms',
      'privacy': '/privacy',
      'refund-policy': '/refund-policy',
      'internships': '/internships',
      'verify': '/verify',
      'about': '/about',
      'how-it-works': '/how-it-works',
      'contact': '/contact',
      'apply': '/apply',
      'apply-success': '/apply-success',
      'dashboard': '/dashboard',
      'admin': '/admin',
    };

    const targetPath = routePaths[route] || `/${route}${slugOrId ? `/${slugOrId}` : ''}`;
    try {
      window.history.pushState({ route, slugOrId }, '', targetPath);
    } catch {
      // Ignore if iframe history restrictions apply
    }

    if (route.startsWith('dashboard-task-detail') || route === 'dashboard-task-detail') {
      setCurrentRoute('dashboard-task-detail');
      setSelectedTaskId(slugOrId);
    } else if (route.startsWith('admin')) {
      setCurrentRoute(route);
      setCurrentSlug(slugOrId);
    } else if (route === 'dashboard-internship' || route === 'dashboard-profile' || route === 'dashboard-tasks' || route === 'dashboard-credentials' || route === 'dashboard') {
      setCurrentRoute(route);
      setSelectedTaskId(undefined);
    } else {
      setCurrentRoute(route);
      setCurrentSlug(slugOrId);
      setSelectedTaskId(undefined);
    }
  };

  const handleOpenApply = (internship?: Internship | null) => {
    const slug = internship?.slug || 'full-stack-web-development-internship';
    handleNavigate('apply', slug);
  };

  const isDashboardRoute = currentRoute.startsWith('dashboard');
  const isAdminRoute = currentRoute.startsWith('admin');

  if (isAdminRoute) {
    return (
      <AdminLayout currentRoute={currentRoute} onNavigate={handleNavigate}>
        {currentRoute === 'admin' && <AdminDashboard onNavigate={handleNavigate} />}
        {currentRoute === 'admin-students' && <AdminStudents />}
        {currentRoute === 'admin-internships' && <AdminInternships onNavigate={handleNavigate} />}
        {currentRoute === 'admin-cohorts' && <AdminCohorts onNavigate={handleNavigate} />}
        {currentRoute === 'admin-projects' && <AdminProjects onNavigate={handleNavigate} />}
        {currentRoute === 'admin-tasks' && <AdminTasks internshipId={currentSlug} onNavigate={handleNavigate} />}
        {currentRoute === 'admin-enrollments' && <AdminEnrollments />}
        {currentRoute === 'admin-payments' && <AdminPayments />}
        {currentRoute === 'admin-submissions' && <AdminSubmissions />}
        {currentRoute === 'admin-credentials' && <AdminCredentials onNavigate={handleNavigate} />}
        {currentRoute === 'admin-settings' && <AdminSettings />}
      </AdminLayout>
    );
  }


  if (isDashboardRoute) {
    return (
      <DashboardLayout
        currentRoute={currentRoute}
        selectedTaskId={selectedTaskId}
        onNavigate={handleNavigate}
      >
        {currentRoute === 'dashboard' && <DashboardOverview onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-profile' && <DashboardProfile />}
        {currentRoute === 'dashboard-internship' && <DashboardInternship onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-tasks' && <DashboardTasks onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-task-detail' && <DashboardTaskDetail taskId={selectedTaskId || 'task-1'} onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-internship-projects' && <DashboardProjects onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-internship-completion' && <DashboardCompletion onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-submissions' && <DashboardSubmissions onNavigate={handleNavigate} />}
        {currentRoute === 'dashboard-credentials' && <DashboardCredentials onNavigate={handleNavigate} />}
      </DashboardLayout>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Header / Navbar */}
      <Navbar
        currentRoute={currentRoute}
        currentSlug={currentSlug}
        onNavigate={handleNavigate}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenApply={() => handleOpenApply(null)}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16 lg:pb-0">
        {currentRoute === 'home' && (
          <Home
            onNavigate={handleNavigate}
            onOpenApply={() => handleOpenApply(null)}
          />
        )}
        {currentRoute === 'internships' && (
          <InternshipsList
            onNavigate={handleNavigate}
          />
        )}
        {currentRoute === 'internship-detail' && (
          <InternshipDetail
            slug={currentSlug || ''}
            onNavigate={handleNavigate}
            onOpenApply={handleOpenApply}
          />
        )}
        {currentRoute === 'verify' && (
          <VerifyCredential />
        )}
        {currentRoute === 'about' && (
          <About onNavigate={handleNavigate} />
        )}
        {currentRoute === 'how-it-works' && (
          <HowItWorks onNavigate={handleNavigate} />
        )}
        {currentRoute === 'contact' && (
          <Contact />
        )}
        {currentRoute === 'apply' && (
          <ApplyPage
            slug={currentSlug || 'full-stack-web-development-internship'}
            onNavigate={handleNavigate}
            onOpenLogin={() => setLoginModalOpen(true)}
          />
        )}
        {currentRoute === 'apply-success' && (
          <ApplicationSuccessPage
            enrollmentId={currentSlug || 'SSG-ENR-9842'}
            onNavigate={handleNavigate}
          />
        )}
        {currentRoute === 'terms' && (
          <TermsPage onNavigate={handleNavigate} />
        )}
        {currentRoute === 'privacy' && (
          <PrivacyPage onNavigate={handleNavigate} />
        )}
        {currentRoute === 'refund-policy' && (
          <RefundPolicyPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Mobile Bottom Navigation Bar (Hidden on Laptop/Tablet) */}
      <MobileBottomNav
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      {/* Modals */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onNavigate={handleNavigate}
      />

      <ApplicationModal
        isOpen={applyModalOpen}
        internship={selectedInternshipForApply}
        onClose={() => setApplyModalOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

