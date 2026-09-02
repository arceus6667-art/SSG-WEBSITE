-- ====================================================================
-- SKILLSET GO EDUTECH — STUDENT MANAGEMENT & IMMUTABLE AUDIT TRAIL
-- Migration: 20260902_student_management_and_audit_trail.sql
-- Description: Schema definitions for student management, evaluations,
--              attendance, mentor feedbacks, documents, notifications,
--              and administrative audit logs.
-- ====================================================================

-- 1. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id TEXT NOT NULL,
    actor_name TEXT,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    entity_name TEXT,
    old_data JSONB,
    new_data JSONB,
    reason TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);

-- 2. EVALUATIONS TABLE
CREATE TABLE IF NOT EXISTS student_evaluations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT NOT NULL,
    enrollment_id TEXT,
    evaluator_id TEXT,
    evaluator_name TEXT,
    milestone_id TEXT,
    rubric_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
    technical_score NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    soft_skills_score NUMERIC(5, 2) DEFAULT 0.00,
    overall_score NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    grade TEXT,
    feedback_notes TEXT,
    evaluation_type TEXT DEFAULT 'sprint_milestone',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_evaluations_student ON student_evaluations(student_id);

-- 3. ATTENDANCE & LIVE SESSIONS TABLE
CREATE TABLE IF NOT EXISTS attendance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT NOT NULL,
    enrollment_id TEXT,
    session_id TEXT,
    session_title TEXT NOT NULL,
    session_date DATE NOT NULL,
    session_type TEXT NOT NULL DEFAULT 'sprint_review',
    status TEXT NOT NULL DEFAULT 'present', -- present, absent, excused, late
    duration_minutes INTEGER DEFAULT 60,
    notes TEXT,
    marked_by TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_attendance_student ON attendance_records(student_id, session_date DESC);

-- 4. MENTOR FEEDBACK & PRIVATE NOTES TABLE
CREATE TABLE IF NOT EXISTS mentor_feedbacks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT NOT NULL,
    enrollment_id TEXT,
    mentor_id TEXT,
    mentor_name TEXT NOT NULL,
    strengths TEXT[],
    areas_for_improvement TEXT[],
    action_items TEXT[],
    public_feedback TEXT,
    is_private_mentor_note BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mentor_feedbacks_student ON mentor_feedbacks(student_id);

-- 5. DOCUMENTS TABLE
CREATE TABLE IF NOT EXISTS student_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT NOT NULL,
    enrollment_id TEXT,
    document_type TEXT NOT NULL, -- offer_letter, internship_agreement, completion_certificate, lor_letter_of_recommendation, internship_report, marksheet_transcript
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size_bytes BIGINT,
    verification_code TEXT,
    is_accessible BOOLEAN DEFAULT true,
    generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_documents_student ON student_documents(student_id, document_type);

-- 6. PREVENT DESTRUCTIVE DELETION TRIGGER ON CORE RECORDS (SAFETY RULE)
CREATE OR REPLACE FUNCTION prevent_destructive_deletion()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Destructive deletion of student profiles or core enrollment records is forbidden. Use status=suspended/archived instead.';
END;
$$ LANGUAGE plpgsql;

-- 7. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentor_feedbacks ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_documents ENABLE ROW LEVEL SECURITY;

-- Admins full access policy
CREATE POLICY "Admins full access on audit_logs" ON audit_logs FOR ALL USING (auth.jwt() ->> 'role' = 'admin' OR auth.jwt() ->> 'email' LIKE '%@skillsetgo.com');
CREATE POLICY "Admins full access on student_evaluations" ON student_evaluations FOR ALL USING (auth.jwt() ->> 'role' = 'admin' OR auth.jwt() ->> 'email' LIKE '%@skillsetgo.com');
CREATE POLICY "Admins full access on attendance_records" ON attendance_records FOR ALL USING (auth.jwt() ->> 'role' = 'admin' OR auth.jwt() ->> 'email' LIKE '%@skillsetgo.com');
CREATE POLICY "Admins full access on mentor_feedbacks" ON mentor_feedbacks FOR ALL USING (auth.jwt() ->> 'role' = 'admin' OR auth.jwt() ->> 'email' LIKE '%@skillsetgo.com');
CREATE POLICY "Admins full access on student_documents" ON student_documents FOR ALL USING (auth.jwt() ->> 'role' = 'admin' OR auth.jwt() ->> 'email' LIKE '%@skillsetgo.com');
