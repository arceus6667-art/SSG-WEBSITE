-- ====================================================================
-- SKILLSET GO EDUTECH — PRODUCTION SUPABASE DATABASE ARCHITECTURE
-- Version: 2.0.0 (Production Scalable Relational Schema)
-- Description: Complete normalized schema supporting thousands of students,
--              multiple batches, domains, submissions, evaluations, payments,
--              verifications, audit logs, and hours tracking with RLS.
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. CUSTOM ENUM TYPES
DO $$ BEGIN
    CREATE TYPE user_role_type AS ENUM ('student', 'admin', 'mentor', 'super_admin');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE user_status_type AS ENUM ('active', 'suspended', 'deactivated');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE cohort_status_type AS ENUM ('Upcoming', 'Open', 'Active', 'Completed', 'Archived');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE track_type AS ENUM ('Free', 'Verified');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE application_status_type AS ENUM ('submitted', 'under_review', 'shortlisted', 'accepted', 'waitlisted', 'rejected');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE enrollment_status_type AS ENUM ('Active', 'Completed', 'Pending Payment', 'On Hold', 'Dropped', 'Terminated');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE payment_status_type AS ENUM ('pending', 'verified', 'rejected', 'refunded');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE submission_status_type AS ENUM ('draft', 'submitted', 'under_review', 'approved', 'revision_requested', 'changes_requested', 'rejected', 'late');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE credential_status_type AS ENUM ('active', 'revoked', 'expired');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE difficulty_level_type AS ENUM ('Beginner', 'Intermediate', 'Advanced');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE attendance_status_type AS ENUM ('present', 'absent', 'excused', 'late');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE activity_type AS ENUM ('learning', 'coding', 'project_work', 'mentorship', 'documentation', 'debugging');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE evaluation_type_enum AS ENUM ('mid_term', 'final_assessment', 'code_review', 'viva_presentation', 'soft_skills');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE document_type_enum AS ENUM ('offer_letter', 'internship_agreement', 'completion_certificate', 'lor_letter_of_recommendation', 'internship_report', 'marksheet_transcript');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE notification_type_enum AS ENUM ('application_update', 'submission_graded', 'payment_verified', 'credential_issued', 'announcement', 'reminder', 'system');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 3. HELPER TRIGGER FUNCTION FOR UPDATED_AT
CREATE OR REPLACE FUNCTION set_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- ====================================================================
-- 4. CORE PROFILES & USER AUTHENTICATION
-- ====================================================================

CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(30),
    college VARCHAR(255),
    degree VARCHAR(100),
    branch VARCHAR(100),
    academic_year VARCHAR(50),
    linkedin_url TEXT,
    github_url TEXT,
    portfolio_url TEXT,
    resume_url TEXT,
    avatar_url TEXT,
    role user_role_type DEFAULT 'student' NOT NULL,
    status user_status_type DEFAULT 'active' NOT NULL,
    terms_consent_at TIMESTAMPTZ,
    is_deleted BOOLEAN DEFAULT FALSE NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    department VARCHAR(100),
    permissions JSONB DEFAULT '{"can_manage_students": true, "can_grade_submissions": true, "can_issue_credentials": true, "can_manage_payments": true}'::jsonb NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 5. DOMAINS, TRACKS & INTERNSHIP TEMPLATES
-- ====================================================================

