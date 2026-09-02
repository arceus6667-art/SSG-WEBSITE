-- ====================================================================
-- SKILLSET GO EDUTECH — ROW LEVEL SECURITY (RLS) & STORAGE POLICIES
-- Migration: 20260901_rls_policies.sql
-- ====================================================================

-- 1. ENABLE ROW LEVEL SECURITY ON ALL TABLES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE domain_weeks ENABLE ROW LEVEL SECURITY;
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_project_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE internship_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE hour_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluation_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentor_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE certification_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;


-- 2. HELPER FUNCTION TO CHECK IF CURRENT USER IS ADMIN / MENTOR
CREATE OR REPLACE FUNCTION is_admin_or_mentor()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM profiles
        WHERE id = auth.uid()
          AND role IN ('admin', 'mentor', 'super_admin')
          AND status = 'active'
          AND is_deleted = FALSE
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 3. PROFILES POLICIES
-- Anyone authenticated can view their own profile; Admins can view all; Public can view active non-deleted profiles with masked metadata
CREATE POLICY "Users can read own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id OR is_admin_or_mentor());

CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins have full access to profiles"
    ON profiles FOR ALL
    USING (is_admin_or_mentor());


-- 4. PUBLIC CATALOG POLICIES (DOMAINS, INTERNSHIPS, COHORTS, TASKS, PROJECTS)
CREATE POLICY "Public read active domains"
    ON domains FOR SELECT
    USING (is_active = TRUE);

CREATE POLICY "Admins manage domains"
    ON domains FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Public read active internships"
    ON internships FOR SELECT
    USING (is_active = TRUE AND is_deleted = FALSE);

CREATE POLICY "Admins manage internships"
    ON internships FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Public read active cohorts"
    ON cohorts FOR SELECT
    USING (status IN ('Upcoming', 'Open', 'Active', 'Completed'));

CREATE POLICY "Admins manage cohorts"
    ON cohorts FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Public read published tasks"
    ON tasks FOR SELECT
    USING (is_published = TRUE);

CREATE POLICY "Admins manage tasks"
    ON tasks FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Public read active projects"
    ON projects FOR SELECT
    USING (is_active = TRUE);

CREATE POLICY "Admins manage projects"
    ON projects FOR ALL
    USING (is_admin_or_mentor());


-- 5. APPLICATIONS POLICIES
CREATE POLICY "Students can create and view own applications"
    ON applications FOR INSERT
    WITH CHECK (auth.uid() = student_id OR student_id IS NULL);

CREATE POLICY "Students can view own applications"
    ON applications FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Admins manage applications"
    ON applications FOR ALL
    USING (is_admin_or_mentor());


-- 6. ENROLLMENTS POLICIES
CREATE POLICY "Students can view own enrollments"
    ON enrollments FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Admins manage enrollments"
    ON enrollments FOR ALL
    USING (is_admin_or_mentor());


-- 7. PAYMENTS POLICIES
CREATE POLICY "Students can view and create own payments"
    ON payments FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Students can insert own payment record"
    ON payments FOR INSERT
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Admins manage payments"
    ON payments FOR ALL
    USING (is_admin_or_mentor());


-- 8. SUBMISSIONS POLICIES (TASKS & PROJECTS)
CREATE POLICY "Students can view and manage own task submissions"
    ON task_submissions FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Students can create own task submissions"
    ON task_submissions FOR INSERT
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can update own task submissions"
    ON task_submissions FOR UPDATE
    USING (auth.uid() = student_id)
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Admins manage task submissions"
    ON task_submissions FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Students can view and submit own project submissions"
    ON project_submissions FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Students can insert own project submissions"
    ON project_submissions FOR INSERT
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can update own project submissions"
    ON project_submissions FOR UPDATE
    USING (auth.uid() = student_id)
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Admins manage project submissions"
    ON project_submissions FOR ALL
    USING (is_admin_or_mentor());


-- 9. HOUR LOGS & INTERNSHIP REPORTS
CREATE POLICY "Students manage own hour logs"
    ON hour_logs FOR ALL
    USING (auth.uid() = student_id OR is_admin_or_mentor())
    WITH CHECK (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Students manage own internship reports"
    ON internship_reports FOR ALL
    USING (auth.uid() = student_id OR is_admin_or_mentor())
    WITH CHECK (auth.uid() = student_id OR is_admin_or_mentor());


-- 10. CREDENTIALS & PUBLIC VERIFICATION POLICIES
-- Anyone can read active credentials by credential_id or verification_hash for public verification
CREATE POLICY "Public read active credentials for verification"
    ON credentials FOR SELECT
    USING (status = 'active' OR is_admin_or_mentor() OR auth.uid() = student_id);

CREATE POLICY "Admins manage credentials"
    ON credentials FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Public can insert verification logs"
    ON verification_records FOR INSERT
    WITH CHECK (TRUE);

CREATE POLICY "Admins can view verification records"
    ON verification_records FOR SELECT
    USING (is_admin_or_mentor());


-- 11. DOCUMENTS, NOTIFICATIONS & AUDIT LOGS
CREATE POLICY "Students can view own documents"
    ON documents FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_mentor());

CREATE POLICY "Admins manage documents"
    ON documents FOR ALL
    USING (is_admin_or_mentor());

CREATE POLICY "Users can view and acknowledge own notifications"
    ON notifications FOR SELECT
    USING (auth.uid() = recipient_id OR is_admin_or_mentor());

CREATE POLICY "Users can mark own notifications read"
    ON notifications FOR UPDATE
    USING (auth.uid() = recipient_id)
    WITH CHECK (auth.uid() = recipient_id);

CREATE POLICY "Admins can view audit logs"
    ON audit_logs FOR SELECT
    USING (is_admin_or_mentor());


-- ====================================================================
-- 12. STORAGE BUCKET CONFIGURATION (Execute in Storage section)
-- ====================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES 
    ('resumes', 'resumes', false),
    ('payment-proofs', 'payment-proofs', false),
    ('submissions', 'submissions', false),
    ('certificates', 'certificates', true),
    ('documents', 'documents', false)
ON CONFLICT (id) DO NOTHING;
