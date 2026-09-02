-- ====================================================================
-- SKILLSET GO EDUTECH — PRODUCTION SEED DATA (DOMAINS, TASKS, PROJECTS)
-- Migration: 20260901_seed_domains_data.sql
-- ====================================================================

-- 1. INSERT CORE DOMAINS
INSERT INTO domains (id, name, slug, category, description, is_active)
VALUES
    ('d0000001-0000-0000-0000-000000000001', 'Artificial Intelligence & Machine Learning', 'ai-ml', 'AI & Data', 'Master neural networks, PyTorch, LLMs, and RAG architectures.', true),
    ('d0000002-0000-0000-0000-000000000002', 'Full Stack Web Development', 'full-stack-web-dev', 'Software Engineering', 'Build enterprise scalable full stack web applications with React, Node.js, and PostgreSQL.', true),
    ('d0000003-0000-0000-0000-000000000003', 'Data Science & Analytics', 'data-science', 'AI & Data', 'Perform exploratory data analysis, statistical modeling, and interactive dashboards.', true),
    ('d0000004-0000-0000-0000-000000000004', 'Cloud Computing & DevOps', 'cloud-devops', 'Infrastructure', 'Implement Docker containerization, Kubernetes clusters, and automated CI/CD pipelines.', true),
    ('d0000005-0000-0000-0000-000000000005', 'Cybersecurity & Ethical Hacking', 'cybersecurity', 'Security', 'Conduct vulnerability assessments, network penetration testing, and security hardening.', true),
    ('d0000006-0000-0000-0000-000000000006', 'Mobile App Development (Flutter/React Native)', 'mobile-app-dev', 'Software Engineering', 'Design cross-platform native iOS & Android applications with offline synchronization.', true),
    ('d0000007-0000-0000-0000-000000000007', 'UI/UX Design & Product Strategy', 'ui-ux-design', 'Design', 'Create end-to-end Figma design systems, interactive prototypes, and usability testing studies.', true),
    ('d0000008-0000-0000-0000-000000000008', 'Internet of Things (IoT) & Embedded Systems', 'iot-embedded', 'Hardware & IoT', 'Program microcontrollers, sensor integration, and MQTT cloud telemetry brokers.', true),
    ('d0000009-0000-0000-0000-000000000009', 'Blockchain & Web3 Engineering', 'blockchain-web3', 'Emerging Tech', 'Develop smart contracts in Solidity, decentralised applications (dApps), and token economics.', true),
    ('d0000010-0000-0000-0000-000000000010', 'Generative AI & Prompt Engineering', 'genai-prompt-eng', 'AI & Data', 'Build agentic workflows with LangChain, multimodal LLM pipelines, and vector databases.', true)
ON CONFLICT (slug) DO UPDATE 
SET name = EXCLUDED.name, description = EXCLUDED.description, is_active = EXCLUDED.is_active;


-- 2. INSERT INTERNSHIP PROGRAMS
INSERT INTO internships (
    id, domain_id, title, slug, domain, duration, mode, project_count, fee, 
    free_available, verified_available, description, eligibility, skills, 
    pricing, what_you_will_build, how_it_works, is_active
)
VALUES
(
    '00000000-0000-0000-0000-000000000001',
    'd0000002-0000-0000-0000-000000000002',
    'Full Stack Web Development Internship',
    'full-stack-web-development-internship',
    'Software Engineering',
    '30 Days',
    '100% Virtual & Self-Paced',
    2,
    '₹1,999',
    true,
    true,
    'Build production-ready, scalable web applications with React 19, TypeScript, Node.js, Express, PostgreSQL, and Tailwind CSS. Complete weekly milestone assignments and deploy enterprise applications with verified certification.',
    'B.Tech / BCA / MCA / BSc CS / Self-taught developers with basic JS knowledge.',
    '["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "Git", "REST APIs", "Vercel"]'::jsonb,
    '{"free": "₹0", "verified": "₹1,999"}'::jsonb,
    '["Full-Stack E-Commerce Platform with Cart & Payment Gateway", "Real-Time Collaborative Project Management Kanban Board", "Production Cloud Deployment Pipeline with Docker & CI/CD"]'::jsonb,
    '["Week 1: Architecture Setup & Modern React 19 State Patterns", "Week 2: Backend RESTful API Development & JWT Security", "Week 3: Database Schema Migration & Major Capstone Development", "Week 4: Production Deployment, Code Review & Certificate Verification"]'::jsonb,
    true
),
(
    '00000000-0000-0000-0000-000000000002',
    'd0000001-0000-0000-0000-000000000001',
    'Artificial Intelligence & Machine Learning Internship',
    'ai-ml-internship',
    'AI & Data',
    '30 Days',
    '100% Virtual & Self-Paced',
    2,
    '₹1,999',
    true,
    true,
    'Dive deep into cutting-edge Machine Learning and Deep Learning architectures. Implement neural networks with PyTorch, build Retrieval-Augmented Generation (RAG) applications with LangChain, and deploy AI models to production.',
    'Open to all students with basic Python fundamentals.',
    '["Python", "PyTorch", "Scikit-Learn", "LangChain", "Vector Databases", "Hugging Face", "FastAPI", "Pandas"]'::jsonb,
    '{"free": "₹0", "verified": "₹1,999"}'::jsonb,
    '["Custom Knowledge-Base RAG Question Answering System", "Multimodal Image Classifier & Sentiment Analysis Pipeline", "Production LLM REST API Deployment with FastAPI & Docker"]'::jsonb,
    '["Week 1: NumPy, Pandas, Vector Math & Exploratory Analysis", "Week 2: Deep Learning with PyTorch & Neural Networks", "Week 3: LLM Chains, Embeddings & Vector Database Indexing", "Week 4: Capstone AI App Deployment & Comprehensive Evaluation"]'::jsonb,
    true
)
ON CONFLICT (slug) DO UPDATE
SET title = EXCLUDED.title, skills = EXCLUDED.skills, description = EXCLUDED.description;


