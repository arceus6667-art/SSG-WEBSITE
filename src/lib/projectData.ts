import { MajorProject, StudentProjectSubmission, CustomProjectRequest, InternshipReport } from '../types';

export const DOMAIN_MAJOR_PROJECTS: Record<string, MajorProject[]> = {
  'web-development': [
    {
      id: 'web-proj-1',
      internship_id: '1',
      title: 'Full-Stack E-Commerce Platform with Stripe Checkout',
      difficulty: 'Advanced',
      expected_outcome: 'Fully responsive e-commerce web app with product catalog, cart, user authentication, and mock/real Stripe payment gateway.',
      suggested_technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Stripe API'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'Postman API Documentation', 'Architecture Diagram'],
      estimated_effort: '25-30 Hours',
      description: 'Build a production-grade e-commerce application featuring secure user auth, product filtering, cart state management, order history, and payment processing.'
    },
    {
      id: 'web-proj-2',
      internship_id: '1',
      title: 'Real-Time Collaborative Task & Project Management Board',
      difficulty: 'Intermediate',
      expected_outcome: 'Kanban board application supporting drag-and-drop tasks, real-time member updates, comments, and role-based permissions.',
      suggested_technologies: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'PostgreSQL'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'Demonstration Video or GIF'],
      estimated_effort: '20-25 Hours',
      description: 'Create a Trello/Jira alternative with real-time websocket synchronization, task assignment, status columns, and activity audit logs.'
    },
    {
      id: 'web-proj-3',
      internship_id: '1',
      title: 'AI-Powered Resume & Cover Letter Generator SaaS',
      difficulty: 'Advanced',
      expected_outcome: 'SaaS platform allowing users to input career details and generate tailored resumes and cover letters using LLM APIs.',
      suggested_technologies: ['React', 'Node.js', 'Express', 'Gemini API', 'Tailwind CSS'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'API Integration Documentation'],
      estimated_effort: '25-30 Hours',
      description: 'Build a modern SaaS landing and application dashboard that interfaces securely with AI APIs to format professional resumes and download PDF exports.'
    },
    {
      id: 'web-proj-4',
      internship_id: '1',
      title: 'Healthcare Patient Portal & Appointment Booking System',
      difficulty: 'Intermediate',
      expected_outcome: 'Secure web application for patients to book doctor appointments, view medical history, and receive email reminders.',
      suggested_technologies: ['React', 'Node.js', 'PostgreSQL', 'JWT Auth', 'Nodemailer'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'Database Schema Diagram'],
      estimated_effort: '20-25 Hours',
      description: 'Develop a comprehensive healthcare dashboard with role distinction for patients, doctors, and clinic administrators.'
    },
    {
      id: 'web-proj-5',
      internship_id: '1',
      title: 'Cryptocurrency Portfolio Tracker & Market Analytics Dashboard',
      difficulty: 'Intermediate',
      expected_outcome: 'Live crypto tracking app with interactive price charts, portfolio profit/loss calculator, and coin search.',
      suggested_technologies: ['React', 'Recharts', 'CoinGecko API', 'Tailwind CSS'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL'],
      estimated_effort: '15-20 Hours',
      description: 'Integrate external financial APIs to render real-time candlestick and line charts with custom asset holding calculators.'
    },
    {
      id: 'web-proj-6',
      internship_id: '1',
      title: 'Online Learning Management System (LMS) & Quiz Platform',
      difficulty: 'Advanced',
      expected_outcome: 'Interactive LMS portal with video lesson streaming, interactive quizzes, automated grading, and completion certificates.',
      suggested_technologies: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'User Guide'],
      estimated_effort: '25-30 Hours',
      description: 'Build a complete course and quiz evaluation platform with secure user enrollment and progress tracking.'
    },
    {
      id: 'web-proj-7',
      internship_id: '1',
      title: 'Real-Estate Property Listing & Virtual Tour Portal',
      difficulty: 'Intermediate',
      expected_outcome: 'Property marketplace with advanced filtering (price, location, amenities), interactive maps, and agent contact forms.',
      suggested_technologies: ['React', 'Google Maps API', 'Node.js', 'PostgreSQL'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL'],
      estimated_effort: '20-25 Hours',
      description: 'Create a feature-rich real estate search platform with map integration and saved favorite properties.'
    },
    {
      id: 'web-proj-8',
      internship_id: '1',
      title: 'Social Media Content Scheduler & Analytics Dashboard',
      difficulty: 'Advanced',
      expected_outcome: 'Dashboard to schedule posts, view engagement metrics, and analyze audience growth across platforms.',
      suggested_technologies: ['React', 'Node.js', 'Chart.js', 'PostgreSQL'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL'],
      estimated_effort: '25-30 Hours',
      description: 'Build a calendar-based post scheduler with analytics cards and automated publishing queues.'
    },
    {
      id: 'web-proj-9',
      internship_id: '1',
      title: 'Job Board & Applicant Tracking System (ATS)',
      difficulty: 'Intermediate',
      expected_outcome: 'Job portal where recruiters post openings and candidates apply with resume uploads and status tracking.',
      suggested_technologies: ['React', 'Node.js', 'Express', 'PostgreSQL'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL'],
      estimated_effort: '20-25 Hours',
      description: 'Develop a complete recruitment workflow application with employer and candidate views.'
    },
    {
      id: 'web-proj-10',
      internship_id: '1',
      title: 'Personalized Budget & Expense Tracker with Insights',
      difficulty: 'Beginner',
      expected_outcome: 'Finance tracking app with categorized expenses, monthly budget limits, and spending breakdown charts.',
      suggested_technologies: ['React', 'Recharts', 'Tailwind CSS', 'LocalStorage/Supabase'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL'],
      estimated_effort: '15-20 Hours',
      description: 'Build an intuitive financial tracker with visual budget health indicators and exportable transaction reports.'
    }
  ],
  'artificial-intelligence': [
    {
      id: 'ai-proj-1',
      internship_id: '2',
      title: 'Customer Sentiment Analysis & Review Intelligence Engine',
      difficulty: 'Intermediate',
      expected_outcome: 'NLP pipeline classifying product reviews into sentiments with confidence scores and keyword extraction.',
      suggested_technologies: ['Python', 'Scikit-Learn', 'Transformers (HuggingFace)', 'FastAPI', 'React'],
      required_deliverables: ['GitHub Repository', 'Jupyter Notebook / Python Script', 'Live API Endpoint / UI'],
      estimated_effort: '20-25 Hours',
      description: 'Train or fine-tune a sentiment classification model on customer feedback data and expose it via a clean web API.'
    },
    {
      id: 'ai-proj-2',
      internship_id: '2',
      title: 'House Price Prediction & Real Estate Valuation Regressor',
      difficulty: 'Beginner',
      expected_outcome: 'Machine learning regression model predicting property prices based on location, square footage, and amenities.',
      suggested_technologies: ['Python', 'Pandas', 'XGBoost', 'Streamlit'],
      required_deliverables: ['GitHub Repository', 'Streamlit Web App URL', 'Model Performance Report'],
      estimated_effort: '15-20 Hours',
      description: 'Perform exploratory data analysis, feature engineering, and train an ensemble regressor deployed via Streamlit.'
    },
    {
      id: 'ai-proj-3',
      internship_id: '2',
      title: 'Autonomous Fake News & Misinformation Detection System',
      difficulty: 'Advanced',
      expected_outcome: 'Deep learning text classifier utilizing BERT embeddings to detect fake news articles.',
      suggested_technologies: ['Python', 'PyTorch', 'Hugging Face Transformers', 'FastAPI'],
      required_deliverables: ['GitHub Repository', 'Trained Model Weights/Instructions', 'Evaluation Metrics'],
      estimated_effort: '25-30 Hours',
      description: 'Build a transformer-based classification pipeline with high accuracy on benchmark news datasets.'
    },
    {
      id: 'ai-proj-4',
      internship_id: '2',
      title: 'Medical Disease Diagnosis Classifier using Chest X-Ray Images',
      difficulty: 'Advanced',
      expected_outcome: 'Convolutional Neural Network (CNN) classifying medical imaging scans for anomalies.',
      suggested_technologies: ['Python', 'TensorFlow / PyTorch', 'OpenCV', 'Streamlit'],
      required_deliverables: ['GitHub Repository', 'Model Architecture Diagram', 'Accuracy & Confusion Matrix'],
      estimated_effort: '25-30 Hours',
      description: 'Implement transfer learning using ResNet or VGG models on medical imaging datasets.'
    },
    {
      id: 'ai-proj-5',
      internship_id: '2',
      title: 'Smart E-Commerce Product Recommendation Engine',
      difficulty: 'Intermediate',
      expected_outcome: 'Collaborative filtering and content-based recommendation system suggesting relevant products to users.',
      suggested_technologies: ['Python', 'Pandas', 'Scikit-Learn', 'Flask'],
      required_deliverables: ['GitHub Repository', 'API Documentation'],
      estimated_effort: '20-25 Hours',
      description: 'Build a recommendation engine using user purchase history and item similarity matrices.'
    },
    {
      id: 'ai-proj-6',
      internship_id: '2',
      title: 'AI Chatbot with Retrieval-Augmented Generation (RAG)',
      difficulty: 'Advanced',
      expected_outcome: 'Context-aware question-answering chatbot querying custom PDF manuals or documents using vector search.',
      suggested_technologies: ['Python', 'LangChain', 'ChromaDB / FAISS', 'Gemini API / OpenAI', 'Streamlit'],
      required_deliverables: ['GitHub Repository', 'Live Demo Link'],
      estimated_effort: '25-30 Hours',
      description: 'Implement semantic vector embeddings and retrieval augmented generation for accurate document querying.'
    },
    {
      id: 'ai-proj-7',
      internship_id: '2',
      title: 'Credit Card Fraud Detection & Anomaly Classifier',
      difficulty: 'Intermediate',
      expected_outcome: 'Imbalanced classification model detecting fraudulent financial transactions with high precision.',
      suggested_technologies: ['Python', 'Scikit-Learn', 'SMOTE', 'Imbalanced-learn', 'Matplotlib'],
      required_deliverables: ['GitHub Repository', 'Jupyter Notebook Analysis'],
      estimated_effort: '20-25 Hours',
      description: 'Apply resampling techniques and anomaly detection algorithms to financial transaction datasets.'
    },
    {
      id: 'ai-proj-8',
      internship_id: '2',
      title: 'Stock Market Trend Predictor using LSTM Networks',
      difficulty: 'Advanced',
      expected_outcome: 'Recurrent Neural Network model forecasting stock price movements based on historical time-series data.',
      suggested_technologies: ['Python', 'TensorFlow', 'Pandas', 'YFinance API'],
      required_deliverables: ['GitHub Repository', 'Prediction vs Actual Plots'],
      estimated_effort: '25-30 Hours',
      description: 'Build an LSTM time-series forecasting model with technical indicator feature engineering.'
    },
    {
      id: 'ai-proj-9',
      internship_id: '2',
      title: 'Handwritten Digit & Character Recognition System',
      difficulty: 'Beginner',
      expected_outcome: 'Neural network classifying handwritten digits from the MNIST dataset with >98% accuracy.',
      suggested_technologies: ['Python', 'PyTorch / Keras', 'Matplotlib'],
      required_deliverables: ['GitHub Repository', 'Training Logs'],
      estimated_effort: '15-20 Hours',
      description: 'Design and train a feedforward or convolutional neural network for optical character recognition.'
    },
    {
      id: 'ai-proj-10',
      internship_id: '2',
      title: 'Automated Resume Screening & Ranking System',
      difficulty: 'Intermediate',
      expected_outcome: 'NLP tool extracting candidate skills from PDF resumes and ranking them against job descriptions using cosine similarity.',
      suggested_technologies: ['Python', 'spaCy', 'Scikit-Learn', 'PyPDF2'],
      required_deliverables: ['GitHub Repository', 'CLI / Web Interface'],
      estimated_effort: '20-25 Hours',
      description: 'Create an automated recruitment assistant matching resume vectors with job requirement descriptions.'
    }
  ]
};

export function getMajorProjectsForDomain(domainKey: string): MajorProject[] {
  if (DOMAIN_MAJOR_PROJECTS[domainKey]) {
    return DOMAIN_MAJOR_PROJECTS[domainKey];
  }
  return [
    {
      id: `${domainKey}-proj-1`,
      internship_id: '3',
      title: `Enterprise Full-Scale Solution for ${domainKey.replace('-', ' ').toUpperCase()}`,
      difficulty: 'Advanced',
      expected_outcome: 'Comprehensive production-ready application addressing real-world industry requirements.',
      suggested_technologies: ['Industry Standard Tools', 'Git', 'Cloud Services'],
      required_deliverables: ['GitHub Repository', 'Live Deployment URL', 'Technical Report'],
      estimated_effort: '25-30 Hours',
      description: 'Design, implement, and deploy a robust enterprise-grade solution adhering to professional specifications.'
    },
    {
      id: `${domainKey}-proj-2`,
      internship_id: '3',
      title: `Automated Dashboard & Analytics Suite`,
      difficulty: 'Intermediate',
      expected_outcome: 'Interactive reporting and monitoring interface with real-time data visualization.',
      suggested_technologies: ['React', 'Python / Node.js', 'REST APIs'],
      required_deliverables: ['GitHub Repository', 'Live URL'],
      estimated_effort: '20-25 Hours',
      description: 'Build an executive dashboard tracking primary performance indicators and operational metrics.'
    },
    {
      id: `${domainKey}-proj-3`,
      internship_id: '3',
      title: `API Integration & Workflow Automation Pipeline`,
      difficulty: 'Intermediate',
      expected_outcome: 'Automated data ingestion and transformation pipeline connecting third-party services.',
      suggested_technologies: ['Python / Node.js', 'PostgreSQL', 'Webhooks'],
      required_deliverables: ['GitHub Repository', 'Documentation'],
      estimated_effort: '20-25 Hours',
      description: 'Implement robust webhook handlers and scheduled batch jobs for enterprise data synchronization.'
    },
    {
      id: `${domainKey}-proj-4`,
      internship_id: '3',
      title: `Secure Security & Compliance Auditor Tool`,
      difficulty: 'Advanced',
      expected_outcome: 'Automated auditing utility checking configuration files and codebases for security vulnerabilities.',
      suggested_technologies: ['Python', 'Bash', 'Security Linters'],
      required_deliverables: ['GitHub Repository', 'Audit Report Sample'],
      estimated_effort: '25-30 Hours',
      description: 'Develop a security scanning tool generating structured compliance reports.'
    },
    {
      id: `${domainKey}-proj-5`,
      internship_id: '3',
      title: `Mini SaaS Product Minimum Viable Product (MVP)`,
      difficulty: 'Advanced',
      expected_outcome: 'Working SaaS prototype with authentication, subscription tiering, and core utility.',
      suggested_technologies: ['Modern Web Stack', 'Database', 'Authentication'],
      required_deliverables: ['GitHub Repository', 'Live URL'],
      estimated_effort: '25-30 Hours',
      description: 'Launch a complete vertical software solution from architecture to production deployment.'
    }
  ];
}

const MOCK_PROJECT_SUBMISSIONS_KEY = 'ssg_mock_project_submissions';
const MOCK_CUSTOM_PROJECTS_KEY = 'ssg_mock_custom_projects';
const MOCK_INTERNSHIP_REPORTS_KEY = 'ssg_mock_internship_reports';

export function getStoredProjectSubmissions(): StudentProjectSubmission[] {
  try {
    const raw = localStorage.getItem(MOCK_PROJECT_SUBMISSIONS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [
    {
      id: 'sub-1',
      student_id: 'mock-student-uuid-123',
      project_id: 'web-proj-1',
      project_title: 'Full-Stack E-Commerce Platform with Stripe Checkout',
      problem_statement: 'Building a scalable online store with secure payment processing.',
      solution_description: 'Implemented React frontend with Node.js Express API and PostgreSQL database.',
      technologies_used: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      github_url: 'https://github.com/rahulsharma/ecommerce-platform',
      live_url: 'https://ecommerce-demo.vercel.app',
      linkedin_url: 'https://linkedin.com/posts/rahulsharma_ecommerce-project-skillsetgo',
      challenges_faced: 'Handling concurrent cart checkouts and JWT session expiration.',
      key_learnings: 'Mastered database transaction locking and Stripe webhook event handling.',
      status: 'approved',
      score: 94,
      evaluator_feedback: 'Exceptional code organization, clean architecture, and thorough documentation.',
      created_at: new Date(Date.now() - 5 * 86400000).toISOString()
    }
  ];
}

export function saveStoredProjectSubmissions(subs: StudentProjectSubmission[]) {
  try {
    localStorage.setItem(MOCK_PROJECT_SUBMISSIONS_KEY, JSON.stringify(subs));
  } catch (e) {}
}

export function getStoredCustomProjects(): CustomProjectRequest[] {
  try {
    const raw = localStorage.getItem(MOCK_CUSTOM_PROJECTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

export function saveStoredCustomProjects(customs: CustomProjectRequest[]) {
  try {
    localStorage.setItem(MOCK_CUSTOM_PROJECTS_KEY, JSON.stringify(customs));
  } catch (e) {}
}

export function getStoredInternshipReports(): InternshipReport[] {
  try {
    const raw = localStorage.getItem(MOCK_INTERNSHIP_REPORTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

export function saveStoredInternshipReports(reports: InternshipReport[]) {
  try {
    localStorage.setItem(MOCK_INTERNSHIP_REPORTS_KEY, JSON.stringify(reports));
  } catch (e) {}
}

export function isValidHttpUrl(string: string): boolean {
  if (!string) return false;
  let url;
  try {
    url = new URL(string);
  } catch (_) {
    return false;
  }
  return url.protocol === 'http:' || url.protocol === 'https:';
}
