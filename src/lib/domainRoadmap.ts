// ====================================================================
// SKILLSET GO EDUTECH — DYNAMIC DOMAIN ROADMAPS & CURRICULUM
// Multi-Domain Roadmaps for AI, Full-Stack, Data Science, Cybersecurity, Cloud, Mobile, UX, etc.
// ====================================================================

import { InternshipTask } from '../types';

export interface DomainRoadmap {
  domain: string;
  domainCode: string;
  title: string;
  duration: string;
  tasks: InternshipTask[];
}

export const DOMAIN_ROADMAPS_REGISTRY: Record<string, InternshipTask[]> = {
  // 1. Artificial Intelligence & ML
  'AI': [
    {
      id: 'task-ai-1',
      internship_id: 'ai-ml',
      week: 'Week 1',
      title: 'Python Foundations, Vector Math & NumPy/Pandas Pipelines',
      description: 'Set up an isolated conda/venv environment, implement vector operations using NumPy, and perform feature engineering with Pandas.',
      is_published: true
    },
    {
      id: 'task-ai-2',
      internship_id: 'ai-ml',
      week: 'Week 2',
      title: 'Deep Learning with PyTorch & Neural Network Architecture',
      description: 'Construct convolutional and feed-forward architectures with PyTorch, implement backpropagation, and evaluate model loss curves.',
      is_published: true
    },
    {
      id: 'task-ai-3',
      internship_id: 'ai-ml',
      week: 'Week 3',
      title: 'LLM Retrieval-Augmented Generation (RAG) with Vector DBs',
      description: 'Build an end-to-end RAG question-answering service using LangChain, embeddings, ChromaDB/Pinecone, and FastAPI streaming.',
      is_published: true
    },
    {
      id: 'task-ai-4',
      internship_id: 'ai-ml',
      week: 'Week 4',
      title: 'Model Fine-Tuning with LoRA & Production Cloud Deployment',
      description: 'Fine-tune an open-source LLM using LoRA/PEFT, containerize the inference API with Docker, and deploy with public endpoint verification.',
      is_published: true
    }
  ],

  // 2. Full-Stack Web Development
  'FS': [
    {
      id: 'task-fs-1',
      internship_id: 'web-dev',
      week: 'Week 1',
      title: 'Full-Stack Architecture & RESTful API Blueprint',
      description: 'Design the relational database schema, set up Node.js/Express server structure, and implement secure JWT authentication middleware.',
      is_published: true
    },
    {
      id: 'task-fs-2',
      internship_id: 'web-dev',
      week: 'Week 2',
      title: 'React 18 Frontend, State Management & Tailwind Styling',
      description: 'Build responsive UI components with Tailwind CSS, implement client routing, and connect REST API endpoints with optimistic caching.',
      is_published: true
    },
    {
      id: 'task-fs-3',
      internship_id: 'web-dev',
      week: 'Week 3',
      title: 'PostgreSQL Database Integration & Drizzle/Prisma ORM',
      description: 'Implement complex relational database queries, migration scripts, and index optimizations for sub-millisecond query performance.',
      is_published: true
    },
    {
      id: 'task-fs-4',
      internship_id: 'web-dev',
      week: 'Week 4',
      title: 'Production CI/CD, Containerization & Cloud Run Deployment',
      description: 'Containerize the full-stack application with Docker multi-stage builds, configure GitHub Actions CI/CD, and deploy to production.',
      is_published: true
    }
  ],

  // 3. Data Science & Analytics
  'DS': [
    {
      id: 'task-ds-1',
      internship_id: 'data-science',
      week: 'Week 1',
      title: 'Exploratory Data Analysis (EDA) & Advanced SQL Aggregations',
      description: 'Clean dirty multi-source datasets, perform hypothesis testing, and execute advanced window functions and aggregations in SQL.',
      is_published: true
    },
    {
      id: 'task-ds-2',
      internship_id: 'data-science',
      week: 'Week 2',
      title: 'Predictive Machine Learning Pipelines with Scikit-Learn',
      description: 'Train classification and regression models, implement k-fold cross-validation, and tune hyperparameters with Optuna/GridSearch.',
      is_published: true
    },
    {
      id: 'task-ds-3',
      internship_id: 'data-science',
      week: 'Week 3',
      title: 'Interactive Analytics Dashboards & Executive Storytelling',
      description: 'Create real-time interactive business intelligence dashboards using Streamlit/Plotly showcasing key KPI distributions.',
      is_published: true
    },
    {
      id: 'task-ds-4',
      internship_id: 'data-science',
      week: 'Week 4',
      title: 'Model Governance, Explainability (SHAP) & Executive Summary',
      description: 'Calculate SHAP values for model interpretability, formulate executive recommendations, and deliver a comprehensive analytical report.',
      is_published: true
    }
  ],

  // 4. Cybersecurity & Ethical Hacking
  'CS': [
    {
      id: 'task-cs-1',
      internship_id: 'cybersecurity',
      week: 'Week 1',
      title: 'Network Traffic Analysis, Wireshark & Threat Modeling',
      description: 'Analyze packet captures using Wireshark, detect suspicious anomalies, and construct STRIDE threat models for web architectures.',
      is_published: true
    },
    {
      id: 'task-cs-2',
      internship_id: 'cybersecurity',
      week: 'Week 2',
      title: 'Vulnerability Scanning & OWASP Top 10 Exploitation/Mitigation',
      description: 'Audit applications against SQL injection, XSS, CSRF, and broken access controls; implement robust input sanitization.',
      is_published: true
    },
    {
      id: 'task-cs-3',
      internship_id: 'cybersecurity',
      week: 'Week 3',
      title: 'Penetration Testing, Metasploit & Privilege Escalation',
      description: 'Execute controlled penetration tests against vulnerable lab machines, document proof-of-concept exploits, and patch root holes.',
      is_published: true
    },
    {
      id: 'task-cs-4',
      internship_id: 'cybersecurity',
      week: 'Week 4',
      title: 'SOC Incident Response Playbooks & Security Compliance Audit',
      description: 'Design automated SIEM alerting rules, author a formal incident response post-mortem, and deliver an enterprise security audit.',
      is_published: true
    }
  ],

  // 5. Cloud & DevOps
  'CL': [
    {
      id: 'task-cl-1',
      internship_id: 'cloud-devops',
      week: 'Week 1',
      title: 'Linux Server Hardening & Multi-Stage Docker Containerization',
      description: 'Configure secure Linux servers, author minimal distroless Dockerfiles, and implement container health checks.',
      is_published: true
    },
    {
      id: 'task-cl-2',
      internship_id: 'cloud-devops',
      week: 'Week 2',
      title: 'Kubernetes Cluster Orchestration, Services & Ingress Routing',
      description: 'Deploy stateless and stateful microservices to Kubernetes clusters using Deployments, ConfigMaps, Secrets, and Ingress.',
      is_published: true
    },
    {
      id: 'task-cl-3',
      internship_id: 'cloud-devops',
      week: 'Week 3',
      title: 'Infrastructure as Code (IaC) with Terraform & Cloud Provisioning',
      description: 'Define reproducible cloud infrastructure using modular Terraform scripts with remote state locking in AWS/GCP.',
      is_published: true
    },
    {
      id: 'task-cl-4',
      internship_id: 'cloud-devops',
      week: 'Week 4',
      title: 'GitOps CI/CD Pipelines, Prometheus Metrics & Grafana Alerting',
      description: 'Automate build-test-deploy cycles with GitHub Actions and ArgoCD, and configure real-time Prometheus monitoring dashboards.',
      is_published: true
    }
  ]
};