-- 3. INSERT WEEKLY TASKS FOR FULL STACK
INSERT INTO tasks (internship_id, week_number, week, title, description, instructions, max_score, is_mandatory, is_published)
VALUES
(
    '00000000-0000-0000-0000-000000000001',
    1,
    'Week 1',
    'Architecture Setup & RESTful API Blueprint',
    'Design the database schema, setup Node.js/Express server structure, and implement secure JWT authentication middleware.',
    'Submit GitHub repository link with completed README and passing test routes.',
    100,
    true,
    true
),
(
    '00000000-0000-0000-0000-000000000001',
    2,
    'Week 2',
    'React Frontend & Component State Management',
    'Build responsive UI components with Tailwind CSS, integrate React state hooks, and connect backend REST API endpoints.',
    'Submit GitHub repository and live preview link demonstrating interactive components.',
    100,
    true,
    true
),
(
    '00000000-0000-0000-0000-000000000001',
    3,
    'Week 3',
    'PostgreSQL Database Integration & ORM Models',
    'Implement relational database queries, migration scripts, and optimized indexes for fast query performance.',
    'Submit SQL migration script and API endpoints interacting with persistent database.',
    100,
    true,
    true
),
(
    '00000000-0000-0000-0000-000000000001',
    4,
    'Week 4',
    'Production Deployment & CI/CD Pipeline',
    'Containerize the application, set up GitHub Actions CI/CD pipeline, and deploy live to production hosting.',
    'Submit live production URL and verified test credentials.',
    100,
    true,
    true
)
ON CONFLICT DO NOTHING;


-- 4. INSERT MAJOR PROJECTS
INSERT INTO projects (
    id, internship_id, title, difficulty, expected_outcome, suggested_technologies, 
    required_deliverables, estimated_effort, description, problem_statement, is_active
)
VALUES
(
    'p0000001-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001',
    'Full-Stack E-Commerce Platform with Payment Integration',
    'Intermediate',
    'A fully functional e-commerce web platform with product catalog, cart, user authentication, order processing, and payment checkout flow.',
    '["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"]'::jsonb,
    '["GitHub Repository with clean commits", "Live working web URL", "LinkedIn Showcase post with demo video", "Project Technical Documentation PDF"]'::jsonb,
    '20-25 Hours',
    'Build and deploy a responsive multi-page e-commerce application with inventory tracking, user profiles, and order tracking.',
    'Online retailers need fast, reliable web platforms that provide frictionless checkout and responsive catalog browsing.',
    true
),
(
    'p0000002-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001',
    'Real-Time Collaborative Project Management Kanban Board',
    'Advanced',
    'A Trello/Jira-style board featuring drag-and-drop task movement, multi-user real-time sync, column customization, and activity history.',
    '["React", "TypeScript", "Tailwind CSS", "PostgreSQL", "WebSockets/Supabase Realtime"]'::jsonb,
    '["GitHub Repository", "Live deployed URL", "Demo recording", "Architecture diagram"]'::jsonb,
    '20-25 Hours',
    'Develop a real-time collaborative workspace allowing team members to assign tasks, set deadlines, and track milestones interactively.',
    'Remote engineering teams need lightweight, high-performance collaborative boards with real-time updates without page reloads.',
    true
)
ON CONFLICT DO NOTHING;


-- 5. INSERT DEFAULT COHORT (BATCH 2026-01)
INSERT INTO cohorts (
    id, name, code, internship_id, internship_title, start_date, end_date, 
    enrollment_deadline, max_capacity, status
)
VALUES
(
    'c0000001-0000-0000-0000-000000000001',
    'Batch 2026-A (Spring Cohort)',
    'BATCH-2026-A',
    '00000000-0000-0000-0000-000000000001',
    'Full Stack Web Development Internship',
    '2026-09-01',
    '2026-09-30',
    '2026-09-05 23:59:59+00',
    500,
    'Active'
)
ON CONFLICT (code) DO NOTHING;


-- 6. INSERT CERTIFICATION REQUIREMENTS
INSERT INTO certification_requirements (
    internship_id, min_task_completion_rate, min_project_score, min_hours_required, 
    mandatory_linkedin_post, mandatory_final_report
)
VALUES
(
    '00000000-0000-0000-0000-000000000001',
    80,
    70.00,
    60,
    true,
    true
)
ON CONFLICT (internship_id) DO NOTHING;
