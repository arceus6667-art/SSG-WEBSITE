import { Internship, MajorProject, StudentProjectSubmission, InternshipTask, Credential, TaskSubmission, PaymentRecord } from '../types';

export interface Cohort {
  id: string;
  name: string;
  internship_template_id: string;
  internship_title: string;
  start_date: string;
  end_date: string;
  enrollment_deadline: string;
  status: 'Upcoming' | 'Open' | 'Active' | 'Completed' | 'Archived';
  total_students: number;
  free_students: number;
  verified_students: number;
  completion_rate: number;
  average_score: number;
  projects_submitted: number;
  credentials_issued: number;
  created_at: string;
}

export interface InternshipTemplate {
  id: string;
  title: string;
  domain: string;
  description: string;
  duration: string;
  track: string;
  fee: string;
  eligibility: string;
  skills: string[];
  week_1_tasks: string[];
  week_2_tasks: string[];
  week_3_requirements: string[];
  week_4_requirements: string[];
  min_projects: number;
  max_projects: number;
}

const DEFAULT_TEMPLATES: InternshipTemplate[] = [
  {
    id: 'tmpl-ai',
    title: 'AI/ML — 30 Day Internship Template',
    domain: 'Artificial Intelligence & ML',
    description: 'Intensive AI/ML internship focusing on Python, PyTorch, LLMs, and RAG architectures.',
    duration: '30 Days',
    track: 'Verified / Free',
    fee: '₹1,999',
    eligibility: 'B.Tech / BCA / MCA / Working Professionals',
    skills: ['Python', 'PyTorch', 'LangChain', 'FastAPI', 'Vector Databases'],
    week_1_tasks: ['Python Refresher & NumPy/Pandas', 'GitHub Repository & Environment Setup'],
    week_2_tasks: ['Building Neural Networks with PyTorch', 'REST API Model Deployment'],
    week_3_requirements: ['Major Project 1: RAG Question Answering System', 'Major Project 2: Fine-Tuning LLM with LoRA'],
    week_4_requirements: ['Final Assessment & Deployment on Hugging Face', 'Final Internship Report & LinkedIn Showcase'],
    min_projects: 2,
    max_projects: 3
  },
  {
    id: 'tmpl-web',
    title: 'Full-Stack Web Development Template',
    domain: 'Web Development',
    description: 'Comprehensive Full-Stack web engineering using React, TypeScript, Node.js, Express, and PostgreSQL.',
    duration: '30 Days',
    track: 'Verified / Free',
    fee: '₹1,999',
    eligibility: 'Open to all developers and students',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    week_1_tasks: ['HTML/CSS/JS Advanced & React Hooks', 'Git Branching & GitHub Workflow'],
    week_2_tasks: ['REST API Development with Express', 'Database Schema Design & Drizzle ORM'],
    week_3_requirements: ['Major Project 1: Full-Stack E-Commerce Platform', 'Major Project 2: Real-Time Collaboration Board'],
    week_4_requirements: ['Vercel Production Deployment', 'Final Internship Report & LinkedIn Post'],
    min_projects: 2,
    max_projects: 3
  },
  {
    id: 'tmpl-ds',
    title: 'Data Science — 30 Day Internship Template',
    domain: 'Data Science & Analytics',
    description: 'Advanced data analytics, machine learning modeling, and interactive visualization dashboards.',
    duration: '30 Days',
    track: 'Verified / Free',
    fee: '₹1,999',
    eligibility: 'Quantitative background, Python familiarity',
    skills: ['Python', 'Pandas', 'Scikit-Learn', 'Tableau', 'SQL'],
    week_1_tasks: ['Data Cleaning & Exploratory Data Analysis', 'SQL Advanced Queries'],
    week_2_tasks: ['Predictive Modeling with Scikit-Learn', 'Interactive Dashboard Creation'],
    week_3_requirements: ['Major Project 1: Predictive Churn Analysis Model', 'Major Project 2: Financial Market Analytics Dashboard'],
    week_4_requirements: ['Model Evaluation & Business Insights Presentation', 'Final Report'],
    min_projects: 2,
    max_projects: 3
  }
];

