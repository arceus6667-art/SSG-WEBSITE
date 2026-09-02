-- ====================================================================
-- SKILLSET GO EDUTECH — ENTERPRISE SUPABASE SECURITY MODEL
-- Migration: 20260901_complete_security_model.sql
-- Role-Based Access Control (RBAC) & Row Level Security (RLS)
-- ====================================================================

-- 1. EXTEND ROLE ENUM
DO $$ BEGIN
    ALTER TYPE user_role_type ADD VALUE IF NOT EXISTS 'reviewer';
EXCEPTION WHEN others THEN null; END $$;

-- 2. MENTOR / REVIEWER ASSIGNMENT TABLES
CREATE TABLE IF NOT EXISTS mentor_cohort_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mentor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_mentor_cohort UNIQUE (mentor_id, cohort_id)
);

CREATE TABLE IF NOT EXISTS mentor_student_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mentor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_mentor_student UNIQUE (mentor_id, student_id, enrollment_id)
);

ALTER TABLE mentor_cohort_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentor_student_assignments ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_mentor_cohort_mentor ON mentor_cohort_assignments(mentor_id);
CREATE INDEX IF NOT EXISTS idx_mentor_cohort_cohort ON mentor_cohort_assignments(cohort_id);
CREATE INDEX IF NOT EXISTS idx_mentor_student_mentor ON mentor_student_assignments(mentor_id);
CREATE INDEX IF NOT EXISTS idx_mentor_student_student ON mentor_student_assignments(student_id);


-- ====================================================================
-- 3. SECURITY DEFINER HELPER FUNCTIONS (Zero Frontend Trust)
-- ====================================================================

-- Get current authenticated user's verified role from database
CREATE OR REPLACE FUNCTION current_user_role()
RETURNS user_role_type AS $$
DECLARE
    v_role user_role_type;
BEGIN
    SELECT role INTO v_role
    FROM public.profiles
    WHERE id = auth.uid()
      AND status = 'active'
      AND is_deleted = FALSE;
    
    RETURN COALESCE(v_role, 'student'::user_role_type);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Check if user is Super Admin
CREATE OR REPLACE FUNCTION is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid()
          AND role = 'super_admin'
          AND status = 'active'
          AND is_deleted = FALSE
    );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Check if user is Admin or Super Admin
CREATE OR REPLACE FUNCTION is_admin_or_super()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid()
          AND role IN ('admin', 'super_admin')
          AND status = 'active'
          AND is_deleted = FALSE
    );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Check if user is Staff (Admin, Super Admin, Mentor, Reviewer)
CREATE OR REPLACE FUNCTION is_staff()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid()
          AND role IN ('admin', 'super_admin', 'mentor', 'reviewer')
          AND status = 'active'
          AND is_deleted = FALSE
    );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Check if mentor/reviewer is assigned to a specific student or cohort