CREATE TABLE IF NOT EXISTS domains (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(100) DEFAULT 'Engineering' NOT NULL,
    description TEXT,
    icon_name VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS internships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    domain_id UUID REFERENCES domains(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    domain VARCHAR(150) NOT NULL,
    duration VARCHAR(50) DEFAULT '30 Days' NOT NULL,
    mode VARCHAR(50) DEFAULT '100% Virtual & Self-Paced' NOT NULL,
    project_count INT DEFAULT 2 NOT NULL,
    fee VARCHAR(50) DEFAULT '₹1,999' NOT NULL,
    free_available BOOLEAN DEFAULT TRUE NOT NULL,
    verified_available BOOLEAN DEFAULT TRUE NOT NULL,
    description TEXT NOT NULL,
    eligibility TEXT,
    skills JSONB DEFAULT '[]'::jsonb NOT NULL,
    pricing JSONB DEFAULT '{"free": "₹0", "verified": "₹1,999"}'::jsonb NOT NULL,
    what_you_will_build JSONB DEFAULT '[]'::jsonb NOT NULL,
    how_it_works JSONB DEFAULT '[]'::jsonb NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS domain_weeks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE CASCADE,
    week_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    theme_description TEXT,
    learning_objectives JSONB DEFAULT '[]'::jsonb NOT NULL,
    suggested_resources JSONB DEFAULT '[]'::jsonb NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_domain_week UNIQUE (internship_id, week_number)
);


-- ====================================================================
-- 6. BATCHES / COHORTS
-- ====================================================================

CREATE TABLE IF NOT EXISTS cohorts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    internship_id UUID REFERENCES internships(id) ON DELETE SET NULL,
    internship_template_id VARCHAR(100),
    internship_title VARCHAR(255),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    enrollment_deadline TIMESTAMPTZ NOT NULL,
    max_capacity INT DEFAULT 500,
    status cohort_status_type DEFAULT 'Upcoming' NOT NULL,
    total_students INT DEFAULT 0,
    free_students INT DEFAULT 0,
    verified_students INT DEFAULT 0,
    completion_rate NUMERIC(5,2) DEFAULT 0,
    average_score NUMERIC(5,2) DEFAULT 0,
    projects_submitted INT DEFAULT 0,
    credentials_issued INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 7. STUDENT APPLICATIONS & SELECTION
-- ====================================================================

CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE RESTRICT,
    cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
    preferred_track track_type DEFAULT 'Verified' NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    college VARCHAR(255) NOT NULL,
    degree VARCHAR(100),
    branch VARCHAR(100),
    graduation_year VARCHAR(50),
    linkedin_url TEXT,
    github_url TEXT,
    resume_url TEXT,
    statement_of_purpose TEXT,
    selection_status application_status_type DEFAULT 'submitted' NOT NULL,
    reviewed_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMPTZ,
    review_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 8. ENROLLMENTS & TRACK PROGRESS
-- ====================================================================

CREATE TABLE IF NOT EXISTS enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE RESTRICT,
    cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
    application_id UUID REFERENCES applications(id) ON DELETE SET NULL,
    internship_title VARCHAR(255) NOT NULL,
    domain VARCHAR(150) NOT NULL,
    track track_type DEFAULT 'Verified' NOT NULL,
    status enrollment_status_type DEFAULT 'Active' NOT NULL,
    start_date DATE NOT NULL,
    completion_date DATE,
    progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100) NOT NULL,
    duration VARCHAR(50) DEFAULT '30 Days' NOT NULL,
    final_grade VARCHAR(50),
    final_score NUMERIC(5,2),
    is_certified BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_student_internship_cohort UNIQUE (student_id, internship_id, cohort_id)
);


-- ====================================================================
-- 9. PAYMENTS & TRANSACTION AUDIT
-- ====================================================================

CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE SET NULL,
    application_id UUID REFERENCES applications(id) ON DELETE SET NULL,
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE RESTRICT,
    student_name VARCHAR(255) NOT NULL,
    student_email VARCHAR(255) NOT NULL,
    internship_title VARCHAR(255) NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR' NOT NULL,
    transaction_reference VARCHAR(100) UNIQUE NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'UPI' NOT NULL,
    payment_status payment_status_type DEFAULT 'pending' NOT NULL,
    proof_url TEXT,
    notes TEXT,
    verified_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    verified_at TIMESTAMPTZ,
    rejection_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 10. WEEKLY TASKS & SUBMISSIONS
-- ====================================================================

CREATE TABLE IF NOT EXISTS tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE CASCADE,
    cohort_id UUID REFERENCES cohorts(id) ON DELETE CASCADE,
    week_number INT DEFAULT 1 NOT NULL,
    week VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    instructions TEXT,
    starter_code_url TEXT,
    max_score NUMERIC(5,2) DEFAULT 100 NOT NULL,
    is_mandatory BOOLEAN DEFAULT TRUE NOT NULL,
    is_published BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS task_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    submission_url TEXT NOT NULL,
    github_url TEXT,
    demo_url TEXT,
    notes TEXT,
    status submission_status_type DEFAULT 'submitted' NOT NULL,
    score NUMERIC(5,2),
    evaluator_feedback TEXT,
    evaluated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    evaluated_at TIMESTAMPTZ,
    attempt_number INT DEFAULT 1 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_student_task_attempt UNIQUE (task_id, student_id, attempt_number)
);


-- ====================================================================
-- 11. PROJECTS, ASSIGNMENTS & PROJECT SUBMISSIONS
-- ====================================================================

CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    difficulty difficulty_level_type DEFAULT 'Intermediate' NOT NULL,
    expected_outcome TEXT NOT NULL,
    suggested_technologies JSONB DEFAULT '[]'::jsonb NOT NULL,
    required_deliverables JSONB DEFAULT '[]'::jsonb NOT NULL,
    estimated_effort VARCHAR(100) DEFAULT '15-20 Hours' NOT NULL,
    description TEXT NOT NULL,
    problem_statement TEXT,
    rubric JSONB DEFAULT '{}'::jsonb,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    is_custom BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS project_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    assigned_date DATE DEFAULT CURRENT_DATE NOT NULL,
    due_date DATE,
    status VARCHAR(50) DEFAULT 'assigned' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_enrollment_project UNIQUE (enrollment_id, project_id)
);

CREATE TABLE IF NOT EXISTS project_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE RESTRICT,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    project_title VARCHAR(255) NOT NULL,
    problem_statement TEXT NOT NULL,
    solution_description TEXT NOT NULL,
    technologies_used JSONB DEFAULT '[]'::jsonb NOT NULL,
    github_url TEXT NOT NULL,
    live_url TEXT,
    linkedin_url TEXT NOT NULL,
    report_doc TEXT,
    video_demo_url TEXT,
    challenges_faced TEXT NOT NULL,
    key_learnings TEXT NOT NULL,
    future_improvements TEXT,
    status submission_status_type DEFAULT 'submitted' NOT NULL,
    score NUMERIC(5,2),
    evaluator_feedback TEXT,
    evaluated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    evaluated_at TIMESTAMPTZ,
    deadline TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS custom_project_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE,
    internship_id UUID NOT NULL REFERENCES internships(id) ON DELETE RESTRICT,
    title VARCHAR(255) NOT NULL,
    problem_statement TEXT NOT NULL,
    proposed_solution TEXT NOT NULL,
    technology_stack JSONB DEFAULT '[]'::jsonb NOT NULL,
    expected_outcome TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending_approval' NOT NULL,
    admin_feedback TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 12. FINAL REPORTS, HOURS TRACKING & ATTENDANCE
-- ====================================================================

CREATE TABLE IF NOT EXISTS internship_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID UNIQUE NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    what_i_worked_on TEXT NOT NULL,
    skills_applied JSONB DEFAULT '[]'::jsonb NOT NULL,
    projects_completed JSONB DEFAULT '[]'::jsonb NOT NULL,
    challenges TEXT NOT NULL,
    key_learnings TEXT NOT NULL,
    overall_experience TEXT NOT NULL,
    future_learning_goals TEXT NOT NULL,
    submitted_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS hour_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    log_date DATE NOT NULL,
    hours_spent NUMERIC(4,2) NOT NULL CHECK (hours_spent > 0 AND hours_spent <= 24),
    activity activity_type DEFAULT 'coding' NOT NULL,
    task_or_project_ref VARCHAR(255),
    summary TEXT NOT NULL,
    verified_by_mentor BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
    session_date DATE NOT NULL,
    session_title VARCHAR(255) NOT NULL,
    status attendance_status_type DEFAULT 'present' NOT NULL,
    duration_minutes INT DEFAULT 60 NOT NULL,
    attendance_notes TEXT,
    recorded_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 13. EVALUATIONS, SCORES & MENTOR FEEDBACK
-- ====================================================================

CREATE TABLE IF NOT EXISTS evaluations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    evaluator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
    evaluation_type evaluation_type_enum DEFAULT 'final_assessment' NOT NULL,
    overall_score NUMERIC(5,2) NOT NULL,
    grade VARCHAR(50),
    recommendation VARCHAR(100) DEFAULT 'certified' NOT NULL,
    summary_comments TEXT,
    is_published BOOLEAN DEFAULT TRUE NOT NULL,
    evaluated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS evaluation_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    evaluation_id UUID NOT NULL REFERENCES evaluations(id) ON DELETE CASCADE,
    criterion_name VARCHAR(150) NOT NULL,
    max_score NUMERIC(5,2) DEFAULT 100 NOT NULL,
    score_awarded NUMERIC(5,2) NOT NULL,
    feedback TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS mentor_feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    mentor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
    feedback_type VARCHAR(100) DEFAULT 'milestone_checkin' NOT NULL,
    strengths TEXT NOT NULL,
    areas_for_improvement TEXT NOT NULL,
    action_items JSONB DEFAULT '[]'::jsonb NOT NULL,
    is_private_mentor_note BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 14. CERTIFICATION REQUIREMENTS, CREDENTIALS & PUBLIC VERIFICATION
-- ====================================================================

