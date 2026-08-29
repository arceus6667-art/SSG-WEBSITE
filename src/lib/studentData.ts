import { supabase, isSupabaseConfigured } from './supabase';
import { triggerGoogleOAuthPopup, getGoogleClientId, GoogleUserProfile } from './googleAuth';
import { StudentProfile, Enrollment, InternshipTask, TaskSubmission, Credential } from '../types';

// Local storage keys for mock / fallback state
const MOCK_USER_KEY = 'ssg_mock_user';
const MOCK_PROFILES_KEY = 'ssg_mock_profiles';
const MOCK_ENROLLMENTS_KEY = 'ssg_mock_enrollments';
const MOCK_SUBMISSIONS_KEY = 'ssg_mock_submissions';

export interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
}

// Default initial mock profile & enrollment for easy testing
const DEFAULT_MOCK_USER: AuthUser = {
  id: 'mock-student-uuid-123',
  email: 'student@skillsetgo.com',
  full_name: 'Rahul Sharma'
};

const DEFAULT_MOCK_PROFILE: StudentProfile = {
  id: 'mock-student-uuid-123',
  full_name: 'Rahul Sharma',
  email: 'student@skillsetgo.com',
  phone: '+91 98765 43210',
  college: 'Indian Institute of Technology (IIT) Delhi',
  degree: 'B.Tech',
  branch: 'Computer Science & Engineering',
  academic_year: '3rd Year',
  linkedin_url: 'https://linkedin.com/in/rahulsharma-dev',
  github_url: 'https://github.com/rahulsharma',
  resume_url: 'https://example.com/resume.pdf'
};

const DEFAULT_MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: 'enr-1',
    student_id: 'mock-student-uuid-123',
    internship_id: '1',
    internship_title: 'Full Stack Web Development Internship',
    domain: 'Software Engineering',
    track: 'Verified',
    status: 'Active',
    start_date: 'August 1, 2026',
    completion_date: 'September 25, 2026',
    progress: 65,
    duration: '8 Weeks'
  }
];

const DEFAULT_MOCK_TASKS: InternshipTask[] = [
  {
    id: 'task-1',
    internship_id: '1',
    week: 'Week 1',
    title: 'Architecture Setup & RESTful API Blueprint',
    description: 'Design the database schema, setup Node.js/Express server structure, and implement secure JWT authentication middleware.',
    is_published: true
  },
  {
    id: 'task-2',
    internship_id: '1',
    week: 'Week 2',
    title: 'React Frontend & Component State Management',
    description: 'Build responsive UI components with Tailwind CSS, integrate React Router, and connect REST API endpoints with Axios/Fetch.',
    is_published: true
  },
  {
    id: 'task-3',
    internship_id: '1',
    week: 'Week 3',
    title: 'PostgreSQL Database Integration & ORM Models',
    description: 'Implement relational database queries, migration scripts, and optimized indexes for fast query performance.',
    is_published: true
  },
  {
    id: 'task-4',
    internship_id: '1',
    week: 'Week 4',
    title: 'Production Deployment & CI/CD Pipeline',
    description: 'Containerize the application with Docker, set up GitHub Actions CI/CD pipeline, and deploy to Cloud Run.',
    is_published: true
  }
];

const DEFAULT_MOCK_CREDENTIALS: Credential[] = [
  {
    id: 'cred-mock-1',
    credential_id: 'SSG-2026-9841',
    student_id: 'mock-student-uuid-123',
    student_name_masked: 'Rahul S.',
    internship_title: 'Full Stack Web Development Internship',
    domain: 'Software Engineering',
    issue_date: 'August 28, 2026',
    status: 'active',
    grade: 'Grade A+ (Distinction)',
    final_score: 95,
    verification_hash: '0x8f9c2b1a3e4d5f67890123456789abcdef012345',
    skills_verified: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL']
  }
];