CREATE OR REPLACE FUNCTION is_assigned_mentor_for_student(p_student_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    IF is_admin_or_super() THEN
        RETURN TRUE;
    END IF;

    RETURN EXISTS (
        SELECT 1 FROM public.mentor_student_assignments
        WHERE mentor_id = auth.uid()
          AND student_id = p_student_id
    ) OR EXISTS (
        SELECT 1 FROM public.enrollments e
        JOIN public.mentor_cohort_assignments mca ON mca.cohort_id = e.cohort_id
        WHERE e.student_id = p_student_id
          AND mca.mentor_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;


-- ====================================================================
-- 4. PRIVILEGE ESCALATION PREVENTION TRIGGERS
-- ====================================================================

-- Trigger: Prevent students from changing their role, status, or soft deletion
CREATE OR REPLACE FUNCTION protect_profile_sensitive_fields()
RETURNS TRIGGER AS $$
BEGIN
    -- If user is updating their own profile and is NOT a super admin
    IF auth.uid() = OLD.id AND NOT is_super_admin() THEN
        IF NEW.role <> OLD.role THEN
            RAISE EXCEPTION 'Unauthorized: You cannot modify your own system role.';
        END IF;
        IF NEW.status <> OLD.status THEN
            RAISE EXCEPTION 'Unauthorized: You cannot modify your account status.';
        END IF;
        IF NEW.is_deleted <> OLD.is_deleted THEN
            RAISE EXCEPTION 'Unauthorized: You cannot modify deletion flags.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_profile_fields ON profiles;
CREATE TRIGGER trg_protect_profile_fields
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION protect_profile_sensitive_fields();


-- Trigger: Prevent students from falsifying scores, feedback, or verification status
CREATE OR REPLACE FUNCTION protect_submission_grading_fields()
RETURNS TRIGGER AS $$
BEGIN
    -- If actor is student (not staff)
    IF NOT is_staff() THEN
        IF NEW.score IS DISTINCT FROM OLD.score THEN
            RAISE EXCEPTION 'Unauthorized: Students cannot modify submission scores.';
        END IF;
        IF NEW.evaluator_feedback IS DISTINCT FROM OLD.evaluator_feedback THEN
            RAISE EXCEPTION 'Unauthorized: Students cannot modify mentor feedback.';
        END IF;
        IF NEW.evaluated_by IS DISTINCT FROM OLD.evaluated_by THEN
            RAISE EXCEPTION 'Unauthorized: Students cannot set the evaluator reference.';
        END IF;
        IF NEW.evaluated_at IS DISTINCT FROM OLD.evaluated_at THEN
            RAISE EXCEPTION 'Unauthorized: Students cannot set evaluation timestamps.';
        END IF;
        IF NEW.status IN ('approved', 'rejected') AND OLD.status NOT IN ('approved', 'rejected') THEN
            RAISE EXCEPTION 'Unauthorized: Only mentors or administrators can approve submissions.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_task_sub_grading ON task_submissions;
CREATE TRIGGER trg_protect_task_sub_grading
BEFORE UPDATE ON task_submissions
FOR EACH ROW
EXECUTE FUNCTION protect_submission_grading_fields();

DROP TRIGGER IF EXISTS trg_protect_proj_sub_grading ON project_submissions;
CREATE TRIGGER trg_protect_proj_sub_grading
BEFORE UPDATE ON project_submissions
FOR EACH ROW
EXECUTE FUNCTION protect_submission_grading_fields();


-- Trigger: Prevent students from approving their own payments
CREATE OR REPLACE FUNCTION protect_payment_status_fields()
RETURNS TRIGGER AS $$
BEGIN
    IF NOT is_admin_or_super() THEN
        IF NEW.payment_status <> OLD.payment_status THEN
            RAISE EXCEPTION 'Unauthorized: Only financial administrators can verify payments.';
        END IF;
        IF NEW.verified_by IS DISTINCT FROM OLD.verified_by OR NEW.verified_at IS DISTINCT FROM OLD.verified_at THEN
            RAISE EXCEPTION 'Unauthorized: Payment verification metadata is protected.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_payments ON payments;
CREATE TRIGGER trg_protect_payments
BEFORE UPDATE ON payments
FOR EACH ROW
EXECUTE FUNCTION protect_payment_status_fields();


-- ====================================================================
-- 5. COMPREHENSIVE ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

-- --------------------------------------------------------------------
-- 5.1 PROFILES & ADMIN PROFILES
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins have full access to profiles" ON profiles;

CREATE POLICY "profiles_select_policy"
    ON profiles FOR SELECT
    USING (
        auth.uid() = id
        OR is_admin_or_super()
        OR (is_staff() AND is_assigned_mentor_for_student(id))
    );

CREATE POLICY "profiles_update_policy"
    ON profiles FOR UPDATE
    USING (auth.uid() = id OR is_admin_or_super())
    WITH CHECK (auth.uid() = id OR is_admin_or_super());

CREATE POLICY "profiles_admin_all_policy"
    ON profiles FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "admin_profiles_super_admin_only"
    ON admin_profiles FOR ALL
    USING (is_super_admin());

CREATE POLICY "admin_profiles_self_read"
    ON admin_profiles FOR SELECT
    USING (profile_id = auth.uid());


-- --------------------------------------------------------------------
-- 5.2 DOMAINS, INTERNSHIPS, DOMAIN WEEKS, TASKS & PROJECTS
-- --------------------------------------------------------------------
CREATE POLICY "public_read_domains"
    ON domains FOR SELECT
    USING (is_active = TRUE OR is_staff());

CREATE POLICY "admins_manage_domains"
    ON domains FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "public_read_internships"
    ON internships FOR SELECT
    USING ((is_active = TRUE AND is_deleted = FALSE) OR is_staff());

CREATE POLICY "admins_manage_internships"
    ON internships FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "public_read_domain_weeks"
    ON domain_weeks FOR SELECT
    USING (TRUE);

CREATE POLICY "admins_manage_domain_weeks"
    ON domain_weeks FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "public_read_cohorts"
    ON cohorts FOR SELECT
    USING (status IN ('Upcoming', 'Open', 'Active', 'Completed') OR is_staff());

CREATE POLICY "admins_manage_cohorts"
    ON cohorts FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "public_read_tasks"
    ON tasks FOR SELECT
    USING (is_published = TRUE OR is_staff());

CREATE POLICY "admins_manage_tasks"
    ON tasks FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "public_read_projects"
    ON projects FOR SELECT
    USING (is_active = TRUE OR is_staff());

CREATE POLICY "admins_manage_projects"
    ON projects FOR ALL
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.3 APPLICATIONS
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students can create and view own applications" ON applications;
DROP POLICY IF EXISTS "Students can view own applications" ON applications;
DROP POLICY IF EXISTS "Admins manage applications" ON applications;

CREATE POLICY "applications_student_insert"
    ON applications FOR INSERT
    WITH CHECK (
        (auth.uid() = student_id OR student_id IS NULL)
        AND selection_status = 'submitted'
    );

CREATE POLICY "applications_student_select"
    ON applications FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super()
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "applications_admin_all"
    ON applications FOR ALL
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.4 ENROLLMENTS
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students can view own enrollments" ON enrollments;
DROP POLICY IF EXISTS "Admins manage enrollments" ON enrollments;

CREATE POLICY "enrollments_student_select"
    ON enrollments FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super()
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "enrollments_staff_update"
    ON enrollments FOR UPDATE
    USING (
        is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "enrollments_admin_all"
    ON enrollments FOR ALL
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.5 PAYMENTS (Financial Security - Admins & Self Only)
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students can view and create own payments" ON payments;
DROP POLICY IF EXISTS "Students can insert own payment record" ON payments;
DROP POLICY IF EXISTS "Admins manage payments" ON payments;

CREATE POLICY "payments_student_select"
    ON payments FOR SELECT
    USING (auth.uid() = student_id OR is_admin_or_super());

CREATE POLICY "payments_student_insert"
    ON payments FOR INSERT
    WITH CHECK (
        auth.uid() = student_id 
        AND payment_status = 'pending'
    );

CREATE POLICY "payments_admin_all"
    ON payments FOR ALL
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.6 SUBMISSIONS (Tasks & Projects)
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students can view and manage own task submissions" ON task_submissions;
DROP POLICY IF EXISTS "Students can create own task submissions" ON task_submissions;
DROP POLICY IF EXISTS "Students can update own task submissions" ON task_submissions;
DROP POLICY IF EXISTS "Admins manage task submissions" ON task_submissions;
DROP POLICY IF EXISTS "Students can view and submit own project submissions" ON project_submissions;
DROP POLICY IF EXISTS "Students can insert own project submissions" ON project_submissions;
DROP POLICY IF EXISTS "Students can update own project submissions" ON project_submissions;
DROP POLICY IF EXISTS "Admins manage project submissions" ON project_submissions;

-- Task Submissions
CREATE POLICY "task_sub_student_select"
    ON task_submissions FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "task_sub_student_insert"
    ON task_submissions FOR INSERT
    WITH CHECK (
        auth.uid() = student_id 
        AND score IS NULL 
        AND evaluated_by IS NULL
    );

CREATE POLICY "task_sub_student_update"
    ON task_submissions FOR UPDATE
    USING (auth.uid() = student_id AND status IN ('draft', 'submitted', 'revision_requested'))
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "task_sub_staff_grade"
    ON task_submissions FOR UPDATE
    USING (
        is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "task_sub_admin_all"
    ON task_submissions FOR ALL
    USING (is_admin_or_super());

-- Project Submissions
CREATE POLICY "proj_sub_student_select"
    ON project_submissions FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "proj_sub_student_insert"
    ON project_submissions FOR INSERT
    WITH CHECK (
        auth.uid() = student_id 
        AND score IS NULL 
        AND evaluated_by IS NULL
    );

CREATE POLICY "proj_sub_student_update"
    ON project_submissions FOR UPDATE
    USING (auth.uid() = student_id AND status IN ('draft', 'submitted', 'revision_requested'))
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "proj_sub_staff_grade"
    ON project_submissions FOR UPDATE
    USING (
        is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "proj_sub_admin_all"
    ON project_submissions FOR ALL
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.7 HOURS TRACKING, ATTENDANCE & INTERNSHIP REPORTS
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students manage own hour logs" ON hour_logs;
DROP POLICY IF EXISTS "Students manage own internship reports" ON internship_reports;

CREATE POLICY "hour_logs_student_select"
    ON hour_logs FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "hour_logs_student_insert"
    ON hour_logs FOR INSERT
    WITH CHECK (auth.uid() = student_id AND verified_by_mentor = FALSE);

CREATE POLICY "hour_logs_student_update"
    ON hour_logs FOR UPDATE
    USING (auth.uid() = student_id AND verified_by_mentor = FALSE)
    WITH CHECK (auth.uid() = student_id AND verified_by_mentor = FALSE);

CREATE POLICY "hour_logs_staff_verify"
    ON hour_logs FOR UPDATE
    USING (is_admin_or_super() OR (is_staff() AND is_assigned_mentor_for_student(student_id)));

CREATE POLICY "hour_logs_admin_all"
    ON hour_logs FOR ALL
    USING (is_admin_or_super());

-- Attendance
CREATE POLICY "attendance_student_select"
    ON attendance FOR SELECT
    USING (
        auth.uid() = student_id 
        OR is_admin_or_super() 
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "attendance_staff_manage"
    ON attendance FOR ALL
    USING (is_admin_or_super() OR is_staff());

-- Reports
CREATE POLICY "reports_student_manage"
    ON internship_reports FOR ALL
    USING (auth.uid() = student_id OR is_admin_or_super())
    WITH CHECK (auth.uid() = student_id OR is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.8 EVALUATIONS, SCORES & MENTOR FEEDBACK
-- --------------------------------------------------------------------
CREATE POLICY "evaluations_student_select"
    ON evaluations FOR SELECT
    USING (
        (auth.uid() = student_id AND is_published = TRUE)
        OR is_admin_or_super()
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "evaluations_staff_manage"
    ON evaluations FOR ALL
    USING (is_admin_or_super() OR (is_staff() AND is_assigned_mentor_for_student(student_id)));

CREATE POLICY "eval_scores_student_select"
    ON evaluation_scores FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM evaluations e 
            WHERE e.id = evaluation_id 
              AND ((e.student_id = auth.uid() AND e.is_published = TRUE) OR is_staff())
        )
    );

CREATE POLICY "eval_scores_staff_manage"
    ON evaluation_scores FOR ALL
    USING (is_staff());

-- Mentor Feedback (Privacy Guard: Students CANNOT see private mentor notes)
CREATE POLICY "feedback_student_select"
    ON mentor_feedback FOR SELECT
    USING (
        (auth.uid() = student_id AND is_private_mentor_note = FALSE)
        OR is_admin_or_super()
        OR (is_staff() AND is_assigned_mentor_for_student(student_id))
    );

CREATE POLICY "feedback_staff_manage"
    ON mentor_feedback FOR ALL
    USING (is_admin_or_super() OR (is_staff() AND is_assigned_mentor_for_student(student_id)));


-- --------------------------------------------------------------------
-- 5.9 CREDENTIALS & PUBLIC VERIFICATION
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Public read active credentials for verification" ON credentials;
DROP POLICY IF EXISTS "Admins manage credentials" ON credentials;
DROP POLICY IF EXISTS "Public can insert verification logs" ON verification_records;
DROP POLICY IF EXISTS "Admins can view verification records" ON verification_records;

-- Public can verify active credentials without revealing student PII
CREATE POLICY "credentials_public_verify"
    ON credentials FOR SELECT
    USING (status = 'active' OR auth.uid() = student_id OR is_admin_or_super());

CREATE POLICY "credentials_admin_manage"
    ON credentials FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "verification_records_public_insert"
    ON verification_records FOR INSERT
    WITH CHECK (TRUE);

CREATE POLICY "verification_records_admin_select"
    ON verification_records FOR SELECT
    USING (is_admin_or_super());


-- --------------------------------------------------------------------
-- 5.10 DOCUMENTS & NOTIFICATIONS
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Students can view own documents" ON documents;
DROP POLICY IF EXISTS "Admins manage documents" ON documents;
DROP POLICY IF EXISTS "Users can view and acknowledge own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can mark own notifications read" ON notifications;

CREATE POLICY "documents_student_select"
    ON documents FOR SELECT
    USING (
        (auth.uid() = student_id AND is_accessible = TRUE)
        OR is_admin_or_super()
    );

CREATE POLICY "documents_admin_manage"
    ON documents FOR ALL
    USING (is_admin_or_super());

CREATE POLICY "notifications_user_select"
    ON notifications FOR SELECT
    USING (auth.uid() = recipient_id OR is_super_admin());

CREATE POLICY "notifications_user_update"
    ON notifications FOR UPDATE
    USING (auth.uid() = recipient_id)
    WITH CHECK (auth.uid() = recipient_id);

CREATE POLICY "notifications_admin_insert"
    ON notifications FOR INSERT
    WITH CHECK (is_staff());


-- --------------------------------------------------------------------
-- 5.11 AUDIT LOGS & SETTINGS
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins can view audit logs" ON audit_logs;

CREATE POLICY "audit_logs_super_admin_select"
    ON audit_logs FOR SELECT
    USING (is_super_admin());

CREATE POLICY "admin_settings_select"
    ON admin_settings FOR SELECT
    USING (is_staff());

CREATE POLICY "admin_settings_admin_manage"
    ON admin_settings FOR ALL
    USING (is_admin_or_super());


-- ====================================================================
-- 6. SECURE STORAGE BUCKET POLICIES (Private vs Public Access)
-- ====================================================================

-- 6.1 Resumes Bucket (Private)
CREATE POLICY "resumes_student_upload"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'resumes' 
        AND (auth.uid()::text = (storage.foldername(name))[1] OR is_staff())
    );

CREATE POLICY "resumes_read_access"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'resumes' 
        AND (auth.uid()::text = (storage.foldername(name))[1] OR is_staff())
    );

-- 6.2 Payment Proofs Bucket (Financial Private - Admin/Student Only)
CREATE POLICY "payment_proofs_upload"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'payment-proofs' 
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "payment_proofs_read"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'payment-proofs' 
        AND (auth.uid()::text = (storage.foldername(name))[1] OR is_admin_or_super())
    );

-- 6.3 Submissions Bucket (Code, Video, Screenshots)
CREATE POLICY "submissions_upload"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'submissions' 
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "submissions_read"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'submissions' 
        AND (auth.uid()::text = (storage.foldername(name))[1] OR is_staff())
    );

-- 6.4 Documents Bucket (Private LOR, Offer Letters)
CREATE POLICY "documents_read"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'documents' 
        AND (auth.uid()::text = (storage.foldername(name))[1] OR is_admin_or_super())
    );

CREATE POLICY "documents_admin_upload"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id = 'documents' AND is_admin_or_super());

-- 6.5 Certificates Bucket (Public Verifiable Assets)
CREATE POLICY "certificates_public_read"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'certificates');

CREATE POLICY "certificates_admin_upload"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id = 'certificates' AND is_admin_or_super());