const DEFAULT_COHORTS: Cohort[] = [
  {
    id: 'coh-2026-01',
    name: 'Batch 2026-A (Web Dev & AI)',
    internship_template_id: 'tmpl-web',
    internship_title: 'Full-Stack Web Engineering',
    start_date: '2026-09-01',
    end_date: '2026-09-30',
    enrollment_deadline: '2026-08-31',
    status: 'Open',
    total_students: 1420,
    free_students: 980,
    verified_students: 440,
    completion_rate: 78.4,
    average_score: 86.2,
    projects_submitted: 310,
    credentials_issued: 85,
    created_at: new Date().toISOString()
  },
  {
    id: 'coh-2026-02',
    name: 'Batch 2026-B (AI/ML Specialization)',
    internship_template_id: 'tmpl-ai',
    internship_title: 'Artificial Intelligence & Machine Learning',
    start_date: '2026-09-01',
    end_date: '2026-09-30',
    enrollment_deadline: '2026-08-31',
    status: 'Active',
    total_students: 890,
    free_students: 510,
    verified_students: 380,
    completion_rate: 82.1,
    average_score: 89.5,
    projects_submitted: 245,
    credentials_issued: 120,
    created_at: new Date().toISOString()
  }
];

export function getStoredCohorts(): Cohort[] {
  const stored = localStorage.getItem('ssg_admin_cohorts');
  if (!stored) {
    localStorage.setItem('ssg_admin_cohorts', JSON.stringify(DEFAULT_COHORTS));
    return DEFAULT_COHORTS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_COHORTS;
  }
}

export function saveStoredCohorts(cohorts: Cohort[]): void {
  localStorage.setItem('ssg_admin_cohorts', JSON.stringify(cohorts));
}

export function getStoredTemplates(): InternshipTemplate[] {
  const stored = localStorage.getItem('ssg_admin_templates');
  if (!stored) {
    localStorage.setItem('ssg_admin_templates', JSON.stringify(DEFAULT_TEMPLATES));
    return DEFAULT_TEMPLATES;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_TEMPLATES;
  }
}

export function saveStoredTemplates(templates: InternshipTemplate[]): void {
  localStorage.setItem('ssg_admin_templates', JSON.stringify(templates));
}

// Notification events log
export interface NotificationEventLog {
  id: string;
  type: string;
  title: string;
  message: string;
  recipient_id?: string;
  created_at: string;
}

