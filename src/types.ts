export interface Internship {
  id: string;
  title: string;
  slug: string;
  domain: string;
  duration: string;
  mode: string;
  project_count: number;
  fee: string;
  free_available: boolean;
  verified_available: boolean;
  description: string;
  eligibility: string;
  skills: string[];
  pricing: {
    free: string;
    verified: string;
  };
  what_you_will_build: string[];
  how_it_works: string[];
  is_active: boolean;
  created_at?: string;
}

export interface StudentProfile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  college?: string;
  degree?: string;
  branch?: string;
  academic_year?: string;
  linkedin_url?: string;
  github_url?: string;
  resume_url?: string;
  role?: 'student' | 'admin';
  terms_consent_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  internship_id: string;
  internship_title: string;
  domain: string;
  track: 'Free' | 'Verified';
  status: 'Active' | 'Completed' | 'Pending Payment';
  start_date: string;
  completion_date?: string;
  progress: number; // 0-100
  duration: string;
}

export interface InternshipTask {
  id: string;
  internship_id: string;
  week: string; // e.g. "Week 1"
  title: string;
  description: string;
  is_published: boolean;
}

export interface TaskSubmission {
  id: string;
  task_id: string;
  student_id: string;
  enrollment_id: string;
  submission_url: string;
  github_url?: string;
  notes?: string;
  status: 'submitted' | 'under_review' | 'approved' | 'revision_requested' | 'rejected';
  score?: number | null;
  evaluator_feedback?: string | null;
  created_at: string;
}

export interface Credential {
  id: string;
  credential_id: string;
  student_id?: string;
  student_name_masked?: string;
  internship_title: string;
  domain: string;
  issue_date: string;
  status: 'active' | 'revoked' | 'expired';
  grade?: string;
  final_score?: number;
  verification_hash: string;
  skills_verified: string[];
}

export interface PaymentRecord {
  id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  internship_id: string;
  internship_title: string;
  amount: number;
  transaction_reference: string;
  payment_status: 'pending' | 'verified' | 'rejected';
  proof_url?: string;
  notes?: string;
  created_at: string;
}

export interface MajorProject {
  id: string;
  internship_id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  expected_outcome: string;
  suggested_technologies: string[];
  required_deliverables: string[];
  estimated_effort: string;
  description: string;
}

export interface StudentProjectSubmission {
  id: string;
  student_id: string;
  project_id: string;
  project_title: string;
  problem_statement: string;
  solution_description: string;
  technologies_used: string[];
  github_url: string;
  live_url?: string;
  linkedin_url: string;
  report_doc?: string;
  challenges_faced: string;
  key_learnings: string;
  future_improvements?: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'changes_requested' | 'rejected' | 'late';
  score?: number | null;
  evaluator_feedback?: string | null;
  created_at: string;
  deadline?: string;
}

export interface CustomProjectRequest {
  id: string;
  student_id: string;
  student_name: string;
  internship_id: string;
  title: string;
  problem_statement: string;
  proposed_solution: string;
  technology_stack: string[];
  expected_outcome: string;
  status: 'pending_approval' | 'approved' | 'changes_requested' | 'rejected';
  admin_feedback?: string;
  created_at: string;
}

export interface InternshipReport {
  id: string;
  student_id: string;
  enrollment_id: string;
  what_i_worked_on: string;
  skills_applied: string[];
  projects_completed: string[];
  challenges: string;
  key_learnings: string;
  overall_experience: string;
  future_learning_goals: string;
  submitted_at: string;
}

export type PageRoute = 
  | 'home' 
  | 'internships' 
  | 'internship-detail' 
  | 'verify' 
  | 'about' 
  | 'how-it-works' 
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'refund-policy'
  | 'dashboard'
  | 'dashboard-profile'
  | 'dashboard-internship'
  | 'dashboard-internship-detail'
  | 'dashboard-internship-projects'
  | 'dashboard-internship-completion'
  | 'dashboard-tasks'
  | 'dashboard-task-detail'
  | 'dashboard-credentials'
  | 'dashboard-submissions'
  | 'apply'
  | 'apply-success'
  | 'admin'
  | 'admin-students'
  | 'admin-internships'
  | 'admin-cohorts'
  | 'admin-projects'
  | 'admin-tasks'
  | 'admin-enrollments'
  | 'admin-payments'
  | 'admin-submissions'
  | 'admin-credentials'
  | 'admin-settings';
