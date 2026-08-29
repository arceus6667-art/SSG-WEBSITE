import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { FALLBACK_INTERNSHIPS, FALLBACK_CREDENTIALS } from './src/lib/supabase';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.SERVER_PORT || 5000;

// Security and utility middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  next();
});

// Request Logger
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path} -> ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// In-Memory / Fallback Data Storage for High Reliability Backend
interface ServerState {
  internships: any[];
  credentials: any[];
  users: Map<string, any>;
  profiles: Map<string, any>;
  enrollments: any[];
  tasks: any[];
  submissions: any[];
  payments: any[];
  contacts: any[];
  settings: any;
  cohorts: any[];
}

const dbState: ServerState = {
  internships: [...FALLBACK_INTERNSHIPS],
  credentials: [...FALLBACK_CREDENTIALS],
  users: new Map([
    ['student@skillsetgo.com', {
      id: 'mock-student-uuid-123',
      email: 'student@skillsetgo.com',
      full_name: 'Rahul Sharma',
      created_at: new Date().toISOString()
    }]
  ]),
  profiles: new Map([
    ['mock-student-uuid-123', {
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
    }]
  ]),
  enrollments: [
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
  ],
  tasks: [
    {
      id: 'task-1',
      internship_id: '1',
      week: 'Week 1',
      title: 'Architecture Setup & RESTful API Blueprint',
      description: 'Design database schema, setup Node.js/Express server structure, and implement JWT authentication middleware.',
      is_published: true
    },
    {
      id: 'task-2',
      internship_id: '1',
      week: 'Week 2',
      title: 'React Frontend & Component State Management',
      description: 'Build responsive UI components with Tailwind CSS, integrate React Router, and connect REST API endpoints.',
      is_published: true
    },
    {
      id: 'task-3',
      internship_id: '1',
      week: 'Week 3',
      title: 'PostgreSQL Database Integration & ORM Models',
      description: 'Implement relational database queries, migration scripts, and optimized indexes for fast performance.',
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
  ],
  submissions: [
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
  ],
  payments: [
    {
      id: 'pay-1',
      student_id: 'mock-student-uuid-123',
      student_name: 'Rahul Sharma',
      student_email: 'student@skillsetgo.com',
      internship_id: '1',
      internship_title: 'Full Stack Web Development Internship',
      amount: 2499,
      transaction_reference: 'UPI/2026/0801/449102',
      payment_status: 'verified',
      created_at: '2026-08-01T10:00:00Z'
    }
  ],
  contacts: [],
  settings: {
    internshipFee: 2499,
    contactEmail: 'support@skillsetgo.com',
    supportPhone: '+91 98765 43210',
    supportInfo: 'Our support team is available Monday through Saturday, 9:00 AM to 7:00 PM IST.',
    upi_id: 'skillsetgo@oksbi',
    bank_account: '987654321098',
    ifsc: 'SBIN0001234',
    autoVerifyFreeTrack: true
  },
  cohorts: [
    {
      id: 'coh-2026-01',
      name: 'Batch 2026-A (Web Dev & AI)',
      internship_title: 'Full-Stack Web Engineering',
      start_date: '2026-09-01',
      end_date: '2026-09-30',
      status: 'Open',
      total_students: 1420,
      completion_rate: 78.4
    }
  ]
};

// ==========================================
// REST API ENDPOINTS
// ==========================================

// 1. Health & Server Telemetry
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    platform: 'SKILL SET GO API Server',
    version: '2.4.0',
    timestamp: new Date().toISOString(),
    uptime_seconds: Math.floor(process.uptime()),
    memory_usage_mb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    features: {
      auth: true,
      internships: true,
      credentials_registry: true,
      submissions_evaluation: true,
      payment_verification: true,
      email_service: true
    }
  });
});