/**
 * Retrieves the appropriate weekly roadmap for any selected domain.
 * If the domain is not in the pre-defined dictionary, dynamically generates
 * a tailored 4-week industry curriculum based on the domain name.
 */
export function getRoadmapForDomain(domainCodeOrName: string, internshipId: string = '1'): InternshipTask[] {
  // Check exact code in registry
  if (DOMAIN_ROADMAPS_REGISTRY[domainCodeOrName]) {
    return DOMAIN_ROADMAPS_REGISTRY[domainCodeOrName].map(t => ({
      ...t,
      internship_id: internshipId
    }));
  }

  // Check uppercase match
  const upper = domainCodeOrName.toUpperCase();
  if (DOMAIN_ROADMAPS_REGISTRY[upper]) {
    return DOMAIN_ROADMAPS_REGISTRY[upper].map(t => ({
      ...t,
      internship_id: internshipId
    }));
  }

  // Fallback to Full-Stack if WEB/FS
  if (upper === 'WEB' || upper.includes('WEB') || upper.includes('FULL')) {
    return DOMAIN_ROADMAPS_REGISTRY['FS'].map(t => ({ ...t, internship_id: internshipId }));
  }

  // Fallback to AI if AI/ML/DATA
  if (upper.includes('AI') || upper.includes('MACHINE') || upper.includes('LEARNING')) {
    return DOMAIN_ROADMAPS_REGISTRY['AI'].map(t => ({ ...t, internship_id: internshipId }));
  }

  // Dynamic 4-Week Custom Roadmap Generator for any domain
  const cleanName = domainCodeOrName.trim();
  return [
    {
      id: `task-${cleanName.toLowerCase().replace(/\s+/g, '-')}-1`,
      internship_id: internshipId,
      week: 'Week 1',
      title: `${cleanName} — Environment Setup, Core Fundamentals & Project Scaffolding`,
      description: `Establish the foundational architecture, tooling, and version-controlled repositories for the ${cleanName} track.`,
      is_published: true
    },
    {
      id: `task-${cleanName.toLowerCase().replace(/\s+/g, '-')}-2`,
      internship_id: internshipId,
      week: 'Week 2',
      title: `${cleanName} — Intermediate Component Implementation & Integration`,
      description: `Build and test key functional modules, integrate external APIs or services, and enforce modular design patterns.`,
      is_published: true
    },
    {
      id: `task-${cleanName.toLowerCase().replace(/\s+/g, '-')}-3`,
      internship_id: internshipId,
      week: 'Week 3',
      title: `${cleanName} — Advanced Capstone Architecture & Optimization`,
      description: `Implement the major domain project, apply performance optimizations, and run comprehensive automated test suites.`,
      is_published: true
    },
    {
      id: `task-${cleanName.toLowerCase().replace(/\s+/g, '-')}-4`,
      internship_id: internshipId,
      week: 'Week 4',
      title: `${cleanName} — Production Deployment, Technical Documentation & Final Review`,
      description: `Deploy the deliverable to a verifiable live production environment, author technical documentation, and submit final showcase.`,
      is_published: true
    }
  ];
}
