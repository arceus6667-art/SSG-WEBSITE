/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import { Internship, Credential } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'YOUR_SUPABASE_URL' && 
  supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY'
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Fallback data for 10 internship domains & sample credentials
export const FALLBACK_INTERNSHIPS: Internship[] = [
  {
    id: '1',
    title: 'Full Stack Web Development Internship',
    slug: 'full-stack-web-development',
    domain: 'Software Engineering',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹2,499',
    free_available: true,
    verified_available: true,
    description: 'Build production-grade web applications from scratch using React, Node.js, Express, and PostgreSQL. Master modern API design, state management, and cloud deployment.',
    eligibility: 'Open to all college students & recent grads with basic programming knowledge.',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL'],
    pricing: {
      free: 'Free Core Access (Self-paced learning & project tasks)',
      verified: '₹2,499 Verified Certificate & Industry Mentor Review'
    },
    what_you_will_build: [
      'E-Commerce Microservices Platform with Cart & Checkout',
      'Real-time Collaborative Task Management Board',
      'Secure RESTful API Gateway with JWT Authentication',
      'Production Deployment & CI/CD Pipeline on Cloud Run'
    ],
    how_it_works: [
      'Enroll in the domain and access the structured project briefs.',
      'Build code modules independently or with peer collaboration.',
      'Submit your GitHub repository for automated checks and mentor feedback.',
      'Graduate with verified credentials on the SKILL SET GO network.'
    ],
    is_active: true
  },
  {
    id: '2',
    title: 'AI & Machine Learning Engineering',
    slug: 'ai-machine-learning-engineering',
    domain: 'Artificial Intelligence',
    duration: '10 Weeks',
    mode: 'Remote / Flexible',
    project_count: 5,
    fee: 'Free / Verified ₹2,999',
    free_available: true,
    verified_available: true,
    description: 'Dive deep into modern machine learning pipelines, Large Language Model integration, computer vision, and fine-tuning transformer models for real-world business problems.',
    eligibility: 'Python proficiency and basic linear algebra/statistics understanding.',
    skills: ['Python', 'PyTorch', 'Hugging Face', 'FastAPI', 'LangChain', 'OpenAI/Gemini APIs'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,999 Verified Certificate & AI Portfolio Review'
    },
    what_you_will_build: [
      'Custom RAG (Retrieval-Augmented Generation) Knowledge Assistant',
      'Real-time Sentiment Analysis & Customer Support Chatbot',
      'Image Classification Pipeline using Convolutional Neural Networks',
      'Fine-tuned Open Source LLM Deployment on Cloud Infrastructure'
    ],
    how_it_works: [
      'Review foundational AI papers and dataset preparation guidelines.',
      'Train, evaluate, and optimize models in Python notebooks.',
      'Deploy models via FastAPI endpoints wrapped in a modern web UI.',
      'Get your AI projects verified and showcased on your resume.'
    ],
    is_active: true
  },
  {
    id: '3',
    title: 'Cloud & DevOps Architecture',
    slug: 'cloud-devops-architecture',
    domain: 'Cloud Computing',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹2,499',
    free_available: true,
    verified_available: true,
    description: 'Master containerization, infrastructure as code, Kubernetes orchestration, and automated CI/CD pipelines on major cloud platforms.',
    eligibility: 'Basic Linux command line knowledge and networking fundamentals.',
    skills: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS / GCP', 'Linux'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,499 Verified Certificate & DevOps Badge'
    },
    what_you_will_build: [
      'Multi-container Microservices App containerized with Docker',
      'Automated GitHub Actions CI/CD Pipeline with Automated Testing',
      'Kubernetes Cluster Deployment with Helm Charts & Ingress',
      'Infrastructure Provisioning using Terraform scripts'
    ],
    how_it_works: [
      'Follow step-by-step infrastructure labs and architecture blueprints.',
      'Build resilient containerized clusters in sandbox cloud accounts.',
      'Run automated deployment checks against staging environments.',
      'Earn verified credentials in cloud architecture mastery.'
    ],
    is_active: true
  },
  {
    id: '4',
    title: 'UI/UX Product Design & Research',
    slug: 'ui-ux-product-design',
    domain: 'Design',
    duration: '6 Weeks',
    mode: 'Remote / Flexible',
    project_count: 3,
    fee: 'Free / Verified ₹1,999',
    free_available: true,
    verified_available: true,
    description: 'Learn human-centered design thinking, user research methodologies, wireframing, high-fidelity prototyping in Figma, and design systems.',
    eligibility: 'Open to creative thinkers, designers, and developers.',
    skills: ['Figma', 'User Research', 'Wireframing', 'Design Systems', 'Prototyping', 'Usability Testing'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹1,999 Verified Design Certificate & Portfolio Review'
    },
    what_you_will_build: [
      'Comprehensive Mobile Banking App Design System & UI Kit',
      'End-to-End SaaS Dashboard UX Case Study with User Research',
      'Interactive High-Fidelity Prototype with Micro-interactions'
    ],
    how_it_works: [
      'Conduct user interviews and synthesize research into empathy maps.',
      'Design wireframes and scalable component-driven Figma systems.',
      'Publish your case study and receive professional design critique.',
      'Receive verified professional credential.'
    ],
    is_active: true
  },
  {
    id: '5',
    title: 'Cyber Security & Ethical Hacking',
    slug: 'cyber-security-ethical-hacking',
    domain: 'Security',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹2,499',
    free_available: true,
    verified_available: true,
    description: 'Explore network security, penetration testing methodologies, OWASP Top 10 web vulnerabilities, and defensive cryptography.',
    eligibility: 'Basic networking and operating system knowledge.',
    skills: ['Network Security', 'Penetration Testing', 'OWASP Top 10', 'Wireshark', 'Burp Suite', 'Linux'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,499 Verified Security Analyst Badge'
    },
    what_you_will_build: [
      'Vulnerable Web App Assessment & Penetration Testing Report',
      'Network Traffic Analyzer & Intrusion Detection Script',
      'Secure Authentication & Encryption Wrapper Implementation'
    ],
    how_it_works: [
      'Study security vulnerabilities in isolated lab environments.',
      'Perform simulated penetration testing and vulnerability scans.',
      'Draft remediation reports following industry standards.',
      'Graduate with verified cybersecurity credentials.'
    ],
    is_active: true
  },
  {
    id: '6',
    title: 'Mobile App Development (Flutter & React Native)',
    slug: 'mobile-app-development',
    domain: 'Mobile Engineering',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹2,499',
    free_available: true,
    verified_available: true,
    description: 'Build cross-platform iOS and Android applications with smooth navigation, native device API integrations, and offline state persistence.',
    eligibility: 'Basic JavaScript or Dart understanding.',
    skills: ['React Native', 'Flutter', 'Dart', 'State Management', 'REST APIs', 'Firebase'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,499 Verified Mobile Developer Credential'
    },
    what_you_will_build: [
      'Fitness Tracking Mobile App with Accelerometer & Local Storage',
      'Food Delivery App with Real-time Map Integration & Cart',
      'Social Media Feed App with Offline Caching'
    ],
    how_it_works: [
      'Set up cross-platform toolchains and component layouts.',
      'Integrate device hardware sensors and backend APIs.',
      'Test apps across virtual emulators and physical devices.',
      'Submit project source code for credential verification.'
    ],
    is_active: true
  },
  {
    id: '7',
    title: 'Data Science & Advanced Analytics',
    slug: 'data-science-advanced-analytics',
    domain: 'Data Science',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹2,499',
    free_available: true,
    verified_available: true,
    description: 'Master exploratory data analysis, statistical modeling, data visualization in D3/Python, and predictive forecasting.',
    eligibility: 'Python basics and mathematical curiosity.',
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Tableau', 'Scikit-Learn'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,499 Verified Data Scientist Credential'
    },
    what_you_will_build: [
      'Retail Sales Predictive Forecasting Model',
      'Customer Churn Analysis Dashboard with Interactive Filters',
      'Social Media Sentiment Analysis & Trend Visualizer'
    ],
    how_it_works: [
      'Clean and transform complex messy datasets using Pandas and SQL.',
      'Build exploratory visualizations and statistical hypotheses.',
      'Deploy interactive analytical dashboards.',
      'Earn verified credential.'
    ],
    is_active: true
  },
  {
    id: '8',
    title: 'Blockchain & Web3 Development',
    slug: 'blockchain-web3-development',
    domain: 'Web3 & Crypto',
    duration: '8 Weeks',
    mode: 'Remote / Flexible',
    project_count: 3,
    fee: 'Free / Verified ₹2,999',
    free_available: true,
    verified_available: true,
    description: 'Write secure smart contracts in Solidity, build decentralized applications (dApps) with Ethers.js, and interact with EVM testnets.',
    eligibility: 'JavaScript fundamentals and basic programming logic.',
    skills: ['Solidity', 'Hardhat', 'Ethers.js', 'Smart Contracts', 'IPFS', 'React'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹2,999 Verified Web3 Developer Credential'
    },
    what_you_will_build: [
      'Decentralized Crowdfunding & Pledge Smart Contract',
      'NFT Minting Marketplace dApp with IPFS Metadata Storage',
      'Token Swap & Liquidity Pool Simulation Interface'
    ],
    how_it_works: [
      'Write and test smart contracts on local Hardhat nodes.',
      'Deploy contracts to public testnets (Sepolia).',
      'Build React dApp frontends connected to MetaMask.',
      'Get credentials verified on-chain and in our database.'
    ],
    is_active: true
  },
  {
    id: '9',
    title: 'Product Management & Agile Delivery',
    slug: 'product-management-agile-delivery',
    domain: 'Product Management',
    duration: '6 Weeks',
    mode: 'Remote / Flexible',
    project_count: 3,
    fee: 'Free / Verified ₹1,999',
    free_available: true,
    verified_available: true,
    description: 'Learn product discovery, writing PRDs, backlog prioritization frameworks (RICE, MoSCoW), user story mapping, and agile sprint execution.',
    eligibility: 'Strong communication and analytical mindset.',
    skills: ['Product Strategy', 'PRD Writing', 'Agile / Scrum', 'User Story Mapping', 'Data Analytics', 'Roadmapping'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹1,999 Verified Product Manager Credential'
    },
    what_you_will_build: [
      'Comprehensive Product Requirement Document (PRD) for a Fintech App',
      'Prioritized Product Roadmap & Backlog Backed by User Research',
      'Go-To-Market (GTM) Strategy & Success Metric Dashboard'
    ],
    how_it_works: [
      'Identify user pain points and define product market fit.',
      'Draft detailed PRDs and user story maps.',
      'Simulate sprint planning and stakeholder presentations.',
      'Receive verified professional badge.'
    ],
    is_active: true
  },
  {
    id: '10',
    title: 'Digital Marketing & Growth Hacking',
    slug: 'digital-marketing-growth-hacking',
    domain: 'Growth & Marketing',
    duration: '6 Weeks',
    mode: 'Remote / Flexible',
    project_count: 4,
    fee: 'Free / Verified ₹1,999',
    free_available: true,
    verified_available: true,
    description: 'Master SEO, performance marketing (PPC), conversion rate optimization (CRO), email automation, and viral loop growth frameworks.',
    eligibility: 'Open to all students interested in growth and digital business.',
    skills: ['SEO', 'Google Ads', 'Meta Ads', 'Analytics', 'Conversion Optimization', 'Email Marketing'],
    pricing: {
      free: 'Free Core Access',
      verified: '₹1,999 Verified Growth Marketer Credential'
    },
    what_you_will_build: [
      'Multi-channel Growth Campaign Strategy & Budget Allocation',
      'SEO Audit & On-page Optimization Report',
      'Conversion Funnel A/B Testing Experiment Plan'
    ],
    how_it_works: [
      'Analyze target audiences and construct customer journey maps.',
      'Set up simulated ad campaigns and tracking pixels.',
      'Optimize landing page conversion rates through data.',
      'Earn verified credential.'
    ],
    is_active: true
  }
];