export function getStoredNotifications(): NotificationEventLog[] {
  const stored = localStorage.getItem('ssg_notification_logs');
  if (!stored) {
    const initial: NotificationEventLog[] = [
      { id: 'notif-1', type: 'ENROLLMENT', title: 'New Student Enrollment', message: 'Student Alex Johnson enrolled in Full-Stack Web Development.', created_at: new Date(Date.now() - 3600000).toISOString() },
      { id: 'notif-2', type: 'SUBMISSION', title: 'Project Submission Received', message: 'Student Priya Sharma submitted Major Project 1 for review.', created_at: new Date(Date.now() - 7200000).toISOString() },
      { id: 'notif-3', type: 'CREDENTIAL', title: 'Credential Issued', message: 'Issued verified credential SSG-WEB-2026-00042 to Rahul Verma.', created_at: new Date(Date.now() - 86400000).toISOString() }
    ];
    localStorage.setItem('ssg_notification_logs', JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function logNotificationEvent(type: string, title: string, message: string, recipient_id?: string): void {
  const list = getStoredNotifications();
  list.unshift({
    id: 'notif-' + Math.random().toString(36).substring(2, 9),
    type,
    title,
    message,
    recipient_id,
    created_at: new Date().toISOString()
  });
  localStorage.setItem('ssg_notification_logs', JSON.stringify(list));
}

export async function fetchAllInternships(): Promise<Internship[]> {
  const defaultInternships: Internship[] = [
    {
      id: '1',
      title: 'Full-Stack Web Engineering Internship',
      slug: 'full-stack-web-engineering',
      domain: 'Web Development',
      duration: '30 Days',
      mode: 'Remote / Project-Based',
      project_count: 3,
      fee: '₹1,999',
      free_available: true,
      verified_available: true,
      description: 'Master React, TypeScript, Node.js, and PostgreSQL by building production-ready applications.',
      eligibility: 'Open to all students and developers',
      skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      pricing: { free: '₹0', verified: '₹1,999' },
      what_you_will_build: ['E-Commerce Platform', 'Real-Time Collaboration App', 'Task Management SaaS'],
      how_it_works: ['Structured Roadmap', 'Weekly Milestones', 'Code Review & Evaluation', 'Verified Credential'],
      is_active: true
    },
    {
      id: '2',
      title: 'Artificial Intelligence & ML Internship',
      slug: 'artificial-intelligence-ml',
      domain: 'Artificial Intelligence',
      duration: '30 Days',
      mode: 'Remote / Project-Based',
      project_count: 3,
      fee: '₹1,999',
      free_available: true,
      verified_available: true,
      description: 'Build LLM RAG pipelines, fine-tune models with PyTorch, and deploy AI services.',
      eligibility: 'Basic Python familiarity',
      skills: ['Python', 'PyTorch', 'LangChain', 'FastAPI', 'Vector DB'],
      pricing: { free: '₹0', verified: '₹1,999' },
      what_you_will_build: ['RAG Q&A System', 'LoRA Fine-Tuned Model', 'AI Autonomous Agent'],
      how_it_works: ['Structured Roadmap', 'Weekly Milestones', 'Code Review & Evaluation', 'Verified Credential'],
      is_active: true
    }
  ];
  const stored = localStorage.getItem('ssg_internships');
  if (!stored) {
    localStorage.setItem('ssg_internships', JSON.stringify(defaultInternships));
    return defaultInternships;
  }
  try { return JSON.parse(stored); } catch { return defaultInternships; }
}

export async function fetchAllStudents(): Promise<any[]> {
  const stored = localStorage.getItem('ssg_students');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  const defaults = [
    { id: 'st-1', full_name: 'Alex Johnson', email: 'alex.j@iitd.ac.in', college: 'IIT Delhi', degree: 'B.Tech', branch: 'Computer Science', academic_year: '3rd Year', created_at: new Date().toISOString() },
    { id: 'st-2', full_name: 'Priya Sharma', email: 'priya.s@bits-pilani.ac.in', college: 'BITS Pilani', degree: 'B.E.', branch: 'Electronics', academic_year: '4th Year', created_at: new Date().toISOString() }
  ];
  return defaults;
}

export async function fetchAllEnrollments(): Promise<any[]> {
  const stored = localStorage.getItem('ssg_enrollments');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  return [
    { id: 'enr-1', student_id: 'st-1', internship_id: '1', internship_title: 'Full-Stack Web Engineering', domain: 'Web Development', track: 'Verified', status: 'Active', start_date: '2026-09-01', progress: 45, duration: '30 Days' }
  ];
}

export async function fetchAllSubmissions(): Promise<TaskSubmission[]> {
  const stored = localStorage.getItem('ssg_submissions');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  const defaults: TaskSubmission[] = [
    { id: 'sub-1', task_id: 't1', student_id: 'st-1', enrollment_id: 'enr-1', submission_url: 'https://my-ecommerce-demo.vercel.app', github_url: 'https://github.com/alex/ecommerce', notes: 'Completed with Tailwind and Stripe integration.', status: 'submitted', created_at: new Date().toISOString() }
  ];
  return defaults;
}

export async function evaluateSubmission(submissionId: string, status: 'approved' | 'revision_requested' | 'rejected', score: number, feedback: string) {
  const subs = await fetchAllSubmissions();
  const updated = subs.map(s => s.id === submissionId ? { ...s, status, score, evaluator_feedback: feedback } : s);
  localStorage.setItem('ssg_submissions', JSON.stringify(updated));
  logNotificationEvent('EVALUATION', 'Submission Evaluated', `Submission ${submissionId} evaluated as ${status} with score ${score}/100.`);
  return { error: null };
}

export async function saveInternship(internship: Internship) {
  const list = await fetchAllInternships();
  const index = list.findIndex(i => i.id === internship.id);
  let updated;
  if (index >= 0) {
    updated = list.map(i => i.id === internship.id ? internship : i);
  } else {
    updated = [internship, ...list];
  }
  localStorage.setItem('ssg_internships', JSON.stringify(updated));
  logNotificationEvent('INTERNSHIP', 'Internship Updated', `Internship "${internship.title}" was saved.`);
  return { error: null };
}

export async function deleteInternship(id: string) {
  const list = await fetchAllInternships();
  const updated = list.filter(i => i.id !== id);
  localStorage.setItem('ssg_internships', JSON.stringify(updated));
  return { error: null };
}

export async function updatePaymentStatus(paymentId: string, status: 'verified' | 'rejected', notes?: string) {
  const payments = await fetchAllPayments();
  const updated = payments.map(p => p.id === paymentId ? { ...p, payment_status: status, notes: notes || p.notes } : p);
  localStorage.setItem('ssg_payments', JSON.stringify(updated));
  logNotificationEvent('PAYMENT', 'Payment Status Updated', `Payment ${paymentId} updated to ${status}.`);
  return { error: null };
}
export async function getAdminSettings() {
  const defaultSettings = {
    internshipFee: 1999,
    contactEmail: 'support@skillsetgo.com',
    supportPhone: '+91 98765 43210',
    supportInfo: 'Our support team is available Monday through Saturday, 9:00 AM to 7:00 PM IST.',
    paymentInstructions: 'UPI ID: skillsetgo@upi | Bank Transfer: HDFC Bank A/C 50200012345678, IFSC: HDFC0001234',
    autoVerifyFreeTrack: true,
    upi_id: 'skillsetgo@oksbi',
    bank_account: '987654321098',
    ifsc: 'SBIN0001234',
    verified_fee: 1999
  };
  const stored = localStorage.getItem('ssg_admin_settings');
  if (stored) {
    try {
      return { ...defaultSettings, ...JSON.parse(stored) };
    } catch {}
  }
  return defaultSettings;
}

export async function saveAdminSettings(settings: any) {
  localStorage.setItem('ssg_admin_settings', JSON.stringify(settings));
  logNotificationEvent('SETTINGS', 'Admin Settings Updated', 'Global platform configuration was modified.');
  return { error: null };
}

export async function fetchAllCredentials(): Promise<Credential[]> {
  const stored = localStorage.getItem('ssg_credentials');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  const defaults: Credential[] = [
    {
      id: 'cred-1',
      credential_id: 'SSG-WEB-2026-00042',
      student_id: 'st-1',
      student_name_masked: 'Alex J.',
      internship_title: 'Full-Stack Web Engineering',
      domain: 'Web Development',
      issue_date: '2026-08-20',
      status: 'active',
      grade: 'A+',
      final_score: 94,
      verification_hash: '0x9a8f4c21b3e7',
      skills_verified: ['React', 'TypeScript', 'Node.js', 'PostgreSQL']
    }
  ];
  return defaults;
}

export async function generateCredential(
  optionsOrStudentId: string | {
    student_id: string;
    student_name?: string;
    internship_title: string;
    domain: string;
    grade?: string;
    final_score?: number;
    skills_verified?: string[];
  },
  internshipTitle?: string,
  domain?: string,
  grade?: string,
  score?: number
): Promise<{ credential: Credential; error: null }> {
  let studentId = '';
  let studentName = '';
  let title = '';
  let dom = '';
  let grd = 'A';
  let sc = 90;
  let skills = ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'];

  if (typeof optionsOrStudentId === 'object') {
    studentId = optionsOrStudentId.student_id;
    studentName = optionsOrStudentId.student_name || 'Student';
    title = optionsOrStudentId.internship_title;
    dom = optionsOrStudentId.domain;
    grd = optionsOrStudentId.grade || 'A';
    sc = optionsOrStudentId.final_score ?? 90;
    skills = optionsOrStudentId.skills_verified || skills;
  } else {
    studentId = optionsOrStudentId;
    title = internshipTitle || 'Full-Stack Web Engineering';
    dom = domain || 'Web Development';
    grd = grade || 'A';
    sc = score ?? 90;
  }

  const list = await fetchAllCredentials();
  const newCred: Credential = {
    id: 'cred-' + Math.random().toString(36).substring(2, 9),
    credential_id: `SSG-${dom.substring(0, 3).toUpperCase()}-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    student_id: studentId,
    student_name_masked: studentName ? studentName.split(' ')[0] + ' ' + (studentName.split(' ')[1] ? studentName.split(' ')[1][0] + '.' : '') : 'Student',
    internship_title: title,
    domain: dom,
    issue_date: new Date().toISOString().split('T')[0],
    status: 'active',
    grade: grd,
    final_score: sc,
    verification_hash: '0x' + Math.random().toString(16).substring(2, 14),
    skills_verified: skills
  };
  const updated = [newCred, ...list];
  localStorage.setItem('ssg_credentials', JSON.stringify(updated));
  logNotificationEvent('CREDENTIAL', 'Credential Generated', `Issued verified credential ${newCred.credential_id}.`);
  return { credential: newCred, error: null };
}

export async function revokeCredential(id: string) {
  const list = await fetchAllCredentials();
  const updated = list.map(c => c.id === id ? { ...c, status: 'revoked' as const } : c);
  localStorage.setItem('ssg_credentials', JSON.stringify(updated));
  return { error: null };
}
export async function fetchAllPayments(): Promise<any[]> {
  const stored = localStorage.getItem('ssg_payments');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  return [
    { id: 'pay-1', student_id: 'st-1', student_name: 'Alex Johnson', student_email: 'alex.j@iitd.ac.in', internship_id: '1', internship_title: 'Full-Stack Web Engineering', amount: 1999, transaction_reference: 'UPI/2026/0828/9981', payment_status: 'verified', created_at: new Date().toISOString() }
  ];
}

export async function fetchAdminStats() {
  const students = await fetchAllStudents();
  const enrollments = await fetchAllEnrollments();
  const submissions = await fetchAllSubmissions();
  const payments = await fetchAllPayments();
  return {
    total_students: students.length,
    active_internships: 2,
    active_cohorts: 2,
    pending_reviews: submissions.filter(s => s.status === 'submitted' || s.status === 'under_review').length,
    pending_payments: payments.filter(p => p.payment_status === 'pending').length,
    completed_internships: 15,
    credentials_issued: 205,
    total_revenue: '₹28,50,000'
  };
}