CREATE TABLE IF NOT EXISTS certification_requirements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    internship_id UUID UNIQUE NOT NULL REFERENCES internships(id) ON DELETE CASCADE,
    min_task_completion_rate INT DEFAULT 80 NOT NULL,
    min_project_score NUMERIC(5,2) DEFAULT 70 NOT NULL,
    min_hours_required INT DEFAULT 60 NOT NULL,
    mandatory_linkedin_post BOOLEAN DEFAULT TRUE NOT NULL,
    mandatory_final_report BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS credentials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    credential_id VARCHAR(100) UNIQUE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE SET NULL,
    internship_id UUID REFERENCES internships(id) ON DELETE RESTRICT,
    student_name_masked VARCHAR(100) NOT NULL,
    student_full_name VARCHAR(255),
    internship_title VARCHAR(255) NOT NULL,
    domain VARCHAR(150) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE,
    status credential_status_type DEFAULT 'active' NOT NULL,
    grade VARCHAR(50),
    final_score NUMERIC(5,2),
    verification_hash VARCHAR(255) UNIQUE NOT NULL,
    skills_verified JSONB DEFAULT '[]'::jsonb NOT NULL,
    certificate_pdf_url TEXT,
    qr_code_url TEXT,
    badge_url TEXT,
    revoked_reason TEXT,
    issued_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS verification_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    credential_id VARCHAR(100) NOT NULL,
    verifier_ip VARCHAR(50),
    user_agent TEXT,
    verifier_org VARCHAR(255),
    verified_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 15. GENERATED DOCUMENTS, NOTIFICATIONS & AUDIT LOGS
-- ====================================================================

CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE SET NULL,
    document_type document_type_enum NOT NULL,
    file_url TEXT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size_bytes BIGINT,
    mime_type VARCHAR(100) DEFAULT 'application/pdf',
    verification_code VARCHAR(100),
    is_accessible BOOLEAN DEFAULT TRUE NOT NULL,
    generated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cohort_id UUID REFERENCES cohorts(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    priority VARCHAR(50) DEFAULT 'normal' NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE NOT NULL,
    published_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    published_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    link_url TEXT,
    notification_type notification_type_enum DEFAULT 'system' NOT NULL,
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100) NOT NULL,
    old_data JSONB,
    new_data JSONB,
    ip_address VARCHAR(50),
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);


-- ====================================================================
-- 16. INDEXES FOR FAST SCALABLE QUERY PERFORMANCE
-- ====================================================================

CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_internships_slug ON internships(slug);
CREATE INDEX IF NOT EXISTS idx_cohorts_status ON cohorts(status);
CREATE INDEX IF NOT EXISTS idx_applications_student ON applications(student_id);
CREATE INDEX IF NOT EXISTS idx_applications_internship ON applications(internship_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(selection_status);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_cohort ON enrollments(cohort_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);
CREATE INDEX IF NOT EXISTS idx_payments_student ON payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(payment_status);
CREATE INDEX IF NOT EXISTS idx_payments_tx_ref ON payments(transaction_reference);
CREATE INDEX IF NOT EXISTS idx_tasks_internship ON tasks(internship_id);
CREATE INDEX IF NOT EXISTS idx_task_submissions_task ON task_submissions(task_id);
CREATE INDEX IF NOT EXISTS idx_task_submissions_student ON task_submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_task_submissions_enrollment ON task_submissions(enrollment_id);
CREATE INDEX IF NOT EXISTS idx_project_submissions_student ON project_submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_project_submissions_project ON project_submissions(project_id);
CREATE INDEX IF NOT EXISTS idx_credentials_id ON credentials(credential_id);
CREATE INDEX IF NOT EXISTS idx_credentials_hash ON credentials(verification_hash);
CREATE INDEX IF NOT EXISTS idx_credentials_student ON credentials(student_id);
CREATE INDEX IF NOT EXISTS idx_hour_logs_student ON hour_logs(student_id);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON notifications(recipient_id, is_read);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);


-- ====================================================================
-- 17. AUTOMATIC TIMESTAMP TRIGGERS
-- ====================================================================

DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
          AND table_type = 'BASE TABLE'
          AND table_name IN (
            'profiles', 'admin_profiles', 'domains', 'internships', 'domain_weeks',
            'cohorts', 'applications', 'enrollments', 'payments', 'tasks',
            'task_submissions', 'projects', 'project_assignments', 'project_submissions',
            'custom_project_requests', 'internship_reports', 'hour_logs', 'attendance',
            'evaluations', 'mentor_feedback', 'certification_requirements',
            'credentials', 'announcements', 'admin_settings'
          )
    LOOP
        EXECUTE format('
            DROP TRIGGER IF EXISTS trg_set_updated_at ON %I;
            CREATE TRIGGER trg_set_updated_at
            BEFORE UPDATE ON %I
            FOR EACH ROW
            EXECUTE FUNCTION set_updated_at_column();
        ', t, t);
    END LOOP;
END $$;