// 2. Internships API
app.get('/api/internships', (req: Request, res: Response) => {
  const { domain, search } = req.query;
  let results = [...dbState.internships];

  if (domain && typeof domain === 'string') {
    results = results.filter(i => i.domain.toLowerCase().includes(domain.toLowerCase()));
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    results = results.filter(i => 
      i.title.toLowerCase().includes(q) || 
      i.description.toLowerCase().includes(q) ||
      i.skills.some((s: string) => s.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/internships/:slug', (req: Request, res: Response) => {
  const { slug } = req.params;
  const item = dbState.internships.find(i => i.slug === slug || i.id === slug);
  if (!item) {
    res.status(404).json({ success: false, error: 'Internship not found' });
    return;
  }
  res.json({ success: true, data: item });
});

// 3. Credential Verification Registry API (Public & Verifiable)
app.get('/api/credentials/verify/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const trimmed = id.trim().toLowerCase();

  const cred = dbState.credentials.find(c => 
    c.credential_id.toLowerCase() === trimmed || 
    c.id.toLowerCase() === trimmed
  );

  if (!cred) {
    res.status(404).json({
      success: false,
      found: false,
      error: 'Credential not found in public registry. Please check the credential ID.'
    });
    return;
  }

  res.json({
    success: true,
    found: true,
    verified_at: new Date().toISOString(),
    data: cred
  });
});

// 4. Student Authentication API
app.post('/api/auth/register', (req: Request, res: Response) => {
  const { email, password, fullName, college, degree, branch } = req.body;

  if (!email || !email.includes('@')) {
    res.status(400).json({ success: false, error: 'Valid email address is required.' });
    return;
  }

  if (!fullName || fullName.trim().length === 0) {
    res.status(400).json({ success: false, error: 'Full name is required.' });
    return;
  }

  const existing = dbState.users.get(email.toLowerCase());
  const userId = existing ? existing.id : 'student-' + crypto.randomBytes(4).toString('hex');

  const userData = {
    id: userId,
    email: email.toLowerCase(),
    full_name: fullName.trim(),
    created_at: new Date().toISOString()
  };
  dbState.users.set(email.toLowerCase(), userData);

  const profileData = {
    id: userId,
    full_name: fullName.trim(),
    email: email.toLowerCase(),
    phone: req.body.phone || '+91 98765 43210',
    college: college || 'National Institute of Technology',
    degree: degree || 'B.Tech',
    branch: branch || 'Computer Science',
    academic_year: req.body.academicYear || '3rd Year',
    linkedin_url: req.body.linkedinUrl || '',
    github_url: req.body.githubUrl || '',
    created_at: new Date().toISOString()
  };
  dbState.profiles.set(userId, profileData);

  // Auto-enroll in full stack web development default
  if (!dbState.enrollments.some(e => e.student_id === userId)) {
    dbState.enrollments.push({
      id: 'enr-' + crypto.randomBytes(3).toString('hex'),
      student_id: userId,
      internship_id: '1',
      internship_title: 'Full Stack Web Development Internship',
      domain: 'Software Engineering',
      track: 'Verified',
      status: 'Active',
      start_date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      progress: 25,
      duration: '8 Weeks'
    });
  }

  res.status(201).json({
    success: true,
    message: 'Student account created successfully.',
    user: userData,
    profile: profileData
  });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) {
    res.status(400).json({ success: false, error: 'Email is required.' });
    return;
  }

  const emailNorm = email.toLowerCase();
  let user = dbState.users.get(emailNorm);

  if (!user) {
    // Zero-friction registration for testing
    const newId = 'student-' + crypto.randomBytes(4).toString('hex');
    user = {
      id: newId,
      email: emailNorm,
      full_name: emailNorm.split('@')[0].replace('.', ' '),
      created_at: new Date().toISOString()
    };
    dbState.users.set(emailNorm, user);
    dbState.profiles.set(newId, {
      id: newId,
      full_name: user.full_name,
      email: emailNorm,
      college: 'National Institute of Technology',
      degree: 'B.Tech',
      branch: 'Computer Science',
      academic_year: '3rd Year'
    });
  }

  const profile = dbState.profiles.get(user.id);
  res.json({
    success: true,
    message: 'Authenticated successfully.',
    user,
    profile
  });
});

// 5. Student Profile API
app.get('/api/students/profile/:userId', (req: Request, res: Response) => {
  const { userId } = req.params;
  const profile = dbState.profiles.get(userId);
  if (!profile) {
    res.status(404).json({ success: false, error: 'Profile not found' });
    return;
  }
  res.json({ success: true, data: profile });
});

app.put('/api/students/profile/:userId', (req: Request, res: Response) => {
  const { userId } = req.params;
  const existing = dbState.profiles.get(userId) || { id: userId };
  const updated = { ...existing, ...req.body, updated_at: new Date().toISOString() };
  dbState.profiles.set(userId, updated);
  res.json({ success: true, message: 'Profile updated successfully.', data: updated });
});

// 6. Enrollments API
app.get('/api/enrollments/:studentId', (req: Request, res: Response) => {
  const { studentId } = req.params;
  const list = dbState.enrollments.filter(e => e.student_id === studentId);
  res.json({ success: true, count: list.length, data: list.length > 0 ? list : dbState.enrollments });
});

app.post('/api/enrollments', (req: Request, res: Response) => {
  const { studentId, internshipId, track, studentName, studentEmail } = req.body;
  const internship = dbState.internships.find(i => i.id === internshipId || i.slug === internshipId);

  const newEnrollment = {
    id: 'enr-' + crypto.randomBytes(4).toString('hex'),
    student_id: studentId || 'mock-student-uuid-123',
    internship_id: internshipId,
    internship_title: internship ? internship.title : 'Professional Internship Program',
    domain: internship ? internship.domain : 'Engineering',
    track: track || 'Verified',
    status: 'Active',
    start_date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    progress: 10,
    duration: internship ? internship.duration : '8 Weeks',
    created_at: new Date().toISOString()
  };

  dbState.enrollments.unshift(newEnrollment);
  res.status(201).json({ success: true, message: 'Enrollment successful', data: newEnrollment });
});

// 7. Tasks & Roadmap API
app.get('/api/tasks/:internshipId', (req: Request, res: Response) => {
  const { internshipId } = req.params;
  const tasks = dbState.tasks.filter(t => t.internship_id === internshipId || t.internship_id === '1');
  res.json({ success: true, count: tasks.length, data: tasks });
});

// 8. Submissions API
app.get('/api/submissions/:studentId', (req: Request, res: Response) => {
  const { studentId } = req.params;
  const subs = dbState.submissions.filter(s => s.student_id === studentId);
  res.json({ success: true, count: subs.length, data: subs.length > 0 ? subs : dbState.submissions });
});

app.post('/api/submissions', (req: Request, res: Response) => {
  const { studentId, taskId, enrollmentId, githubUrl, notes } = req.body;

  if (!githubUrl || !githubUrl.includes('github.com')) {
    res.status(400).json({ success: false, error: 'A valid GitHub repository URL is required.' });
    return;
  }

  const existingIdx = dbState.submissions.findIndex(s => s.task_id === taskId && s.student_id === studentId);
  const subRecord = {
    id: existingIdx >= 0 ? dbState.submissions[existingIdx].id : 'sub-' + crypto.randomBytes(4).toString('hex'),
    task_id: taskId,
    student_id: studentId || 'mock-student-uuid-123',
    enrollment_id: enrollmentId || 'enr-1',
    submission_url: githubUrl,
    github_url: githubUrl,
    notes: notes || '',
    status: 'submitted',
    score: null,
    evaluator_feedback: null,
    created_at: new Date().toISOString()
  };

  if (existingIdx >= 0) {
    dbState.submissions[existingIdx] = subRecord;
  } else {
    dbState.submissions.unshift(subRecord);
  }

  res.status(201).json({ success: true, message: 'Task submitted successfully for review.', data: subRecord });
});

// 9. Payments API
app.post('/api/payments/submit', (req: Request, res: Response) => {
  const { studentId, studentName, studentEmail, internshipId, transactionRef, amount } = req.body;

  if (!transactionRef || transactionRef.trim().length < 4) {
    res.status(400).json({ success: false, error: 'Please enter a valid Transaction / UTR reference number.' });
    return;
  }

  const newPayment = {
    id: 'pay-' + crypto.randomBytes(4).toString('hex'),
    student_id: studentId || 'mock-student-uuid-123',
    student_name: studentName || 'Student',
    student_email: studentEmail || 'student@skillsetgo.com',
    internship_id: internshipId || '1',
    internship_title: 'Full Stack Web Development Internship',
    amount: amount || 2499,
    transaction_reference: transactionRef.trim(),
    payment_status: 'pending',
    created_at: new Date().toISOString()
  };

  dbState.payments.unshift(newPayment);
  res.status(201).json({
    success: true,
    message: 'Payment reference submitted. Verification typically takes 2-4 hours.',
    data: newPayment
  });
});

app.get('/api/payments', (req: Request, res: Response) => {
  res.json({ success: true, count: dbState.payments.length, data: dbState.payments });
});

// 10. Contact Inquiries API
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
    return;
  }

  const record = {
    id: 'msg-' + crypto.randomBytes(4).toString('hex'),
    name: name.trim(),
    email: email.trim(),
    phone: phone || '',
    subject: subject || 'General Inquiry',
    message: message.trim(),
    created_at: new Date().toISOString()
  };

  dbState.contacts.unshift(record);
  res.status(201).json({
    success: true,
    message: 'Thank you! Your message has been received. Our team will contact you shortly.',
    data: record
  });
});