export const FALLBACK_CREDENTIALS: Credential[] = [
  {
    id: 'cred-1',
    credential_id: 'SSG-2026-9841',
    student_name_masked: 'Rahul S.',
    internship_title: 'Full Stack Web Development Internship',
    domain: 'Software Engineering',
    issue_date: 'August 15, 2026',
    status: 'active',
    grade: 'Grade A+ (Distinction)',
    verification_hash: '0x8f9c2b1a3e4d5f67890123456789abcdef012345',
    skills_verified: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL']
  },
  {
    id: 'cred-2',
    credential_id: 'SSG-2026-4422',
    student_name_masked: 'Ananya M.',
    internship_title: 'AI & Machine Learning Engineering',
    domain: 'Artificial Intelligence',
    issue_date: 'August 10, 2026',
    status: 'active',
    grade: 'Grade A (Excellence)',
    verification_hash: '0x3a4b5c6d7e8f90123456789abcdef0123456789a',
    skills_verified: ['Python', 'PyTorch', 'Hugging Face', 'FastAPI', 'LangChain']
  },
  {
    id: 'cred-3',
    credential_id: 'SSG-2026-1109',
    student_name_masked: 'Vikram P.',
    internship_title: 'Cloud & DevOps Architecture',
    domain: 'Cloud Computing',
    issue_date: 'July 28, 2026',
    status: 'active',
    grade: 'Grade A+ (Distinction)',
    verification_hash: '0x123456789abcdef0123456789abcdef01234567',
    skills_verified: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS']
  }
];