// Helper to get stored mock profiles
function getStoredProfiles(): Record<string, StudentProfile> {
  try {
    const raw = localStorage.getItem(MOCK_PROFILES_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const initial = { [DEFAULT_MOCK_PROFILE.id]: DEFAULT_MOCK_PROFILE };
  localStorage.setItem(MOCK_PROFILES_KEY, JSON.stringify(initial));
  return initial;
}

function saveStoredProfiles(profiles: Record<string, StudentProfile>) {
  try {
    localStorage.setItem(MOCK_PROFILES_KEY, JSON.stringify(profiles));
  } catch (e) {}
}

function getStoredEnrollments(): Enrollment[] {
  try {
    const raw = localStorage.getItem(MOCK_ENROLLMENTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem(MOCK_ENROLLMENTS_KEY, JSON.stringify(DEFAULT_MOCK_ENROLLMENTS));
  return DEFAULT_MOCK_ENROLLMENTS;
}

function getStoredSubmissions(): TaskSubmission[] {
  try {
    const raw = localStorage.getItem(MOCK_SUBMISSIONS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const initial: TaskSubmission[] = [
    {
      id: 'sub-1',
      task_id: 'task-1',
      student_id: 'mock-student-uuid-123',
      enrollment_id: 'enr-1',
      submission_url: 'https://github.com/rahulsharma/fullstack-api-project',
      github_url: 'https://github.com/rahulsharma/fullstack-api-project',
      notes: 'Implemented complete JWT auth middleware and PostgreSQL connection pooling.',
      status: 'approved',
      score: 98,
      evaluator_feedback: 'Excellent code structure and clean architecture separation. Approved!',
      created_at: '2026-08-10T14:30:00Z'
    },
    {
      id: 'sub-2',
      task_id: 'task-2',
      student_id: 'mock-student-uuid-123',
      enrollment_id: 'enr-1',
      submission_url: 'https://github.com/rahulsharma/fullstack-react-ui',
      github_url: 'https://github.com/rahulsharma/fullstack-react-ui',
      notes: 'Built responsive Tailwind UI with custom dashboard components.',
      status: 'approved',
      score: 92,
      evaluator_feedback: 'Great use of Tailwind utility classes and responsive layouts.',
      created_at: '2026-08-18T10:15:00Z'
    }
  ];
  localStorage.setItem(MOCK_SUBMISSIONS_KEY, JSON.stringify(initial));
  return initial;
}

function saveStoredSubmissions(subs: TaskSubmission[]) {
  try {
    localStorage.setItem(MOCK_SUBMISSIONS_KEY, JSON.stringify(subs));
  } catch (e) {}
}

// AUTH FUNCTIONS
export async function getActiveUser(): Promise<AuthUser | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        return {
          id: session.user.id,
          email: session.user.email || '',
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0]
        };
      }
    } catch (e) {
      console.warn('Supabase getSession error:', e);
    }
  }

  // Fallback mock user
  try {
    const raw = localStorage.getItem(MOCK_USER_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}

  // Default mock user for zero-friction testing
  localStorage.setItem(MOCK_USER_KEY, JSON.stringify(DEFAULT_MOCK_USER));
  return DEFAULT_MOCK_USER;
}

export async function signUpStudent(email: string, password: string, fullName: string): Promise<{ user: AuthUser | null; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });
      if (error) return { user: null, error: error.message };
      if (data.user) {
        // Create profile record in profiles table
        const newProfile: StudentProfile = {
          id: data.user.id,
          full_name: fullName,
          email: email,
          college: 'Not specified',
          degree: 'B.Tech / Degree',
          branch: 'General',
          academic_year: '1st Year',
          created_at: new Date().toISOString(),
          terms_consent_at: new Date().toISOString()
        };
        await supabase.from('profiles').upsert([newProfile]);

        // Create default enrollment
        await supabase.from('enrollments').insert([{
          student_id: data.user.id,
          internship_id: '1',
          internship_title: 'Full Stack Web Development Internship',
          domain: 'Software Engineering',
          track: 'Verified',
          status: 'Active',
          start_date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          progress: 25,
          duration: '8 Weeks'
        }]);

        const authUser: AuthUser = { id: data.user.id, email, full_name: fullName };
        return { user: authUser, error: null };
      }
    } catch (err: any) {
      return { user: null, error: err?.message || 'Signup failed' };
    }
  }

  // Mock Signup
  const profiles = getStoredProfiles();
  const newId = 'student-' + Math.random().toString(36).substring(2, 9);
  const newUser: AuthUser = { id: newId, email, full_name: fullName };
  const newProfile: StudentProfile = {
    id: newId,
    full_name: fullName,
    email,
    college: 'Your College',
    degree: 'B.Tech',
    branch: 'Computer Science',
    academic_year: '3rd Year',
    created_at: new Date().toISOString(),
    terms_consent_at: new Date().toISOString()
  };

  profiles[newId] = newProfile;
  saveStoredProfiles(profiles);
  localStorage.setItem(MOCK_USER_KEY, JSON.stringify(newUser));

  // Also add default enrollment for mock user
  const enrollments = getStoredEnrollments();
  if (!enrollments.some(e => e.student_id === newId)) {
    enrollments.push({
      id: 'enr-' + Math.random().toString(36).substring(2, 7),
      student_id: newId,
      internship_id: '1',
      internship_title: 'Full Stack Web Development Internship',
      domain: 'Software Engineering',
      track: 'Verified',
      status: 'Active',
      start_date: 'August 28, 2026',
      progress: 25,
      duration: '8 Weeks'
    });
    localStorage.setItem(MOCK_ENROLLMENTS_KEY, JSON.stringify(enrollments));
  }

  return { user: newUser, error: null };
}