// 11. Admin Command Operations API
app.get('/api/admin/stats', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      total_students: dbState.users.size,
      active_internships: dbState.internships.length,
      active_cohorts: dbState.cohorts.length,
      pending_reviews: dbState.submissions.filter(s => s.status === 'submitted').length,
      pending_payments: dbState.payments.filter(p => p.payment_status === 'pending').length,
      credentials_issued: dbState.credentials.length,
      total_revenue: '₹28,50,000'
    }
  });
});

app.post('/api/admin/submissions/evaluate', (req: Request, res: Response) => {
  const { submissionId, status, score, feedback } = req.body;
  const sub = dbState.submissions.find(s => s.id === submissionId);

  if (!sub) {
    res.status(404).json({ success: false, error: 'Submission not found' });
    return;
  }

  sub.status = status || 'approved';
  sub.score = score !== undefined ? score : 90;
  sub.evaluator_feedback = feedback || 'Well-structured implementation meeting all milestone criteria.';
  sub.evaluated_at = new Date().toISOString();

  res.json({ success: true, message: 'Submission evaluated successfully.', data: sub });
});

app.post('/api/admin/credentials/issue', (req: Request, res: Response) => {
  const { studentId, studentName, internshipTitle, domain, grade, score, skills } = req.body;
  const dom = domain || 'Engineering';

  const newCred = {
    id: 'cred-' + crypto.randomBytes(4).toString('hex'),
    credential_id: `SSG-${dom.substring(0, 3).toUpperCase()}-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    student_id: studentId || 'mock-student-uuid-123',
    student_name_masked: studentName ? studentName.split(' ')[0] + ' ' + (studentName.split(' ')[1] ? studentName.split(' ')[1][0] + '.' : '') : 'Student',
    internship_title: internshipTitle || 'Full Stack Web Development Internship',
    domain: dom,
    issue_date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    status: 'active',
    grade: grade || 'Grade A+ (Distinction)',
    final_score: score || 95,
    verification_hash: '0x' + crypto.randomBytes(20).toString('hex'),
    skills_verified: skills || ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL']
  };

  dbState.credentials.unshift(newCred);
  res.status(201).json({ success: true, message: 'Credential issued successfully.', data: newCred });
});

app.post('/api/admin/payments/verify', (req: Request, res: Response) => {
  const { paymentId, status } = req.body;
  const p = dbState.payments.find(item => item.id === paymentId);

  if (!p) {
    res.status(404).json({ success: false, error: 'Payment record not found' });
    return;
  }

  p.payment_status = status || 'verified';
  p.verified_at = new Date().toISOString();

  res.json({ success: true, message: `Payment status updated to ${status}.`, data: p });
});

// 12. Serve Static Frontend in Production
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// Fallback all non-API GET requests to index.html for SPA routing
app.get('*', (req: Request, res: Response) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ success: false, error: 'API route not found' });
    return;
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.sendFile(path.join(__dirname, 'index.html'));
    }
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[Server Error]', err);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 SKILL SET GO API Server is running on port ${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=================================================`);
});

export default app;