// Helper functions that query Supabase if configured, falling back gracefully
export async function fetchInternships(): Promise<{ data: Internship[]; error: string | null }> {
  if (!supabase) {
    return { data: FALLBACK_INTERNSHIPS, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('internships')
      .select('*')
      .eq('is_active', true)
      .order('title', { ascending: true });

    if (error) {
      console.warn('Supabase fetch error, using fallback:', error.message);
      return { data: FALLBACK_INTERNSHIPS, error: error.message };
    }

    if (!data || data.length === 0) {
      return { data: FALLBACK_INTERNSHIPS, error: null };
    }

    return { data: data as Internship[], error: null };
  } catch (err: any) {
    console.warn('Supabase connection exception, using fallback:', err?.message);
    return { data: FALLBACK_INTERNSHIPS, error: null };
  }
}

export async function fetchInternshipBySlug(slug: string): Promise<{ data: Internship | null; error: string | null }> {
  if (!supabase) {
    const item = FALLBACK_INTERNSHIPS.find(i => i.slug === slug || i.id === slug) || null;
    return { data: item, error: item ? null : 'Internship not found' };
  }

  try {
    const { data, error } = await supabase
      .from('internships')
      .select('*')
      .or(`slug.eq.${slug},id.eq.${slug}`)
      .single();

    if (error || !data) {
      // Try fallback
      const fallbackItem = FALLBACK_INTERNSHIPS.find(i => i.slug === slug || i.id === slug) || null;
      return { data: fallbackItem, error: fallbackItem ? null : (error?.message || 'Internship not found') };
    }

    return { data: data as Internship, error: null };
  } catch (err: any) {
    const fallbackItem = FALLBACK_INTERNSHIPS.find(i => i.slug === slug || i.id === slug) || null;
    return { data: fallbackItem, error: null };
  }
}

export async function verifyCredentialId(credentialId: string): Promise<{ data: Credential | null; error: string | null; notFound?: boolean }> {
  const trimmedId = credentialId.trim();
  if (!trimmedId) {
    return { data: null, error: 'Please enter a valid Credential ID.' };
  }

  if (!supabase) {
    const found = FALLBACK_CREDENTIALS.find(
      c => c.credential_id.toLowerCase() === trimmedId.toLowerCase()
    );
    if (found) {
      return { data: found, error: null };
    }
    return { data: null, error: 'Credential not found in public registry.', notFound: true };
  }

  try {
    const { data, error } = await supabase
      .from('credentials')
      .select('*')
      .ilike('credential_id', trimmedId)
      .single();

    if (error || !data) {
      // Check fallback as well for demo/testing convenience
      const found = FALLBACK_CREDENTIALS.find(
        c => c.credential_id.toLowerCase() === trimmedId.toLowerCase()
      );
      if (found) {
        return { data: found, error: null };
      }
      return { data: null, error: 'Credential not found in public registry.', notFound: true };
    }

    return { data: data as Credential, error: null };
  } catch (err: any) {
    const found = FALLBACK_CREDENTIALS.find(
      c => c.credential_id.toLowerCase() === trimmedId.toLowerCase()
    );
    if (found) {
      return { data: found, error: null };
    }
    return { data: null, error: 'Credential not found in public registry.', notFound: true };
  }
}