export async function signInStudent(email: string, password: string): Promise<{ user: AuthUser | null; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { user: null, error: error.message };
      if (data.user) {
        const authUser: AuthUser = {
          id: data.user.id,
          email: data.user.email || email,
          full_name: data.user.user_metadata?.full_name || email.split('@')[0]
        };
        return { user: authUser, error: null };
      }
    } catch (err: any) {
      return { user: null, error: err?.message || 'Login failed' };
    }
  }

  // Mock signin
  const profiles = getStoredProfiles();
  const foundProfile = Object.values(profiles).find(p => p.email.toLowerCase() === email.toLowerCase());
  const userId = foundProfile ? foundProfile.id : 'mock-student-uuid-123';
  const fullName = foundProfile ? foundProfile.full_name : email.split('@')[0];

  const authUser: AuthUser = { id: userId, email, full_name: fullName };
  localStorage.setItem(MOCK_USER_KEY, JSON.stringify(authUser));
  return { user: authUser, error: null };
}

export async function signInWithGoogle(customEmail?: string, customName?: string): Promise<{ user: AuthUser | null; error: string | null }> {
  // 1. If Google Client ID is configured, trigger real Google OAuth popup with Google Identity Services
  const clientId = getGoogleClientId();
  let googleEmail = customEmail;
  let googleName = customName;

  if (clientId) {
    try {
      const googleProfile: GoogleUserProfile = await triggerGoogleOAuthPopup();
      if (googleProfile && googleProfile.email) {
        googleEmail = googleProfile.email;
        googleName = googleProfile.name || googleProfile.email.split('@')[0];
      }
    } catch (oauthErr: any) {
      if (oauthErr.message !== 'MISSING_CLIENT_ID') {
        return { user: null, error: oauthErr?.message || 'Google Sign-In failed or was cancelled.' };
      }
    }
  }

  // 2. If Supabase is configured with Google Provider
  if (isSupabaseConfigured && supabase && !googleEmail) {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) return { user: null, error: error.message };
      return { user: null, error: null };
    } catch (err: any) {
      return { user: null, error: err?.message || 'Google Sign-In failed' };
    }
  }

  // 3. Complete authentication and student profile sync
  const resolvedEmail = googleEmail || 'goskillset@gmail.com';
  const resolvedName = googleName || (resolvedEmail.includes('@') ? resolvedEmail.split('@')[0].replace('.', ' ') : 'Google Student');
  const formattedName = resolvedName.charAt(0).toUpperCase() + resolvedName.slice(1);

  const profiles = getStoredProfiles();
  let foundUser = Object.values(profiles).find(p => p.email.toLowerCase() === resolvedEmail.toLowerCase());

  let userId: string;
  if (foundUser) {
    userId = foundUser.id;
  } else {
    userId = 'google-user-' + Math.random().toString(36).substring(2, 9);
    const newProfile: StudentProfile = {
      id: userId,
      full_name: formattedName,
      email: resolvedEmail,
      college: 'National Institute of Technology',
      degree: 'B.Tech',
      branch: 'Computer Science',
      academic_year: '3rd Year',
      linkedin_url: 'https://linkedin.com/in/' + resolvedEmail.split('@')[0],
      github_url: 'https://github.com/' + resolvedEmail.split('@')[0],
      created_at: new Date().toISOString()
    };
    profiles[userId] = newProfile;
    saveStoredProfiles(profiles);

    // Create default enrollment
    const enrollments = getStoredEnrollments();
    if (!enrollments.some(e => e.student_id === userId)) {
      enrollments.push({
        id: 'enr-g-' + Math.random().toString(36).substring(2, 7),
        student_id: userId,
        internship_id: '1',
        internship_title: 'Full Stack Web Development Internship',
        domain: 'Software Engineering',
        track: 'Verified',
        status: 'Active',
        start_date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        progress: 30,
        duration: '8 Weeks'
      });
      localStorage.setItem(MOCK_ENROLLMENTS_KEY, JSON.stringify(enrollments));
    }
  }

  const authUser: AuthUser = {
    id: userId,
    email: resolvedEmail,
    full_name: formattedName
  };

  localStorage.setItem(MOCK_USER_KEY, JSON.stringify(authUser));
  return { user: authUser, error: null };
}

