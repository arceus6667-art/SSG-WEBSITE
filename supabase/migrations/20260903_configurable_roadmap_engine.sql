-- ====================================================================
-- SKILLSET GO EDUTECH — CONFIGURABLE INTERNSHIP ROADMAP ENGINE SCHEMA
-- Migration: 20260903_configurable_roadmap_engine.sql
-- ====================================================================

-- 1. Create domain_roadmaps table for storing rich configurable JSON configurations per domain
CREATE TABLE IF NOT EXISTS domain_roadmaps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    domain_id UUID REFERENCES domains(id) ON DELETE CASCADE,
    domain_code VARCHAR(50) NOT NULL,
    domain_name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(150) NOT NULL,
    description TEXT,
    icon_name VARCHAR(100) DEFAULT 'BookOpen',
    duration_weeks INT DEFAULT 4 NOT NULL,
    total_estimated_hours INT DEFAULT 180 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    certification_requirements JSONB DEFAULT '{"min_task_completion_rate": 80, "min_project_score": 75, "min_hours_required": 120, "mandatory_linkedin_post": true, "mandatory_final_report": true, "recommended_certifications": []}'::jsonb NOT NULL,
    weeks_data JSONB DEFAULT '[]'::jsonb NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Index on slug and domain_code for rapid lookups
CREATE INDEX IF NOT EXISTS idx_domain_roadmaps_slug ON domain_roadmaps(slug);
CREATE INDEX IF NOT EXISTS idx_domain_roadmaps_domain_code ON domain_roadmaps(domain_code);

-- 2. Enhanced domain_weeks table with unlock condition and topics
ALTER TABLE domain_weeks ADD COLUMN IF NOT EXISTS topics JSONB DEFAULT '[]'::jsonb;
ALTER TABLE domain_weeks ADD COLUMN IF NOT EXISTS estimated_hours INT DEFAULT 30;
ALTER TABLE domain_weeks ADD COLUMN IF NOT EXISTS relative_deadline_days INT DEFAULT 7;
ALTER TABLE domain_weeks ADD COLUMN IF NOT EXISTS deadline_label VARCHAR(100);
ALTER TABLE domain_weeks ADD COLUMN IF NOT EXISTS unlock_condition JSONB DEFAULT '{"type": "immediate"}'::jsonb;

-- 3. Enhanced tasks table with code, deliverables, and rubric
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS task_code VARCHAR(50);
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS task_type VARCHAR(50) DEFAULT 'sprint_task';
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS starter_code_url TEXT;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS required_deliverables JSONB DEFAULT '[]'::jsonb;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS rubric_criteria JSONB DEFAULT '[]'::jsonb;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS unlock_condition JSONB DEFAULT '{"type": "immediate"}'::jsonb;

-- 4. Enable RLS and define policies for domain_roadmaps
ALTER TABLE domain_roadmaps ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active domain roadmaps
CREATE POLICY "Public read active domain roadmaps"
    ON domain_roadmaps FOR SELECT
    USING (is_active = TRUE);

-- Allow authenticated admins full access to create/update/delete roadmaps
CREATE POLICY "Admins full access to domain roadmaps"
    ON domain_roadmaps FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid()
            AND profiles.role IN ('admin', 'super_admin')
        )
    );

-- Comments for schema documentation
COMMENT ON TABLE domain_roadmaps IS 'Stores dynamic, configurable internship roadmaps with week curricula, tasks, projects, unlock conditions, and certification requirements.';
