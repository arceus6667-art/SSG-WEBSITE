import React, { useEffect, useState } from 'react';
import { PageRoute } from '../../types';
import { getActiveUser } from '../../lib/studentData';
import { 
  fetchStudentDashboardFullSummary, 
  StudentDashboardFullSummary 
} from '../../lib/studentDashboardData';
import { StudentHeaderBanner } from '../../components/dashboard/StudentHeaderBanner';
import { ProgressCardsGrid } from '../../components/dashboard/ProgressCardsGrid';
import { RoadmapVisualization } from '../../components/dashboard/RoadmapVisualization';
import { OperationalSections } from '../../components/dashboard/OperationalSections';
import { LogHoursModal, AddExtCredModal } from '../../components/dashboard/StudentActionModals';

interface DashboardOverviewProps {
  onNavigate: (route: PageRoute, taskId?: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const [summary, setSummary] = useState<StudentDashboardFullSummary | null>(null);
  const [studentId, setStudentId] = useState<string>('mock-student-uuid-123');
  const [loading, setLoading] = useState<boolean>(true);
  const [showLogHoursModal, setShowLogHoursModal] = useState<boolean>(false);
  const [showAddExtCredModal, setShowAddExtCredModal] = useState<boolean>(false);

  const loadDashboardData = async () => {
    try {
      const user = await getActiveUser();
      const sId = user?.id || 'mock-student-uuid-123';
      setStudentId(sId);
      const data = await fetchStudentDashboardFullSummary(sId, user);
      setSummary(data);
    } catch (err) {
      console.error('Failed to load student dashboard summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (loading || !summary) {
    return (
      <div className="flex items-center justify-center min-h-[450px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Synthesizing Student Academic Records...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      {/* 1. Student Identity & Status Header Banner */}
      <StudentHeaderBanner
        summary={summary}
        onNavigate={onNavigate}
        onOpenLogHours={() => setShowLogHoursModal(true)}
      />

      {/* 2. Prominent Core Performance & Progress Cards */}
      <ProgressCardsGrid
        summary={summary}
        onNavigate={onNavigate}
        onOpenLogHours={() => setShowLogHoursModal(true)}
        onOpenAddExtCred={() => setShowAddExtCredModal(true)}
      />

      {/* 3. 4-Week Academic Curriculum & Milestone Roadmap Visualization */}
      <RoadmapVisualization
        summary={summary}
        onNavigate={onNavigate}
      />

      {/* 4. Operational Modules: Current Week, Deadlines, Pending Tasks, Submissions, Feedback, Announcements, Notifications & Quick Links */}
      <OperationalSections
        summary={summary}
        studentId={studentId}
        onNavigate={onNavigate}
        onOpenLogHours={() => setShowLogHoursModal(true)}
        onOpenAddExtCred={() => setShowAddExtCredModal(true)}
      />

      {/* Interactive Modals */}
      <LogHoursModal
        isOpen={showLogHoursModal}
        onClose={() => setShowLogHoursModal(false)}
        studentId={studentId}
        onSuccess={loadDashboardData}
      />

      <AddExtCredModal
        isOpen={showAddExtCredModal}
        onClose={() => setShowAddExtCredModal(false)}
        studentId={studentId}
        onSuccess={loadDashboardData}
      />
    </div>
  );
};