export async function signOutStudent(): Promise<{ error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (e) {}
  }
  localStorage.removeItem(MOCK_USER_KEY);
  return { error: null };
}

export async function resetPassword(email: string): Promise<{ error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err?.message || 'Password reset failed' };
    }
  }
  return { error: null };
}

// PROFILE FUNCTIONS
export async function fetchStudentProfile(userId: string): Promise<{ data: StudentProfile | null; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) {
        return { data: data as StudentProfile, error: null };
      }
    } catch (e) {}
  }

  // Mock / fallback
  const profiles = getStoredProfiles();
  const profile = profiles[userId] || {
    ...DEFAULT_MOCK_PROFILE,
    id: userId,
    email: 'student@skillsetgo.com',
    full_name: 'Rahul Sharma'
  };
  return { data: profile, error: null };
}

export async function updateStudentProfile(userId: string, updates: Partial<StudentProfile>): Promise<{ error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', userId);

      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err?.message || 'Update failed' };
    }
  }

  // Mock update
  const profiles = getStoredProfiles();
  const existing = profiles[userId] || { ...DEFAULT_MOCK_PROFILE, id: userId };
  profiles[userId] = { ...existing, ...updates, updated_at: new Date().toISOString() };
  saveStoredProfiles(profiles);
  return { error: null };
}

// ENROLLMENTS
export async function fetchStudentEnrollments(userId: string): Promise<{ data: Enrollment[]; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*')
        .eq('student_id', userId);

      if (!error && data && data.length > 0) {
        return { data: data as Enrollment[], error: null };
      }
    } catch (e) {}
  }

  const all = getStoredEnrollments();
  const userEnrollments = all.filter(e => e.student_id === userId);
  if (userEnrollments.length === 0) {
    return { data: DEFAULT_MOCK_ENROLLMENTS, error: null };
  }
  return { data: userEnrollments, error: null };
}

