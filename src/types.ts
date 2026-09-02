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
  role?: 'student' | 'admin' | 'mentor' | 'reviewer' | 'super_admin';
  candidate_id?: string;
  email_verified?: boolean;
  email_verified_at?: string;
  onboarding_status?: 'registered' | 'profile_pending' | 'domain_selected' | 'enrollment_pending' | 'active' | 'completed';
  selected_domain?: string;
  batch_id?: string;
  batch_name?: string;
  terms_consent_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
  role?: 'student' | 'admin' | 'mentor' | 'reviewer' | 'super_admin';
  candidate_id?: string;
  email_verified?: boolean;
  selected_domain?: string;
  batch_name?: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  candidate_id?: string;
  batch_id?: string;
  batch_name?: string;
  internship_id: string;
  internship_title: string;
  domain: string;
  track: 'Free' | 'Verified';
  status: 'Active' | 'Completed' | 'Pending Payment' | 'Pending Terms' | 'Under Review';
  start_date: string;
  completion_date?: string;
  progress: number; // 0-100
  duration: string;
  terms_accepted?: boolean;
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

export interface Domain {
  id: string;
  name: string;
  slug: string;
  category: string;
  description?: string;
  icon_name?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface RoadmapUnlockCondition {
  type: 'immediate' | 'previous_week_completed' | 'min_hours_logged' | 'min_score_achieved' | 'date_based' | 'custom_milestone';
  threshold_value?: number;
  required_task_ids?: string[];
  description?: string;
}

export interface RoadmapTaskConfig {
  id: string;
  task_code: string;
  title: string;
  description: string;
  task_type: 'sprint_task' | 'lab_exercise' | 'code_review' | 'quiz' | string;
  estimated_hours: number;
  starter_code_url?: string;
  max_score: number;
  is_mandatory: boolean;
  required_deliverables: string[];
  rubric_criteria?: string[];
}

export interface RoadmapProjectConfig {
  id: string;
  project_type: 'mini_project' | 'major_project' | 'capstone';
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  expected_outcome: string;
  technologies: string[];
  deliverables: string[];
  estimated_effort: string;
  rubric_breakdown?: { criterion: string; weight_percentage: number }[];
}

export interface RoadmapCertificationConfig {
  min_task_completion_rate: number;
  min_project_score: number;
  min_hours_required: number;
  mandatory_linkedin_post: boolean;
  mandatory_final_report: boolean;
  recommended_certifications: string[];
  rubric_breakdown?: { criterion: string; weight_percentage: number }[];
}

export interface RoadmapWeekConfig {
  id: string;
  week_number: number;
  week_title: string;
  theme_description: string;
  learning_objectives: string[];
  topics: string[];
  estimated_hours: number;
  relative_deadline_days: number;
  deadline_label?: string;
  unlock_condition: RoadmapUnlockCondition;
  tasks: RoadmapTaskConfig[];
  projects: RoadmapProjectConfig[];
  resources?: { title: string; url: string; type: 'doc' | 'video' | 'repo' }[];
}

export interface RoadmapDomainConfig {
  id: string;
  domain_code: string;
  domain_name: string;
  slug: string;
  category: string;
  description: string;
  icon_name: string;
  duration_weeks: number;
  total_estimated_hours: number;
  is_active: boolean;
  certification_requirements: RoadmapCertificationConfig;
  weeks: RoadmapWeekConfig[];
  created_at?: string;
  updated_at?: string;
}

export interface DomainWeek {
  id: string;
  internship_id: string;
  week_number: number;
  title: string;
  theme_description?: string;
  learning_objectives: string[];
  suggested_resources?: string[];
  created_at?: string;
}

export interface StudentApplication {
  id: string;
  student_id?: string;
  internship_id: string;
  domain?: string;
  cohort_id?: string;
  preferred_track: 'Free' | 'Verified';
  full_name: string;
  email: string;
  phone: string;
  college: string;
  degree?: string;
  branch?: string;
  graduation_year?: string;
  linkedin_url?: string;
  github_url?: string;
  resume_url?: string;
  statement_of_purpose?: string;
  selection_status: 'submitted' | 'under_review' | 'shortlisted' | 'accepted' | 'waitlisted' | 'rejected' | string;
  reviewed_by?: string;
  reviewed_at?: string;
  review_notes?: string;
  created_at: string;
  updated_at?: string;
}

export interface HourLog {
  id: string;
  student_id: string;
  enrollment_id?: string;
  log_date: string;
  hours_spent: number;
  activity: 'learning' | 'coding' | 'project_work' | 'mentorship' | 'documentation' | 'debugging' | 'mentor_meeting' | string;
  task_or_project_ref?: string;
  summary: string;
  verified_by_mentor: boolean;
  created_at?: string;
}

export interface Cohort {
  id: string;
  name: string;
  internship_template_id?: string;
  internship_title?: string;
  start_date: string;
  end_date: string;
  enrollment_deadline?: string;
  status: 'Draft' | 'Upcoming' | 'Active' | 'Completed' | 'Archived';
  total_students?: number;
  free_students?: number;
  verified_students?: number;
  completion_rate?: number;
  average_score?: number;
  projects_submitted?: number;
  credentials_issued?: number;
  created_at?: string;
}

export interface AttendanceRecord {
  id: string;
  enrollment_id?: string;
  student_id: string;
  cohort_id?: string;
  session_date: string;
  session_title: string;
  session_type?: 'sprint_review' | 'masterclass' | 'workshop' | 'office_hours' | 'milestone_checkin' | 'other' | string;
  status: 'present' | 'absent' | 'excused' | 'late';
  duration_minutes: number;
  attendance_notes?: string;
  notes?: string;
  recorded_by?: string;
  marked_by?: string;
  created_at?: string;
}

export interface Evaluation {
  id: string;
  enrollment_id?: string;
  student_id: string;
  evaluator_id?: string;
  evaluator_name?: string;
  milestone_id?: string;
  evaluation_type: 'mid_term' | 'final_assessment' | 'code_review' | 'viva_presentation' | 'soft_skills' | 'milestone_review' | 'final_capstone';
  overall_score: number;
  technical_score?: number;
  soft_skills_score?: number;
  grade?: string;
  recommendation?: 'certified_with_distinction' | 'certified' | 'needs_revision' | 'unsuccessful' | string;
  summary_comments?: string;
  feedback_notes?: string;
  rubric_scores?: Record<string, number>;
  is_published?: boolean;
  evaluated_at?: string;
  created_at?: string;
}

export interface EvaluationScore {
  id: string;
  evaluation_id: string;
  criterion_name: string;
  max_score: number;
  score_awarded: number;
  feedback?: string;
}

export interface MentorFeedback {
  id: string;
  student_id: string;
  enrollment_id?: string;
  mentor_id?: string;
  mentor_name?: string;
  feedback_type?: string;
  strengths: string | string[];
  areas_for_improvement: string | string[];
  action_items: string[];
  is_private_mentor_note: boolean;
  created_at: string;
}

export interface CertificationRequirement {
  id: string;
  internship_id: string;
  min_task_completion_rate: number;
  min_project_score: number;
  min_hours_required: number;
  mandatory_linkedin_post: boolean;
  mandatory_final_report: boolean;
}

export interface DocumentRecord {
  id: string;
  student_id: string;
  enrollment_id?: string;
  document_type: 'offer_letter' | 'internship_agreement' | 'completion_certificate' | 'lor_letter_of_recommendation' | 'internship_report' | 'marksheet_transcript';
  file_url: string;
  file_name: string;
  file_size_bytes?: number;
  mime_type?: string;
  verification_code?: string;
  is_accessible: boolean;
  generated_at: string;
}

export interface ExternalCredentialRecord {
  id: string;
  student_id: string;
  platform: 'Coursera' | 'HackerRank' | 'AWS' | 'FreeCodeCamp' | 'LeetCode' | 'LinkedIn Learning' | 'Google Cloud' | 'GitHub' | string;
  title: string;
  credential_url: string;
  badge_or_cert_id?: string;
  issue_date: string;
  skills: string[];
  status: 'verified' | 'submitted' | 'pending';
  verified_by?: string;
  created_at?: string;
}

export interface MiniProjectTask {
  id: string;
  week_num: number;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate';
  estimated_hours: number;
  skills_covered: string[];
  status: 'completed' | 'in_progress' | 'pending';
  submission_id?: string;
  submission_url?: string;
  score?: number;
}

export interface DeadlineItem {
  id: string;
  title: string;
  type: 'sprint_task' | 'mini_project' | 'major_project' | 'peer_review' | 'hours_log' | 'final_report';
  due_date: string;
  due_time?: string;
  is_urgent?: boolean;
  points_or_weight?: string;
  status: 'pending' | 'submitted' | 'completed' | 'overdue';
  action_route?: PageRoute;
  action_param?: string;
}

export interface Announcement {
  id: string;
  cohort_id?: string;
  title: string;
  content: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  is_pinned: boolean;
  published_by?: string;
  published_at: string;
  expires_at?: string;
}

export interface AppNotification {
  id: string;
  recipient_id: string;
  title: string;
  message: string;
  link_url?: string;
  notification_type: 'application_update' | 'submission_graded' | 'payment_verified' | 'credential_issued' | 'announcement' | 'reminder' | 'system' | string;
  is_read: boolean;
  read_at?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id?: string;
  action: string;
  entity_type: string;
  entity_id: string;
  old_data?: any;
  new_data?: any;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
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
  | 'admin-roadmaps'
  | 'admin-tasks'
  | 'admin-enrollments'
  | 'admin-payments'
  | 'admin-submissions'
  | 'admin-credentials'
  | 'admin-settings';
