-- ====================================================================
-- SKILLSET GO EDUTECH — ADMIN DASHBOARD OPERATIONAL INDEXES & VIEWS
-- Migration: 20260901_admin_dashboard_operations.sql
-- Description: High-performance composite indexes and aggregated views
--              for the Admin Operations Dashboard.
-- ====================================================================

-- 1. COMPOSITE INDEXES FOR FAST FILTERING & REPORTING
CREATE INDEX IF NOT EXISTS idx_enrollments_domain_status ON enrollments(domain, status);
CREATE INDEX IF NOT EXISTS idx_enrollments_batch_status ON enrollments(cohort_id, status);
CREATE INDEX IF NOT EXISTS idx_enrollments_progress ON enrollments(progress);
CREATE INDEX IF NOT EXISTS idx_task_submissions_status_created ON task_submissions(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_project_submissions_status_created ON project_submissions(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_status_created ON payments(payment_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_credentials_status_issued ON credentials(status, issue_date DESC);
CREATE INDEX IF NOT EXISTS idx_hour_logs_verified ON hour_logs(verified_by_mentor, hours_spent);
CREATE INDEX IF NOT EXISTS idx_applications_selection_status ON applications(selection_status, created_at DESC);

-- 2. OPERATIONAL SUMMARY VIEW
CREATE OR REPLACE VIEW vw_admin_operational_metrics AS
SELECT
    (SELECT COUNT(*) FROM applications WHERE is_deleted = false OR is_deleted IS NULL) AS total_applications,
    (SELECT COUNT(*) FROM applications WHERE selection_status IN ('shortlisted', 'accepted')) AS selected_candidates,
    (SELECT COUNT(DISTINCT student_id) FROM enrollments) AS total_enrolled_students,
    (SELECT COUNT(*) FROM enrollments WHERE status = 'Active') AS active_interns,
    (SELECT COUNT(*) FROM enrollments WHERE status = 'Completed') AS completed_interns,
    (SELECT COUNT(*) FROM enrollments WHERE status = 'Pending Payment') AS payment_pending_students,
    (SELECT COUNT(*) FROM task_submissions WHERE status IN ('submitted', 'under_review')) AS task_submissions_awaiting_review,
    (SELECT COUNT(*) FROM project_submissions WHERE status IN ('submitted', 'under_review')) AS project_submissions_awaiting_review,
    (SELECT COUNT(*) FROM credentials WHERE status = 'active') AS total_credentials_issued,
    (SELECT COUNT(*) FROM enrollments WHERE status = 'Active' AND progress < 30 AND created_at < NOW() - INTERVAL '14 days') AS students_at_risk,
    (SELECT COUNT(*) FROM project_submissions WHERE status = 'late' OR (deadline IS NOT NULL AND deadline < NOW() AND status IN ('submitted', 'draft'))) AS overdue_submissions,
    (SELECT COALESCE(SUM(hours_spent), 0) FROM hour_logs WHERE verified_by_mentor = true) AS total_verified_hours;

-- 3. DOMAIN METRICS VIEW
CREATE OR REPLACE VIEW vw_domain_performance_metrics AS
SELECT 
    e.domain,
    COUNT(DISTINCT e.student_id) AS total_students,
    COUNT(CASE WHEN e.status = 'Active' THEN 1 END) AS active_students,
    COUNT(CASE WHEN e.status = 'Completed' THEN 1 END) AS completed_students,
    ROUND(AVG(e.progress), 1) AS avg_progress,
    COALESCE(SUM(h.hours_spent), 0) AS verified_hours
FROM enrollments e
LEFT JOIN hour_logs h ON h.enrollment_id = e.id AND h.verified_by_mentor = true
GROUP BY e.domain;

-- 4. BATCH METRICS VIEW
CREATE OR REPLACE VIEW vw_cohort_performance_metrics AS
SELECT 
    c.id AS cohort_id,
    c.name AS batch_name,
    c.code AS batch_code,
    c.status AS batch_status,
    COUNT(e.id) AS total_enrolled,
    COUNT(CASE WHEN e.status = 'Active' THEN 1 END) AS active_interns,
    COUNT(CASE WHEN e.status = 'Completed' THEN 1 END) AS completed_interns,
    COUNT(CASE WHEN e.track = 'Verified' THEN 1 END) AS verified_track_count,
    ROUND(AVG(e.progress), 1) AS avg_progress
FROM cohorts c
LEFT JOIN enrollments e ON e.cohort_id = c.id
GROUP BY c.id, c.name, c.code, c.status;