// TASKS
export async function fetchInternshipTasks(internshipId: string): Promise<{ data: InternshipTask[]; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('internship_id', internshipId)
        .eq('is_published', true)
        .order('week', { ascending: true });

      if (!error && data && data.length > 0) {
        return { data: data as InternshipTask[], error: null };
      }
    } catch (e) {}
  }

  return { data: DEFAULT_MOCK_TASKS, error: null };
}

// SUBMISSIONS
export async function fetchStudentSubmissions(studentId: string, enrollmentId?: string): Promise<{ data: TaskSubmission[]; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from('submissions').select('*').eq('student_id', studentId);
      if (enrollmentId) {
        query = query.eq('enrollment_id', enrollmentId);
      }
      const { data, error } = await query;
      if (!error && data) {
        return { data: data as TaskSubmission[], error: null };
      }
    } catch (e) {}
  }

  const all = getStoredSubmissions();
  return { data: all.filter(s => s.student_id === studentId), error: null };
}

export async function submitStudentTask(payload: {
  student_id: string;
  task_id: string;
  github_url: string;
  notes?: string;
}): Promise<{ data: TaskSubmission | null; error: string | null }> {
  return submitTask({
    student_id: payload.student_id,
    task_id: payload.task_id,
    enrollment_id: 'enr-1',
    submission_url: payload.github_url,
    github_url: payload.github_url,
    notes: payload.notes
  });
}

export async function submitTask(payload: {
  task_id: string;
  student_id: string;
  enrollment_id: string;
  submission_url: string;
  github_url?: string;
  notes?: string;
}): Promise<{ data: TaskSubmission | null; error: string | null }> {
  const newSub: TaskSubmission = {
    id: 'sub-' + Math.random().toString(36).substring(2, 9),
    ...payload,
    status: 'submitted',
    score: null,
    evaluator_feedback: null,
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    try {
      // Check duplicate
      const { data: existing } = await supabase
        .from('submissions')
        .select('*')
        .eq('task_id', payload.task_id)
        .eq('student_id', payload.student_id)
        .eq('enrollment_id', payload.enrollment_id)
        .single();

      if (existing) {
        // Update existing submission
        const { data, error } = await supabase
          .from('submissions')
          .update({
            submission_url: payload.submission_url,
            github_url: payload.github_url,
            notes: payload.notes,
            status: 'submitted',
            created_at: new Date().toISOString()
          })
          .eq('id', existing.id)
          .select()
          .single();

        if (error) return { data: null, error: error.message };
        return { data: data as TaskSubmission, error: null };
      } else {
        const { data, error } = await supabase
          .from('submissions')
          .insert([newSub])
          .select()
          .single();

        if (error) return { data: null, error: error.message };
        return { data: data as TaskSubmission, error: null };
      }
    } catch (err: any) {
      return { data: null, error: err?.message || 'Submission failed' };
    }
  }

  // Mock submission
  const all = getStoredSubmissions();
  const existingIdx = all.findIndex(
    s => s.task_id === payload.task_id && s.student_id === payload.student_id
  );
  if (existingIdx >= 0) {
    all[existingIdx] = {
      ...all[existingIdx],
      ...payload,
      status: 'submitted',
      created_at: new Date().toISOString()
    };
  } else {
    all.unshift(newSub);
  }
  saveStoredSubmissions(all);
  return { data: newSub, error: null };
}

// CREDENTIALS
export async function fetchStudentCredentials(studentId: string): Promise<{ data: Credential[]; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('credentials')
        .select('*')
        .eq('student_id', studentId);

      if (!error && data && data.length > 0) {
        return { data: data as Credential[], error: null };
      }
    } catch (e) {}
  }

  return { data: DEFAULT_MOCK_CREDENTIALS, error: null };
}
