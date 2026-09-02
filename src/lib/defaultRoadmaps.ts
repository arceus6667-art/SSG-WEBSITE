// ====================================================================
// SKILLSET GO EDUTECH — DEFAULT DOMAIN ROADMAPS DATA
// 11 Core Industry-Aligned Internship Curricula
// ====================================================================

import { RoadmapDomainConfig } from '../types';

export const DEFAULT_DOMAIN_ROADMAPS: RoadmapDomainConfig[] = [
  // 1. Artificial Intelligence & Machine Learning
  {
    id: 'domain-ai-ml',
    domain_code: 'AI',
    domain_name: 'Artificial Intelligence & Machine Learning',
    slug: 'artificial-intelligence-machine-learning',
    category: 'AI & Data Science',
    description: 'Master deep learning architectures, PyTorch neural networks, LangChain RAG vector databases, LoRA model fine-tuning, and production AI inference APIs.',
    icon_name: 'BrainCircuit',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['AWS Certified Machine Learning', 'DeepLearning.AI TensorFlow Developer', 'HackerRank AI / Python Gold']
    },
    weeks: [
      {
        id: 'ai-w1',
        week_number: 1,
        week_title: 'Foundations, Vector Mathematics & NumPy/Pandas Pipelines',
        theme_description: 'Establish high-performance mathematical computing environments, implement tensor operations, and construct automated feature engineering pipelines.',
        learning_objectives: [
          'Master multidimensional array manipulation and matrix algebra with NumPy',
          'Build clean feature transformation and data preprocessing pipelines in Pandas',
          'Formulate vector embeddings and cosine similarity computations from scratch'
        ],
        topics: ['Vector Mathematics', 'NumPy Tensor Ops', 'Pandas Preprocessing', 'Feature Encoding', 'Data Normalization'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: {
          type: 'immediate',
          description: 'Available immediately upon enrollment initialization.'
        },
        tasks: [
          {
            id: 'task-ai-w1-1',
            task_code: 'TASK-AI-01',
            title: 'Vector Math & NumPy Numerical Matrix Engine',
            description: 'Implement core vector transformations, dot products, matrix decompositions, and broadcasting operations using raw NumPy.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            starter_code_url: 'https://github.com/skillsetgo/ai-sprint1-starter',
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['numpy_matrix_engine.py', 'benchmarks.ipynb', 'README.md']
          },
          {
            id: 'task-ai-w1-2',
            task_code: 'TASK-AI-02',
            title: 'Automated Feature Preprocessing & Outlier Filtering Pipeline',
            description: 'Construct a reusable Pandas data ingestion pipeline handling missing data imputation, IQR anomaly detection, and one-hot encoding.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            starter_code_url: 'https://github.com/skillsetgo/ai-sprint1-pandas',
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['pipeline.py', 'dataset_report.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ai-mini-1',
            project_type: 'mini_project',
            title: 'Algorithmic Vector Search & Similarity Matcher',
            difficulty: 'Intermediate',
            description: 'Build an in-memory cosine and euclidean vector similarity search engine over high-dimensional text embeddings.',
            expected_outcome: 'Sub-millisecond nearest neighbor query matcher with top-K ranking.',
            technologies: ['Python 3.11', 'NumPy', 'SciPy', 'Matplotlib'],
            deliverables: ['vector_search.py', 'visualizer.png'],
            estimated_effort: '10 Hours'
          }
        ]
      },
      {
        id: 'ai-w2',
        week_number: 2,
        week_title: 'Deep Learning with PyTorch & Neural Network Architectures',
        theme_description: 'Construct multi-layer perceptrons, custom loss functions, backpropagation routines, and convolutional neural networks with PyTorch.',
        learning_objectives: [
          'Build and train custom neural network architectures using torch.nn modules',
          'Implement learning rate schedulers, AdamW optimizers, and gradient clipping',
          'Evaluate model training curves to prevent overfitting with early stopping'
        ],
        topics: ['PyTorch Tensors', 'Autograd Engine', 'CNNs & Vision Models', 'Custom Loss Functions', 'Hyperparameter Tuning'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: {
          type: 'previous_week_completed',
          description: 'Unlocks upon successful approval of Week 1 tasks or 25+ verified hours.'
        },
        tasks: [
          {
            id: 'task-ai-w2-1',
            task_code: 'TASK-AI-03',
            title: 'PyTorch Multi-Class Vision Classifier with Residual Blocks',
            description: 'Design a deep convolutional neural network with custom residual layers, data augmentations, and test accuracy > 92%.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            starter_code_url: 'https://github.com/skillsetgo/ai-sprint2-pytorch',
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['model.py', 'train.py', 'metrics_plot.png']
          }
        ],
        projects: [
          {
            id: 'proj-ai-mini-2',
            project_type: 'mini_project',
            title: 'Medical Image Anomaly Detection Classifier',
            difficulty: 'Intermediate',
            description: 'Train a Transfer Learning model on ResNet50 for binary anomaly detection with Grad-CAM activation visualization.',
            expected_outcome: 'Production PyTorch inference script with explainable visual heatmaps.',
            technologies: ['PyTorch', 'Torchvision', 'Grad-CAM', 'OpenCV'],
            deliverables: ['inference.py', 'gradcam_sample.jpg'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'ai-w3',
        week_number: 3,
        week_title: 'LLM Retrieval-Augmented Generation (RAG) & Vector DBs',
        theme_description: 'Architect modern conversational AI agents using LangChain, embedding models, ChromaDB/Pinecone, and streaming FastAPI backends.',
        learning_objectives: [
          'Implement document chunking, tokenization strategies, and vector indexing',
          'Build hybrid semantic + keyword search with reranking algorithms',
          'Develop low-latency FastAPI streaming endpoints for conversational RAG'
        ],
        topics: ['LangChain / LlamaIndex', 'Vector Databases (ChromaDB)', 'Chunking & Embeddings', 'Hybrid Search & Reranking', 'FastAPI SSE Streaming'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: {
          type: 'min_hours_logged',
          threshold_value: 60,
          description: 'Unlocks when 60+ verified hours are logged and Sprint 2 is completed.'
        },
        tasks: [
          {
            id: 'task-ai-w3-1',
            task_code: 'TASK-AI-04',
            title: 'Enterprise Technical Document RAG Pipeline with ChromaDB',
            description: 'Implement semantic search over 500+ pages of PDF documentation with source citation and hallucination guards.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            starter_code_url: 'https://github.com/skillsetgo/ai-sprint3-rag',
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['rag_pipeline.py', 'benchmark_eval.json', 'api_server.py']
          }
        ],
        projects: [
          {
            id: 'proj-ai-major-1',
            project_type: 'major_project',
            title: 'AI Code Reviewer & Security Audit Assistant SaaS',
            difficulty: 'Advanced',
            description: 'Build a full-stack AI platform that integrates GitHub webhooks, parses pull requests, detects vulnerabilities, and comments inline suggestions.',
            expected_outcome: 'Fully functional AI-powered code auditing service with interactive dashboard.',
            technologies: ['LangChain', 'FastAPI', 'ChromaDB', 'React', 'Docker'],
            deliverables: ['GitHub Repository', 'Live Demo URL', 'Architecture Whitepaper'],
            estimated_effort: '30 Hours'
          }
        ]
      },
      {
        id: 'ai-w4',
        week_number: 4,
        week_title: 'Model Fine-Tuning with LoRA, Optimization & Cloud Defense',
        theme_description: 'Fine-tune open-source LLMs using LoRA/QLoRA via HuggingFace PEFT, optimize models with ONNX/vLLM, and deploy containerized APIs.',
        learning_objectives: [
          'Execute Parameter-Efficient Fine-Tuning (PEFT) on Llama 3 / Mistral 7B',
          'Quantize weights to 4-bit/8-bit precision for high-throughput inference',
          'Deploy containerized GPU microservices on Google Cloud Run / AWS'
        ],
        topics: ['LoRA / QLoRA Fine-Tuning', 'HuggingFace Transformers', 'Model Quantization (GGUF/AWQ)', 'Docker & GPU Inference', 'Final Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone Deadline (Day 28)',
        unlock_condition: {
          type: 'previous_week_completed',
          description: 'Unlocks upon passing Week 3 major milestone review.'
        },
        tasks: [
          {
            id: 'task-ai-w4-1',
            task_code: 'TASK-AI-05',
            title: 'LoRA Instruction Tuning & Inference Latency Benchmark',
            description: 'Fine-tune a domain-specific instruction model, compute BLEU/ROUGE metrics, and profile tokens/sec generation speeds.',
            task_type: 'sprint_task',
            estimated_hours: 22,
            starter_code_url: 'https://github.com/skillsetgo/ai-sprint4-peft',
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['finetune.py', 'quantize.sh', 'eval_results.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ai-capstone',
            project_type: 'capstone',
            title: 'Autonomous Multimodal AI Agent with Production Cloud Ingress',
            difficulty: 'Advanced',
            description: 'Production-ready AI agent supporting vision, tool calling, database querying, and live audio/text interaction deployed on Cloud Run.',
            expected_outcome: 'Enterprise-grade autonomous assistant with verified public URL and technical report.',
            technologies: ['Python', 'FastAPI', 'Docker', 'Google Cloud Run', 'Tailwind React UI'],
            deliverables: ['Production Dockerfile', 'Public Endpoint', 'Internship Capstone Report'],
            estimated_effort: '40 Hours'
          }
        ]
      }
    ]
  },

  // 2. Data Science & Analytics
  {
    id: 'domain-data-science',
    domain_code: 'DS',
    domain_name: 'Data Science & Analytics',
    slug: 'data-science-analytics',
    category: 'AI & Data Science',
    description: 'Master exploratory data analysis, advanced SQL window functions, statistical hypothesis testing, machine learning pipelines with Scikit-Learn, and executive BI dashboards.',
    icon_name: 'Database',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Google Data Analytics Professional', 'IBM Data Science Specialization', 'Tableau Desktop Specialist']
    },
    weeks: [
      {
        id: 'ds-w1',
        week_number: 1,
        week_title: 'Exploratory Data Analysis (EDA) & Advanced SQL Aggregations',
        theme_description: 'Clean dirty multi-source datasets, perform statistical hypothesis tests, and execute complex SQL window functions.',
        learning_objectives: [
          'Execute SQL CTEs, window rankings, and running totals across millions of records',
          'Detect and treat data skewness, multicollinearity, and missing values',
          'Perform bivariate and multivariate statistical correlations with Seaborn'
        ],
        topics: ['PostgreSQL Window Functions', 'Pandas Profiling', 'Hypothesis Testing (ANOVA / Chi-Square)', 'Data Wrangling', 'Seaborn / Matplotlib'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately upon enrollment.' },
        tasks: [
          {
            id: 'task-ds-w1-1',
            task_code: 'TASK-DS-01',
            title: 'Complex Multi-Table SQL Window Analytics & Customer Cohorts',
            description: 'Write optimized PostgreSQL queries analyzing customer retention cohorts, churn velocity, and moving average revenues.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['cohort_queries.sql', 'analysis_summary.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ds-mini-1',
            project_type: 'mini_project',
            title: 'E-Commerce Behavioral Funnel Analysis & Anomaly Detector',
            difficulty: 'Intermediate',
            description: 'Perform deep EDA on 1M+ user session logs to diagnose checkout drop-off rates and seasonal revenue patterns.',
            expected_outcome: 'Executive-ready Jupyter notebook with automated data validation tests.',
            technologies: ['Python', 'Pandas', 'SQL', 'Seaborn'],
            deliverables: ['eda_notebook.ipynb', 'funnel_insights.pdf'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'ds-w2',
        week_number: 2,
        week_title: 'Predictive Machine Learning Pipelines with Scikit-Learn',
        theme_description: 'Construct cross-validated classification and regression pipelines, tune hyperparameters with Optuna, and handle imbalanced data.',
        learning_objectives: [
          'Engineer automated preprocessing pipelines using ColumnTransformer and FeatureUnion',
          'Mitigate class imbalance using SMOTE and cost-sensitive loss weighting',
          'Evaluate models using Precision-Recall curves, ROC-AUC, and F1-macro metrics'
        ],
        topics: ['Scikit-Learn Pipelines', 'XGBoost & LightGBM', 'Optuna Hyperparameter Tuning', 'SMOTE Resampling', 'Model Validation'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires approval of Week 1 SQL & EDA tasks.' },
        tasks: [
          {
            id: 'task-ds-w2-1',
            task_code: 'TASK-DS-02',
            title: 'End-to-End Churn Prediction Model with XGBoost & Optuna',
            description: 'Train an ensemble churn prediction model achieving ROC-AUC > 0.88 with automated hyperparameter tuning.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['model_pipeline.py', 'evaluation_metrics.json']
          }
        ],
        projects: [
          {
            id: 'proj-ds-mini-2',
            project_type: 'mini_project',
            title: 'Real Estate Price Estimation & Feature Attribution Engine',
            difficulty: 'Intermediate',
            description: 'Construct a regularized Gradient Boosting regression pipeline with geospatial feature engineering.',
            expected_outcome: 'Trained model artifact with serialization and residual diagnostics.',
            technologies: ['Scikit-Learn', 'LightGBM', 'GeoPandas'],
            deliverables: ['model.pkl', 'residual_plots.png'],
            estimated_effort: '14 Hours'
          }
        ]
      },
      {
        id: 'ds-w3',
        week_number: 3,
        week_title: 'Interactive Analytics Dashboards & BI Storytelling',
        theme_description: 'Build real-time executive business intelligence dashboards using Streamlit, Plotly, and duckdb for interactive data exploration.',
        learning_objectives: [
          'Design interactive drill-down analytical dashboards in Streamlit',
          'Connect analytical backends with fast in-memory query engines (DuckDB)',
          'Synthesize quantitative metrics into actionable C-level executive insights'
        ],
        topics: ['Streamlit Web Apps', 'Plotly Interactivity', 'DuckDB Fast Querying', 'Executive KPI Design', 'Data Storytelling'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-ds-w3-1',
            task_code: 'TASK-DS-03',
            title: 'Interactive SaaS Subscription & Financial Metric Dashboard',
            description: 'Build a multi-page Streamlit web app calculating MRR, CAC, LTV, and net revenue retention with dynamic filtering.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['app.py', 'dashboard_screens.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ds-major-1',
            project_type: 'major_project',
            title: 'Healthcare Patient Readmission Risk & Triage Platform',
            difficulty: 'Advanced',
            description: 'Build a clinical analytics dashboard predicting 30-day hospital readmissions with real-time risk scoring and alert queues.',
            expected_outcome: 'Full-stack Streamlit/FastAPI clinical decision support system.',
            technologies: ['Python', 'Streamlit', 'Scikit-Learn', 'Plotly', 'Docker'],
            deliverables: ['Source Code Repository', 'Live Deployed App', 'Clinical Whitepaper'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'ds-w4',
        week_number: 4,
        week_title: 'Model Explainability (SHAP), Governance & Production Capstone',
        theme_description: 'Explain black-box model decisions using SHAP and LIME, conduct model drift auditing, and deliver the final capstone showcase.',
        learning_objectives: [
          'Calculate global and local SHAP feature importance for model interpretability',
          'Audit models for demographic fairness, parity, and data drift detection',
          'Author an executive-ready technical summary and defend in viva evaluation'
        ],
        topics: ['SHAP & LIME Explainability', 'Model Fairness & Ethics', 'Evidently AI Drift Monitoring', 'Technical Whitepaper Writing', 'Viva Presentation'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires completion of Sprint 3.' },
        tasks: [
          {
            id: 'task-ds-w4-1',
            task_code: 'TASK-DS-04',
            title: 'Comprehensive SHAP Explainability & Model Governance Audit',
            description: 'Generate waterfall and beeswarm SHAP plots explaining high-risk customer decisions with compliance documentation.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['explainability_audit.ipynb', 'governance_report.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ds-capstone',
            project_type: 'capstone',
            title: 'Enterprise AI Supply Chain Demand Forecasting Engine',
            difficulty: 'Advanced',
            description: 'Deploy an automated multi-item hierarchical time series forecasting system with automated drift detection and executive dashboard.',
            expected_outcome: 'Production forecasting pipeline with live Streamlit UI and automated backtesting.',
            technologies: ['Python', 'Prophet', 'XGBoost', 'Streamlit', 'Docker'],
            deliverables: ['Production Docker Container', 'Forecast Dashboard', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 3. Python Development
  {
    id: 'domain-python-dev',
    domain_code: 'PY',
    domain_name: 'Python Development',
    slug: 'python-development',
    category: 'Software Engineering',
    description: 'Master advanced object-oriented Python, asynchronous event loops (asyncio), FastAPI microservices, SQLAlchemy ORM, Celery task queues, and PyTest CI/CD.',
    icon_name: 'Code2',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['PCAP – Certified Associate in Python Programming', 'HackerRank Python (5 Stars Gold)', 'AWS Certified Developer']
    },
    weeks: [
      {
        id: 'py-w1',
        week_number: 1,
        week_title: 'Advanced OOP, Metaclasses, Generics & AsyncIO Concurrency',
        theme_description: 'Deep dive into Python internals, custom dunder methods, metaclasses, typing generics, and high-throughput async/await event loops.',
        learning_objectives: [
          'Implement advanced design patterns (Factory, Singleton, Observer) using modern Python 3.12+',
          'Build concurrent web scrapers and network I/O pipelines using asyncio and aiohttp',
          'Enforce strict typing with Pydantic v2 and mypy type checking'
        ],
        topics: ['Dunder Protocols', 'Metaclasses & Descriptors', 'AsyncIO Event Loops', 'Pydantic v2 Validation', 'Type Hinting & Mypy'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately upon start.' },
        tasks: [
          {
            id: 'task-py-w1-1',
            task_code: 'TASK-PY-01',
            title: 'Asynchronous Rate-Limited High-Concurrency HTTP Client',
            description: 'Author a custom asyncio network client supporting token-bucket rate limiting, exponential backoff, and parallel task execution.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['async_client.py', 'test_concurrency.py']
          }
        ],
        projects: [
          {
            id: 'proj-py-mini-1',
            project_type: 'mini_project',
            title: 'Plugin-Based CLI Automation Tool with Rich Terminal UI',
            difficulty: 'Intermediate',
            description: 'Build an extensible command-line developer utility with custom plugin discovery, colored terminal tables, and progress spinners.',
            expected_outcome: 'Installable pip package with pyproject.toml configuration.',
            technologies: ['Python 3.12', 'Typer', 'Rich', 'AsyncIO'],
            deliverables: ['pyproject.toml', 'cli_tool/'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'py-w2',
        week_number: 2,
        week_title: 'FastAPI Microservice Architecture & SQLAlchemy 2.0 ORM',
        theme_description: 'Build enterprise-grade REST APIs with FastAPI, asynchronous SQLAlchemy 2.0, Alembic schema migrations, and JWT authentication.',
        learning_objectives: [
          'Design layered clean architecture (Controllers, Services, Repositories) in FastAPI',
          'Execute async database queries and complex relational joins with SQLAlchemy 2.0',
          'Implement role-based access control (RBAC) with OAuth2 Bearer tokens'
        ],
        topics: ['FastAPI Routing', 'SQLAlchemy 2.0 Async', 'Alembic Migrations', 'JWT Authentication', 'Dependency Injection'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires approval of Week 1 tasks.' },
        tasks: [
          {
            id: 'task-py-w2-1',
            task_code: 'TASK-PY-02',
            title: 'Secure Multi-Tenant Auth & User Management API Service',
            description: 'Build a production FastAPI service with password hashing, email verification tokens, and refresh token rotation.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['app/main.py', 'app/services/auth.py', 'openapi.json']
          }
        ],
        projects: [
          {
            id: 'proj-py-mini-2',
            project_type: 'mini_project',
            title: 'High-Performance URL Shortener & Analytics API with Redis Cache',
            difficulty: 'Intermediate',
            description: 'Develop an async URL shortening service with Redis LRU caching, click analytics, and sub-5ms response latencies.',
            expected_outcome: 'FastAPI microservice with Swagger documentation and benchmark suite.',
            technologies: ['FastAPI', 'Redis', 'PostgreSQL', 'Docker'],
            deliverables: ['app/', 'docker-compose.yml'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'py-w3',
        week_number: 3,
        week_title: 'Distributed Background Tasks with Celery & Redis Queue',
        theme_description: 'Integrate asynchronous worker queues, periodic cron scheduling with Celery Beat, and distributed lock management in Redis.',
        learning_objectives: [
          'Offload heavy computations and external email/PDF rendering to background Celery workers',
          'Implement task retry mechanisms, dead letter queues, and flower monitoring',
          'Configure distributed Redis locks for concurrent transaction idempotency'
        ],
        topics: ['Celery Distributed Workers', 'Redis Message Broker', 'Celery Beat Cron Jobs', 'Idempotency Keys', 'Flower Monitoring Dashboard'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-py-w3-1',
            task_code: 'TASK-PY-03',
            title: 'Asynchronous PDF Invoice Generator & Email Dispatch Pipeline',
            description: 'Build a background worker pipeline that compiles dynamic HTML to PDF invoices and dispatches them via SMTP asynchronously.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['tasks.py', 'celery_app.py', 'sample_invoice.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-py-major-1',
            project_type: 'major_project',
            title: 'Distributed Web Scraping & Threat Intelligence Aggregator',
            difficulty: 'Advanced',
            description: 'Build an automated pipeline scraping public security feeds, parsing CVEs, and alerting via Webhooks with Celery workers.',
            expected_outcome: 'Distributed scraper microservice with live dashboard and export endpoints.',
            technologies: ['Python', 'Celery', 'Redis', 'FastAPI', 'Playwright'],
            deliverables: ['GitHub Repository', 'Docker Compose Setup', 'API Documentation'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'py-w4',
        week_number: 4,
        week_title: 'Production Testing (PyTest), Containerization & Cloud Deployment',
        theme_description: 'Author unit and integration test suites with PyTest and fixtures, optimize multi-stage Docker builds, and deploy to Cloud Run.',
        learning_objectives: [
          'Achieve > 85% test coverage using PyTest, mock fixtures, and factory-boy',
          'Author multi-stage distroless Dockerfiles with non-root security principles',
          'Set up GitHub Actions CI/CD to run linting, tests, and automated production deployment'
        ],
        topics: ['PyTest & Fixtures', 'Test Coverage Analysis', 'Multi-Stage Dockerfiles', 'GitHub Actions CI/CD', 'Google Cloud Run Ingress'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-py-w4-1',
            task_code: 'TASK-PY-04',
            title: 'PyTest Automated Test Suite & CI/CD GitHub Actions Pipeline',
            description: 'Author 30+ comprehensive unit and integration tests with coverage reporting and automated GitHub Actions workflow.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['tests/', '.github/workflows/ci.yml', 'coverage_report.xml']
          }
        ],
        projects: [
          {
            id: 'proj-py-capstone',
            project_type: 'capstone',
            title: 'Multi-Tenant SaaS Backend Engine with Stripe & Webhooks',
            difficulty: 'Advanced',
            description: 'Deploy a complete backend SaaS infrastructure with organization multi-tenancy, Stripe subscriptions, Celery workers, and Docker.',
            expected_outcome: 'Production cloud backend with Swagger docs, test suite, and live URL.',
            technologies: ['FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'Cloud Run'],
            deliverables: ['Live Cloud Run Endpoint', 'GitHub Repo', 'Capstone Documentation Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 4. Web Development (Full-Stack)
  {
    id: 'domain-web-dev',
    domain_code: 'FS',
    domain_name: 'Web Development',
    slug: 'web-development',
    category: 'Software Engineering',
    description: 'Master full-stack engineering with modern React 18, TypeScript, Tailwind CSS, Node.js/Express, PostgreSQL, Drizzle ORM, and Cloud Containerization.',
    icon_name: 'Globe',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Meta Front-End Developer', 'Meta Back-End Developer', 'AWS Certified Cloud Practitioner']
    },
    weeks: [
      {
        id: 'fs-w1',
        week_number: 1,
        week_title: 'Full-Stack Architecture & RESTful API Blueprint',
        theme_description: 'Design the relational database schema, set up Node.js/Express server structure, and implement secure JWT authentication middleware.',
        learning_objectives: [
          'Design normalized relational database schemas with primary/foreign keys and index constraints',
          'Implement Express.js backend with TypeScript, structured routers, and centralized error handling',
          'Secure API endpoints with bcrypt password hashing and JWT access/refresh token pairs'
        ],
        topics: ['Node.js & Express Architecture', 'TypeScript Server Setup', 'JWT & Bcrypt Security', 'RESTful API Standards', 'PostgreSQL Basics'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-fs-w1-1',
            task_code: 'TASK-FS-01',
            title: 'Express.js TypeScript REST API & JWT Authentication Middleware',
            description: 'Build a secure backend API with input validation, JWT token verification, and error middleware handling 400/401/404/500 responses.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/server.ts', 'src/middleware/auth.ts', 'postman_collection.json']
          }
        ],
        projects: [
          {
            id: 'proj-fs-mini-1',
            project_type: 'mini_project',
            title: 'Interactive Task & Notes Application with Filter States',
            difficulty: 'Intermediate',
            description: 'Build a responsive CRUD web app with client-side optimistic UI, search query debouncing, and local persistence.',
            expected_outcome: 'Polished single-page application with responsive Tailwind layout.',
            technologies: ['React 18', 'TypeScript', 'Tailwind CSS'],
            deliverables: ['GitHub Repository', 'Live Preview URL'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'fs-w2',
        week_number: 2,
        week_title: 'React 18 Frontend, State Management & Tailwind Styling',
        theme_description: 'Build responsive UI components with Tailwind CSS, implement client routing, and connect REST API endpoints with optimistic caching.',
        learning_objectives: [
          'Decompose complex user interfaces into reusable, accessible React 18 functional components',
          'Manage asynchronous application state using custom hooks, query caches, and context providers',
          'Enforce responsive design standards across mobile, tablet, and ultra-wide viewports'
        ],
        topics: ['React 18 Functional Components', 'Tailwind CSS Responsive Design', 'Custom Hooks & State', 'Form Validation (React Hook Form / Zod)', 'API Integration'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires completion of Sprint 1 tasks.' },
        tasks: [
          {
            id: 'task-fs-w2-1',
            task_code: 'TASK-FS-02',
            title: 'Responsive Dashboard Shell with Dynamic Sidebar & Data Tables',
            description: 'Build an admin dashboard with responsive navigation, sorting/filtering tables, and modal dialogs styled in Tailwind CSS.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/components/Dashboard.tsx', 'src/components/DataTable.tsx']
          }
        ],
        projects: [
          {
            id: 'proj-fs-mini-2',
            project_type: 'mini_project',
            title: 'Real-Time Markdown Documentation & Blog Publishing Engine',
            difficulty: 'Intermediate',
            description: 'Create a rich text & markdown publishing platform with syntax highlighting, live preview, and reading time computation.',
            expected_outcome: 'Modern blog/documentation UI with markdown parser.',
            technologies: ['React', 'React-Markdown', 'Tailwind CSS', 'Lucide Icons'],
            deliverables: ['GitHub Repository', 'Live App Link'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'fs-w3',
        week_number: 3,
        week_title: 'PostgreSQL Database Integration & Drizzle/Prisma ORM',
        theme_description: 'Implement complex relational database queries, migration scripts, and index optimizations for sub-millisecond query performance.',
        learning_objectives: [
          'Connect React frontend with Express backend and live PostgreSQL database',
          'Write type-safe SQL queries using Drizzle ORM / Prisma with relation loading',
          'Implement database transactions and optimistic locking to prevent race conditions'
        ],
        topics: ['PostgreSQL & Connection Pooling', 'Drizzle ORM / Prisma', 'Database Transactions', 'Query Optimization & Indexing', 'Full-Stack Integration'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-fs-w3-1',
            task_code: 'TASK-FS-03',
            title: 'Relational Schema Migrations & Transactional Checkout Pipeline',
            description: 'Implement a database schema with orders, line items, customers, and a transactional checkout endpoint with rollback support.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/db/schema.ts', 'src/controllers/orderController.ts']
          }
        ],
        projects: [
          {
            id: 'proj-fs-major-1',
            project_type: 'major_project',
            title: 'Real-Time Collaborative Kanban Project Management Board',
            difficulty: 'Advanced',
            description: 'Build a Trello-like real-time workspace with column drag-and-drop, WebSocket live collaborator avatars, and activity logs.',
            expected_outcome: 'Full-stack collaborative kanban board deployed with persistent database.',
            technologies: ['React 18', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'Tailwind'],
            deliverables: ['GitHub Repository', 'Live Application URL', 'Demo Video'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'fs-w4',
        week_number: 4,
        week_title: 'Production CI/CD, Containerization & Cloud Run Deployment',
        theme_description: 'Containerize the full-stack application with Docker multi-stage builds, configure GitHub Actions CI/CD, and deploy to production.',
        learning_objectives: [
          'Author production multi-stage Dockerfiles combining Vite static client and Express backend',
          'Configure automated testing and deployment workflows in GitHub Actions',
          'Deploy the container to Google Cloud Run / Vercel with HTTPS and custom domain configuration'
        ],
        topics: ['Docker Multi-Stage Builds', 'GitHub Actions CI/CD', 'Google Cloud Run / Vercel', 'OWASP Web Security Hardening', 'Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-fs-w4-1',
            task_code: 'TASK-FS-04',
            title: 'Multi-Stage Dockerfile & Production Cloud Run Deployment',
            description: 'Containerize the full-stack application into a single self-contained production bundle and deploy to Google Cloud Run.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['Dockerfile', '.github/workflows/deploy.yml', 'live_url.txt']
          }
        ],
        projects: [
          {
            id: 'proj-fs-capstone',
            project_type: 'capstone',
            title: 'Full-Featured E-Commerce SaaS Platform with Stripe Payments',
            difficulty: 'Advanced',
            description: 'Build an end-to-end multi-vendor e-commerce store with product search, cart, Stripe webhook checkout, and merchant order management.',
            expected_outcome: 'Production e-commerce platform with verified live URL and documentation.',
            technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Stripe API'],
            deliverables: ['Verified Live URL', 'Public GitHub Repo', 'Academic Internship Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 5. App Development
  {
    id: 'domain-app-dev',
    domain_code: 'AD',
    domain_name: 'App Development',
    slug: 'app-development',
    category: 'Mobile & Device Engineering',
    description: 'Build cross-platform mobile apps with React Native / Flutter, mobile navigation, offline SQLite caching, native device sensors, push notifications, and App Store pipelines.',
    icon_name: 'Smartphone',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Meta React Native Specialization', 'Google Associate Android Developer']
    },
    weeks: [
      {
        id: 'ad-w1',
        week_number: 1,
        week_title: 'Mobile Architecture, Component Layouts & React Navigation',
        theme_description: 'Setup Expo/React Native development environment, build responsive native screens with Flexbox, and configure stack/tab navigation.',
        learning_objectives: [
          'Master mobile Flexbox layouts, SafeAreaViews, and pixel-density scaling',
          'Implement nested stack, bottom-tab, and drawer navigation flows',
          'Manage device theme switching (light/dark mode) and responsive dimensions'
        ],
        topics: ['React Native / Expo Setup', 'Flexbox Mobile Layouts', 'React Navigation v6', 'Touch Gestures & Feedback', 'Mobile Design Guidelines'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-ad-w1-1',
            task_code: 'TASK-AD-01',
            title: 'Multi-Screen Mobile Navigation Hierarchy with Tab Bars',
            description: 'Implement a mobile onboarding and nested tab navigation flow with smooth screen transitions and typed navigation parameters.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['App.tsx', 'navigation/RootNavigator.tsx', 'demo_recording.mp4']
          }
        ],
        projects: [
          {
            id: 'proj-ad-mini-1',
            project_type: 'mini_project',
            title: 'Personal Fitness & Daily Habit Streak Mobile Tracker',
            difficulty: 'Intermediate',
            description: 'Build an intuitive habit tracker app with haptic feedback, streak progress rings, and local state management.',
            expected_outcome: 'Smooth mobile app with animated streak counters and touch interactions.',
            technologies: ['React Native', 'Expo', 'Reanimated', 'AsyncStorage'],
            deliverables: ['GitHub Repository', 'Expo Snack Link'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'ad-w2',
        week_number: 2,
        week_title: 'Offline-First Architecture, SQLite & State Synchronization',
        theme_description: 'Store relational data locally with SQLite / WatermelonDB, manage optimistic UI updates, and sync data when reconnecting to network.',
        learning_objectives: [
          'Design local mobile SQLite databases for zero-latency offline performance',
          'Implement network connectivity listeners (NetInfo) and synchronization queues',
          'Build secure credential storage using Expo SecureStore / Keychain'
        ],
        topics: ['Local SQLite on Mobile', 'Offline-First Sync Queues', 'Expo SecureStore & Keychain', 'NetInfo Connection Monitoring', 'Async Redux / Zustand'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires approval of Week 1 navigation tasks.' },
        tasks: [
          {
            id: 'task-ad-w2-1',
            task_code: 'TASK-AD-02',
            title: 'Offline-First SQLite Note-Taking & Voice Memo Sync Engine',
            description: 'Build an offline-first storage layer that queues pending mutations while offline and syncs seamlessly upon network reconnection.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/db/sqlite.ts', 'src/services/syncQueue.ts']
          }
        ],
        projects: [
          {
            id: 'proj-ad-mini-2',
            project_type: 'mini_project',
            title: 'Expense & Budget Tracker with Interactive Charts',
            difficulty: 'Intermediate',
            description: 'Develop an offline-first personal finance app with monthly expense categorizations, category pie charts, and receipt image attachments.',
            expected_outcome: 'Feature-complete mobile finance app with visual data analytics.',
            technologies: ['React Native', 'SQLite', 'Victory Native Charts', 'Expo Camera'],
            deliverables: ['GitHub Repo', 'APK Build Download'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'ad-w3',
        week_number: 3,
        week_title: 'Native Device APIs: Camera, Geolocation & Push Notifications',
        theme_description: 'Integrate native device sensors, interactive GPS map tracking with markers, camera capture, and Firebase Cloud Messaging push alerts.',
        learning_objectives: [
          'Access camera hardware, image cropping, and local media library permissions',
          'Implement background GPS location tracking and route rendering with react-native-maps',
          'Handle foreground and background push notification payloads with deep-linking'
        ],
        topics: ['Expo Camera & Image Picker', 'Geolocation & Map Tracking', 'Firebase Push Notifications (FCM)', 'Deep Linking & Universal Links', 'Biometric Authentication'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-ad-w3-1',
            task_code: 'TASK-AD-03',
            title: 'Live GPS Map Tracking with Push Notification Geofence Alerts',
            description: 'Implement real-time device coordinate tracking on a map with marker clustering and geofence notification triggers.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/screens/MapScreen.tsx', 'src/services/notifications.ts']
          }
        ],
        projects: [
          {
            id: 'proj-ad-major-1',
            project_type: 'major_project',
            title: 'On-Demand Food Delivery & Real-Time Courier Tracking App',
            difficulty: 'Advanced',
            description: 'Build a multi-screen mobile food ordering app with live delivery route mapping, menu customizations, and push status alerts.',
            expected_outcome: 'Complete consumer food ordering mobile app with animated map tracking.',
            technologies: ['React Native', 'TypeScript', 'react-native-maps', 'Firebase FCM', 'Tailwind NativeWind'],
            deliverables: ['GitHub Repository', 'Live APK / iOS TestFlight Link', 'Video Walkthrough'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'ad-w4',
        week_number: 4,
        week_title: 'Performance Profiling, EAS Build & App Store Distribution',
        theme_description: 'Profile 60fps animations with React DevTools, configure app icons & splash screens, and automate cloud builds using EAS (Expo Application Services).',
        learning_objectives: [
          'Profile and eliminate JavaScript thread bottleneck re-renders for smooth 60fps animations',
          'Configure native credentials (keystores, provisioning profiles) for Android & iOS',
          'Generate standalone production release binaries (.apk / .aab / .ipa) via EAS Build'
        ],
        topics: ['React Native Performance & Profiling', 'Hermes Engine Optimization', 'EAS Build & Credentials', 'App Store / Play Store Preparation', 'Capstone Showcase'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-ad-w4-1',
            task_code: 'TASK-AD-04',
            title: 'EAS Production Build Configuration & Play Store Manifest Audit',
            description: 'Configure eas.json, generate signing credentials, author app store assets (icons, splash, screenshots), and build production APK.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['eas.json', 'app.json', 'production-release.apk']
          }
        ],
        projects: [
          {
            id: 'proj-ad-capstone',
            project_type: 'capstone',
            title: 'Cross-Platform Social Marketplace & Peer-to-Peer Chat App',
            difficulty: 'Advanced',
            description: 'Deliver a production-ready mobile marketplace with item listings, camera photo uploads, real-time 1-on-1 socket chat, and biometric login.',
            expected_outcome: 'Full-featured cross-platform mobile app with installable release artifact and report.',
            technologies: ['React Native', 'TypeScript', 'Node.js Backend', 'WebSockets', 'SQLite', 'EAS Build'],
            deliverables: ['Installable Release APK', 'GitHub Repo', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 6. Cybersecurity
  {
    id: 'domain-cybersecurity',
    domain_code: 'CS',
    domain_name: 'Cybersecurity',
    slug: 'cybersecurity',
    category: 'Security & Infrastructure',
    description: 'Master network packet analysis with Wireshark, OWASP Top 10 vulnerability exploitation & remediation, Metasploit penetration testing, SOC SIEM incident response, and ISO 27001 auditing.',
    icon_name: 'Shield',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['CompTIA Security+', 'Certified Ethical Hacker (CEH)', 'ISC2 Systems Security Certified Practitioner (SSCP)']
    },
    weeks: [
      {
        id: 'cs-w1',
        week_number: 1,
        week_title: 'Network Traffic Analysis, Wireshark & Threat Modeling',
        theme_description: 'Analyze raw packet captures using Wireshark, detect malicious payloads, and construct STRIDE threat models for distributed cloud architectures.',
        learning_objectives: [
          'Capture and decode TCP/IP, DNS, and TLS handshakes using Wireshark and tcpdump',
          'Identify port scanning, SYN floods, ARP spoofing, and rogue DHCP attacks in PCAP files',
          'Author STRIDE & DREAD threat model assessments for enterprise web applications'
        ],
        topics: ['TCP/IP Protocol Suite', 'Wireshark & Packet Dissection', 'Nmap Network Reconnaissance', 'STRIDE Threat Modeling', 'Network Defense Principles'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-cs-w1-1',
            task_code: 'TASK-CS-01',
            title: 'PCAP Packet Investigation & Malicious Reconnaissance Detection',
            description: 'Analyze a forensic PCAP file to pinpoint attacker IP, compromised credentials, exfiltrated payload, and attack timeline.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['forensic_investigation_report.pdf', 'wireshark_filters.txt']
          }
        ],
        projects: [
          {
            id: 'proj-cs-mini-1',
            project_type: 'mini_project',
            title: 'Automated Port Scanner & Service Vulnerability Enumerator',
            difficulty: 'Intermediate',
            description: 'Build a Python socket tool that scans target networks, identifies banner versions, and maps detected services to known CVEs.',
            expected_outcome: 'Clean CLI vulnerability scanner tool with formatted terminal output.',
            technologies: ['Python 3', 'Sockets', 'Scapy', 'NVD CVE API'],
            deliverables: ['vuln_scanner.py', 'scan_report.json'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'cs-w2',
        week_number: 2,
        week_title: 'Web Application Security & OWASP Top 10 Mitigation',
        theme_description: 'Audit applications against SQL injection, XSS, CSRF, SSRF, and broken access controls; implement robust input sanitization and WAF rules.',
        learning_objectives: [
          'Audit and exploit SQLi, Blind SQLi, Stored XSS, and IDOR vulnerabilities in lab environments',
          'Implement defense-in-depth sanitization, parameterized queries, and Content Security Policy (CSP)',
          'Configure ModSecurity WAF rules to detect and block malicious automated HTTP payloads'
        ],
        topics: ['OWASP Top 10 Vulnerabilities', 'SQL Injection & Blind SQLi', 'Cross-Site Scripting (XSS)', 'Broken Access Control & IDOR', 'CSP & Security Headers'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires completion of Sprint 1.' },
        tasks: [
          {
            id: 'task-cs-w2-1',
            task_code: 'TASK-CS-02',
            title: 'Web Application Vulnerability Assessment & Hardening Patch',
            description: 'Audit a vulnerable web application, author proof-of-concept exploits, and supply hardened source code patches resolving all OWASP holes.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['vulnerability_audit.pdf', 'patched_source_code.zip']
          }
        ],
        projects: [
          {
            id: 'proj-cs-mini-2',
            project_type: 'mini_project',
            title: 'Static Security Code Analyzer (SAST) for Python & JavaScript',
            difficulty: 'Intermediate',
            description: 'Develop a lightweight SAST utility that parses AST syntax trees to flag hardcoded secrets, dangerous eval() calls, and raw SQL queries.',
            expected_outcome: 'Automated CI/CD security linter scanning repositories for security flaws.',
            technologies: ['Python AST', 'Regex', 'GitHub Actions'],
            deliverables: ['sast_linter.py', 'sample_audit.json'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'cs-w3',
        week_number: 3,
        week_title: 'Penetration Testing, Metasploit & Privilege Escalation',
        theme_description: 'Execute controlled penetration tests against vulnerable lab machines, document proof-of-concept exploits, and patch root privilege holes.',
        learning_objectives: [
          'Execute targeted exploit workflows using Metasploit Framework against unpatched services',
          'Identify Linux and Windows local privilege escalation misconfigurations (SUID, Sudoers, Unquoted Paths)',
          'Author formal industry-standard Penetration Testing Executive & Technical Reports'
        ],
        topics: ['Metasploit Framework', 'Linux Privilege Escalation', 'Windows PrivEsc & Sudoers', 'Payload Encoding & Evasion', 'Formal Pentest Reporting'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-cs-w3-1',
            task_code: 'TASK-CS-03',
            title: 'Lab Penetration Test & Formal Technical Remediation Report',
            description: 'Perform a comprehensive black-box pentest on target lab instance, capture root flag, and author a professional penetration testing report.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['pentest_executive_summary.pdf', 'technical_remediation_matrix.xlsx']
          }
        ],
        projects: [
          {
            id: 'proj-cs-major-1',
            project_type: 'major_project',
            title: 'Enterprise Identity & Access Management (IAM) Audit Framework',
            difficulty: 'Advanced',
            description: 'Build an automated IAM compliance scanner auditing AWS/Azure role definitions for over-privileged policies and privilege escalation paths.',
            expected_outcome: 'Cloud security posture management tool with interactive risk scoring.',
            technologies: ['Python', 'Boto3', 'AWS IAM', 'Graphviz'],
            deliverables: ['GitHub Repository', 'IAM Audit Tool', 'Sample Security Assessment'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'cs-w4',
        week_number: 4,
        week_title: 'SOC Incident Response Playbooks & Security Compliance Audit',
        theme_description: 'Design automated SIEM alerting rules, author formal incident response post-mortems, and deliver an enterprise security audit.',
        learning_objectives: [
          'Author SIEM correlation rules in Wazuh / Splunk / Elastic to detect credential stuffing and lateral movement',
          'Execute the 6-phase NIST Incident Response lifecycle (Preparation to Lessons Learned)',
          'Deliver an ISO 27001 & SOC 2 compliance readiness audit and defend in viva evaluation'
        ],
        topics: ['SIEM & Wazuh / Elastic', 'NIST SP 800-61 Incident Response', 'Ransomware Containment Playbooks', 'SOC 2 & ISO 27001 Compliance', 'Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-cs-w4-1',
            task_code: 'TASK-CS-04',
            title: 'SIEM Correlation Rule Authoring & Incident Post-Mortem Playbook',
            description: 'Author 5 custom SIEM detection rules and author a comprehensive incident response post-mortem for a simulated ransomware outbreak.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['siem_rules.yml', 'incident_response_postmortem.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-cs-capstone',
            project_type: 'capstone',
            title: 'Cloud-Native Threat Detection & Automated Honeypot Defense Mesh',
            difficulty: 'Advanced',
            description: 'Deploy a multi-service cloud honeypot monitoring SSH and HTTP attacks, parsing attacker IPs, and automatically updating firewall blocklists.',
            expected_outcome: 'Live honeypot network with real-time attack visualization dashboard.',
            technologies: ['Linux', 'Docker', 'Python', 'Elasticsearch', 'Kibana', 'Cloud Run'],
            deliverables: ['Live Threat Dashboard URL', 'GitHub Repo', 'Academic Internship Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 7. Cloud & DevOps
  {
    id: 'domain-cloud-devops',
    domain_code: 'CL',
    domain_name: 'Cloud & DevOps',
    slug: 'cloud-devops',
    category: 'Security & Infrastructure',
    description: 'Master Linux server hardening, Docker multi-stage containerization, Kubernetes cluster orchestration, Terraform Infrastructure as Code (IaC), GitOps CI/CD, and Prometheus/Grafana monitoring.',
    icon_name: 'Cloud',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['AWS Certified Solutions Architect – Associate', 'Certified Kubernetes Administrator (CKA)', 'HashiCorp Certified: Terraform Associate']
    },
    weeks: [
      {
        id: 'cl-w1',
        week_number: 1,
        week_title: 'Linux Server Hardening & Multi-Stage Docker Containerization',
        theme_description: 'Configure secure Linux servers, author minimal distroless Dockerfiles, and implement container health checks.',
        learning_objectives: [
          'Harden Linux production servers with UFW firewalls, SSH key policies, and fail2ban',
          'Author optimized multi-stage Dockerfiles reducing image size by > 80%',
          'Implement Docker container health checks, volume mounts, and bridge network isolation'
        ],
        topics: ['Linux Administration & Bash', 'SSH & Firewall Hardening', 'Docker Architecture & Layers', 'Multi-Stage Dockerfiles', 'Docker Compose Microservices'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-cl-w1-1',
            task_code: 'TASK-CL-01',
            title: 'Hardened Distroless Multi-Service Docker Compose Stack',
            description: 'Author an optimized Docker Compose stack running Node.js, Python FastAPI, and PostgreSQL with non-root security and volume backups.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['Dockerfile', 'docker-compose.yml', 'hardening_checklist.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-cl-mini-1',
            project_type: 'mini_project',
            title: 'Automated Linux Server Backup & Disaster Recovery Bash Script',
            difficulty: 'Intermediate',
            description: 'Write a robust Bash utility performing incremental encrypted backups to cloud object storage with Slack failure alerts.',
            expected_outcome: 'Production cron backup script with encryption and alerting.',
            technologies: ['Bash', 'GnuPG', 'AWS S3 CLI', 'Systemd Timers'],
            deliverables: ['backup.sh', 'systemd_service/'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'cl-w2',
        week_number: 2,
        week_title: 'Kubernetes Cluster Orchestration, Services & Ingress Routing',
        theme_description: 'Deploy stateless and stateful microservices to Kubernetes clusters using Deployments, ConfigMaps, Secrets, and Ingress.',
        learning_objectives: [
          'Author declarative Kubernetes manifests (Deployments, Services, ConfigMaps, Secrets)',
          'Configure Horizontal Pod Autoscaling (HPA) based on CPU and memory thresholds',
          'Implement Nginx Ingress controllers with TLS certificate automation via Cert-Manager'
        ],
        topics: ['Kubernetes Architecture (k8s)', 'Pods, Deployments & ReplicaSets', 'ClusterIP, NodePort & Ingress', 'ConfigMaps & Secrets', 'Horizontal Pod Autoscaling (HPA)'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires approval of Week 1 Docker tasks.' },
        tasks: [
          {
            id: 'task-cl-w2-1',
            task_code: 'TASK-CL-02',
            title: 'High-Availability Kubernetes Deployment Manifests & Ingress',
            description: 'Write complete Kubernetes YAML specifications for a microservice cluster with readiness/liveness probes, HPA, and Ingress routing.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['k8s/deployment.yaml', 'k8s/ingress.yaml', 'k8s/hpa.yaml']
          }
        ],
        projects: [
          {
            id: 'proj-cl-mini-2',
            project_type: 'mini_project',
            title: 'Helm Chart Packaging for Multi-Tier Microservice Application',
            difficulty: 'Intermediate',
            description: 'Package a multi-tier web application into reusable Helm charts with dynamic value overrides for dev/staging/prod environments.',
            expected_outcome: 'Production-ready Helm chart repository.',
            technologies: ['Helm 3', 'Kubernetes', 'YAML'],
            deliverables: ['helm-chart/', 'values-prod.yaml'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'cl-w3',
        week_number: 3,
        week_title: 'Infrastructure as Code (IaC) with Terraform & Cloud Provisioning',
        theme_description: 'Define reproducible cloud infrastructure using modular Terraform scripts with remote state locking in AWS/GCP.',
        learning_objectives: [
          'Author modular, DRY Terraform code to provision VPCs, Subnets, Compute instances, and Managed Databases',
          'Manage Terraform remote state storage in S3/GCS with DynamoDB state locking',
          'Implement automated Terraform linting and security scanning (tfsec / tflint)'
        ],
        topics: ['Terraform HCL Syntax', 'Cloud VPC & Subnet Architecture', 'Terraform Modules & Variables', 'Remote State & Locking', 'Tfsec Security Scanning'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-cl-w3-1',
            task_code: 'TASK-CL-03',
            title: 'Modular Terraform Multi-Tier Cloud VPC & Cluster Blueprint',
            description: 'Author a complete Terraform module provisioning a 3-tier VPC, public/private subnets, NAT gateways, and container cluster.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['main.tf', 'variables.tf', 'terraform_plan.txt']
          }
        ],
        projects: [
          {
            id: 'proj-cl-major-1',
            project_type: 'major_project',
            title: 'Automated GitOps CI/CD Pipeline with GitHub Actions & ArgoCD',
            difficulty: 'Advanced',
            description: 'Build a GitOps continuous delivery pipeline that automatically syncs code changes from GitHub to a live Kubernetes cluster via ArgoCD.',
            expected_outcome: 'Zero-downtime automated deployment pipeline with rollbacks.',
            technologies: ['GitHub Actions', 'ArgoCD', 'Kubernetes', 'Docker', 'Google Cloud'],
            deliverables: ['GitHub Repository', 'ArgoCD Sync Screenshots', 'CI/CD Architecture Doc'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'cl-w4',
        week_number: 4,
        week_title: 'Production Monitoring (Prometheus/Grafana) & SRE Capstone',
        theme_description: 'Automate build-test-deploy cycles, configure real-time Prometheus metrics, Grafana dashboards, and SRE incident response alerts.',
        learning_objectives: [
          'Deploy Prometheus Operator and Grafana for real-time cluster metric visualization',
          'Configure Alertmanager rules dispatching critical Slack/PagerDuty alerts for high latencies and error rates',
          'Define Service Level Objectives (SLOs), Service Level Indicators (SLIs), and Error Budgets'
        ],
        topics: ['Prometheus Metric Scraping', 'Grafana Dashboard Creation', 'Alertmanager & On-Call Routing', 'Site Reliability Engineering (SRE) & SLOs', 'Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-cl-w4-1',
            task_code: 'TASK-CL-04',
            title: 'Prometheus Alertmanager Rules & Custom Grafana SRE Dashboard',
            description: 'Deploy Prometheus and Grafana, author 10 custom alert rules (CPU, 5xx errors, memory leak), and build a comprehensive monitoring board.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['grafana_dashboard.json', 'prometheus_alerts.yml']
          }
        ],
        projects: [
          {
            id: 'proj-cl-capstone',
            project_type: 'capstone',
            title: 'Enterprise Multi-Region Cloud Infrastructure & Auto-Healing Platform',
            difficulty: 'Advanced',
            description: 'Provision and deploy a resilient multi-region cloud application with Terraform, Kubernetes, ArgoCD GitOps, and Prometheus monitoring.',
            expected_outcome: 'Fully automated enterprise cloud deployment with monitoring and live URL.',
            technologies: ['Terraform', 'Kubernetes', 'Google Cloud Run', 'GitHub Actions', 'Prometheus', 'Grafana'],
            deliverables: ['Live Infrastructure Endpoint', 'GitHub Repo', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 8. UI/UX Design
  {
    id: 'domain-ui-ux-design',
    domain_code: 'UX',
    domain_name: 'UI/UX Design',
    slug: 'ui-ux-design',
    category: 'Design & Growth',
    description: 'Master user research, wireframing, design systems in Figma, Auto-Layout, interactive prototyping, micro-interactions, usability testing, and developer handoff specs.',
    icon_name: 'Palette',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Google UX Design Professional Certificate', 'Interaction Design Foundation (IxDF) Certified UX Designer']
    },
    weeks: [
      {
        id: 'ux-w1',
        week_number: 1,
        week_title: 'User Research, Information Architecture & Wireframing',
        theme_description: 'Conduct user interviews, synthesize personas and empathy maps, build information architecture sitemaps, and create low-fidelity wireframes.',
        learning_objectives: [
          'Conduct qualitative user interviews and synthesize insights into user personas',
          'Construct intuitive Information Architecture (IA) sitemaps and user journey maps',
          'Create rapid low-fidelity wireframes exploring multiple navigational solutions'
        ],
        topics: ['User Research Methodologies', 'Personas & Empathy Maps', 'User Journey Mapping', 'Information Architecture & Sitemaps', 'Low-Fidelity Wireframing'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-ux-w1-1',
            task_code: 'TASK-UX-01',
            title: 'User Research Synthesis, Personas & IA Sitemap Documentation',
            description: 'Conduct user research for a target problem space, author 2 detailed personas, and produce a structured user journey map and IA sitemap.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['user_research_deck.pdf', 'information_architecture.png']
          }
        ],
        projects: [
          {
            id: 'proj-ux-mini-1',
            project_type: 'mini_project',
            title: 'Low-Fidelity Wireframe Flow for Telemedicine Consultation App',
            difficulty: 'Intermediate',
            description: 'Design a 10-screen low-fidelity wireframe prototype detailing patient booking, doctor consultation, and digital prescriptions.',
            expected_outcome: 'Figma wireframe file with linked interactive navigation flow.',
            technologies: ['Figma', 'FigJam', 'Miro'],
            deliverables: ['Figma Wireframe Link', 'PDF Presentation'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'ux-w2',
        week_number: 2,
        week_title: 'Scalable Design Systems, Auto-Layout & Typography in Figma',
        theme_description: 'Build enterprise design systems with color tokens, typography scales, responsive Auto-Layout components, and variable states.',
        learning_objectives: [
          'Establish accessible WCAG AAA color palettes with mathematical contrast ratios',
          'Construct complex component libraries utilizing Figma Auto-Layout v4 and component properties',
          'Define design tokens for spacing, typography, shadows, and radii'
        ],
        topics: ['Figma Design Systems', 'Auto-Layout Masterclass', 'Design Tokens & Variables', 'WCAG Contrast Accessibility', 'Component Variants & Slots'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires completion of Sprint 1 wireframes.' },
        tasks: [
          {
            id: 'task-ux-w2-1',
            task_code: 'TASK-UX-02',
            title: 'Comprehensive Figma Design System with 40+ Atomic Components',
            description: 'Author a complete design system in Figma featuring buttons, inputs, dropdowns, cards, modals, and badge components in all interactive states.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['figma_design_system_url.txt', 'component_specs.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ux-mini-2',
            project_type: 'mini_project',
            title: 'Dark & Light Mode Design System with Figma Variables',
            difficulty: 'Intermediate',
            description: 'Create a dynamic token-swapping UI system in Figma that switches seamlessly between high-contrast light and twilight dark themes.',
            expected_outcome: 'Figma file showcasing dynamic variable-mode theme swapping.',
            technologies: ['Figma Variables', 'Design Tokens'],
            deliverables: ['Figma Link', 'Theme Comparison Deck'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'ux-w3',
        week_number: 3,
        week_title: 'High-Fidelity UI, Micro-Interactions & Prototyping',
        theme_description: 'Craft high-fidelity screens, smart animations, micro-interactions, and realistic interactive prototypes.',
        learning_objectives: [
          'Design visually stunning high-fidelity UI screens adhering to visual hierarchy principles',
          'Create complex micro-interactions and screen transitions using Figma Smart Animate',
          'Conduct unmoderated usability testing with Maze/UserTesting and compute SUS scores'
        ],
        topics: ['High-Fidelity UI Craftsmanship', 'Figma Smart Animate', 'Micro-Interactions & Motion', 'Usability Testing & Maze', 'System Usability Scale (SUS)'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-ux-w3-1',
            task_code: 'TASK-UX-03',
            title: 'High-Fidelity Interactive Prototype & Usability Test Report',
            description: 'Build a high-fidelity prototype with smart animations, run a usability test on 5 users, and synthesize usability findings and SUS scores.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['interactive_prototype_link.txt', 'usability_report.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-ux-major-1',
            project_type: 'major_project',
            title: 'Modern FinTech Banking & Wealth Management Mobile App UI/UX',
            difficulty: 'Advanced',
            description: 'Design an end-to-end 25+ screen mobile banking application with money transfers, investment analytics, and virtual card management.',
            expected_outcome: 'Polished high-fidelity Figma prototype with usability validation report.',
            technologies: ['Figma', 'Smart Animate', 'Maze Usability', 'FigJam'],
            deliverables: ['Public Figma Prototype Link', 'Case Study PDF', 'Interactive Demo Video'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'ux-w4',
        week_number: 4,
        week_title: 'Developer Handoff Specs, Case Study & Portfolio Defense',
        theme_description: 'Document design tokens, author developer handoff specifications with redlines, publish a comprehensive Behance case study, and defend in review.',
        learning_objectives: [
          'Author developer handoff documentation with spacing tokens, CSS specs, and asset exports',
          'Construct a world-class Behance / Notion product design case study showcasing design thinking',
          'Defend design rationale, trade-offs, and usability metrics in final academic viva'
        ],
        topics: ['Developer Handoff Specs', 'Redlines & CSS Token Export', 'Behance / Medium Case Studies', 'Design Storytelling', 'Portfolio Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-ux-w4-1',
            task_code: 'TASK-UX-04',
            title: 'Developer Handoff Specification Package & Design System Tokens',
            description: 'Create redline layout specifications, export SVG/PNG icon sprites, and define Tailwind config token mappings for frontend engineers.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['developer_handoff_guide.pdf', 'tailwind_tokens.json']
          }
        ],
        projects: [
          {
            id: 'proj-ux-capstone',
            project_type: 'capstone',
            title: 'Enterprise AI Workspace & Productivity Suite Design Case Study',
            difficulty: 'Advanced',
            description: 'Deliver an end-to-end product design case study for an AI workspace app including research, design system, interactive prototype, and handoff.',
            expected_outcome: 'Publish-ready UX case study on Behance/Portfolio with verified certificate eligibility.',
            technologies: ['Figma', 'FigJam', 'Behance', 'Lottie Animations'],
            deliverables: ['Live Behance / Portfolio Case Study URL', 'Figma Master File', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 9. Blockchain & Web3
  {
    id: 'domain-blockchain-web3',
    domain_code: 'BC',
    domain_name: 'Blockchain & Web3',
    slug: 'blockchain-web3',
    category: 'Software Engineering',
    description: 'Master Solidity smart contracts, Hardhat/Foundry testing, ERC-20 / ERC-721 tokenomics, gas optimization, Ethers.js / Wagmi frontend integration, and smart contract security auditing.',
    icon_name: 'Boxes',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Certified Ethereum Developer', 'Consensys Blockchain Developer Bootcamp', 'HackerRank Solidity / Web3']
    },
    weeks: [
      {
        id: 'bc-w1',
        week_number: 1,
        week_title: 'Solidity Smart Contract Architecture & Hardhat Development',
        theme_description: 'Write secure Solidity 0.8.x smart contracts, configure local Hardhat development nodes, and execute automated unit tests with Chai.',
        learning_objectives: [
          'Write modular Solidity smart contracts with modifiers, custom errors, and events',
          'Deploy and interact with contracts on local Hardhat / Anvil Ethereum test environments',
          'Author automated TypeScript unit tests validating state transitions and edge reverts'
        ],
        topics: ['Ethereum Virtual Machine (EVM)', 'Solidity 0.8.x Syntax', 'Hardhat & TypeScript Tests', 'Events & Custom Errors', 'Gas Optimization Basics'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-bc-w1-1',
            task_code: 'TASK-BC-01',
            title: 'Multi-Signature Vault Smart Contract with Time-Locked Withdrawals',
            description: 'Write a secure multi-sig wallet contract requiring M-of-N owner approvals and timelock delays before executing value transfers.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['contracts/MultiSigVault.sol', 'test/MultiSigVault.test.ts']
          }
        ],
        projects: [
          {
            id: 'proj-bc-mini-1',
            project_type: 'mini_project',
            title: 'Decentralized Crowdfunding & Milestone Escrow Protocol',
            difficulty: 'Intermediate',
            description: 'Build an on-chain crowdfunding protocol where funds are locked in escrow and released only after contributor milestone votes.',
            expected_outcome: 'Solidity contract with complete Hardhat test suite.',
            technologies: ['Solidity', 'Hardhat', 'TypeScript', 'Ethers.js'],
            deliverables: ['contracts/Crowdfund.sol', 'test/Crowdfund.ts'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'bc-w2',
        week_number: 2,
        week_title: 'Token Standards (ERC-20, ERC-721, ERC-1155) & Staking Logic',
        theme_description: 'Implement OpenZeppelin token standards, custom staking reward calculation algorithms, and dynamic on-chain metadata generators.',
        learning_objectives: [
          'Deploy compliant ERC-20 utility tokens and ERC-721 NFT collections with royalty standards (ERC-2981)',
          'Implement gas-efficient staking reward distributors using mathematical rate models',
          'Generate base64 on-chain SVG metadata without relying on centralized IPFS servers'
        ],
        topics: ['OpenZeppelin Standards', 'ERC-20 & ERC-721 Specs', 'DeFi Staking Math & Yield', 'ERC-2981 Royalties', 'On-Chain SVG NFTs'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 1 tests.' },
        tasks: [
          {
            id: 'task-bc-w2-1',
            task_code: 'TASK-BC-02',
            title: 'Gas-Optimized Staking Vault & Yield Token Distribution Contract',
            description: 'Implement an ERC-20 staking contract that distributes rewards proportionally per second with reentrancy protection.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['contracts/StakingPool.sol', 'test/StakingPool.test.ts']
          }
        ],
        projects: [
          {
            id: 'proj-bc-mini-2',
            project_type: 'mini_project',
            title: 'Dynamic Generative NFT Collection with On-Chain SVG Engine',
            difficulty: 'Intermediate',
            description: 'Create an ERC-721 smart contract that renders dynamic SVG generative art directly inside the Ethereum blockchain state.',
            expected_outcome: 'Deployable smart contract with verified Sepolia testnet address.',
            technologies: ['Solidity', 'OpenZeppelin', 'Base64.sol'],
            deliverables: ['contracts/OnChainNFT.sol', 'sepolia_contract_address.txt'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'bc-w3',
        week_number: 3,
        week_title: 'DApp Frontend Integration with Wagmi, Viem & MetaMask',
        theme_description: 'Connect modern React web frontends to blockchain smart contracts using Wagmi v2, Viem, RainbowKit, and WalletConnect.',
        learning_objectives: [
          'Integrate wallet connection modal (MetaMask, Coinbase, WalletConnect) with RainbowKit',
          'Execute smart contract read queries and state-changing transaction writes with Viem',
          'Handle pending transaction confirmations, optimistic state, and blockchain event listeners'
        ],
        topics: ['Wagmi v2 & Viem', 'RainbowKit Wallet Connect', 'Contract ABI Hooks', 'Transaction Lifecycle & Gas Estimation', 'The Graph Subgraphs'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-bc-w3-1',
            task_code: 'TASK-BC-03',
            title: 'Full-Stack Web3 DApp Interface with Live Blockchain Interaction',
            description: 'Build a React 18 frontend with Wagmi v2 connecting to your deployed Sepolia contract with live token balance and deposit widgets.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['src/components/Web3DApp.tsx', 'src/hooks/useContract.ts']
          }
        ],
        projects: [
          {
            id: 'proj-bc-major-1',
            project_type: 'major_project',
            title: 'Decentralized Exchange (DEX) Automated Market Maker (AMM)',
            difficulty: 'Advanced',
            description: 'Build a Uniswap v2-style AMM protocol featuring Constant Product Market Maker (x*y=k) liquidity pools and swapping UI.',
            expected_outcome: 'Working decentralized exchange protocol with swap interface.',
            technologies: ['Solidity', 'Hardhat', 'React', 'Wagmi', 'Tailwind'],
            deliverables: ['GitHub Repository', 'Live DApp Demo', 'Contract Verification Link'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'bc-w4',
        week_number: 4,
        week_title: 'Smart Contract Security Auditing, Slither & Capstone Defense',
        theme_description: 'Audit contracts against reentrancy, integer overflow, flash loans, and front-running with Slither/Mythril; deploy to public testnet.',
        learning_objectives: [
          'Identify and remediate critical vulnerabilities (Reentrancy, Front-Running, Oracle Manipulation)',
          'Run automated static analysis tools (Slither, Mythril, Aderyn) and triage findings',
          'Deploy verified smart contracts to Ethereum Sepolia / Arbitrum and deliver Capstone'
        ],
        topics: ['Reentrancy & Checks-Effects-Interactions', 'Slither Static Analysis', 'Oracle Attacks & Flash Loans', 'Etherscan Contract Verification', 'Capstone Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-bc-w4-1',
            task_code: 'TASK-BC-04',
            title: 'Smart Contract Security Audit & Automated Slither Scan Report',
            description: 'Perform a comprehensive security audit on a vulnerable DeFi protocol, triage all findings, and provide hardened smart contracts.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['security_audit_report.pdf', 'slither_output.json']
          }
        ],
        projects: [
          {
            id: 'proj-bc-capstone',
            project_type: 'capstone',
            title: 'Decentralized Autonomous Organization (DAO) Governance Ecosystem',
            difficulty: 'Advanced',
            description: 'Deliver an enterprise on-chain governance DAO featuring proposal creation, quadratic voting mechanisms, and execution timelocks.',
            expected_outcome: 'Production Web3 DAO with verified contracts on Sepolia testnet and live React DApp.',
            technologies: ['Solidity', 'OpenZeppelin Governance', 'Wagmi', 'React', 'Hardhat'],
            deliverables: ['Verified Sepolia Contract', 'Live DApp URL', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 10. Digital Marketing & SEO
  {
    id: 'domain-digital-marketing-seo',
    domain_code: 'DM',
    domain_name: 'Digital Marketing & SEO',
    slug: 'digital-marketing-seo',
    category: 'Design & Growth',
    description: 'Master technical SEO auditing, Core Web Vitals optimization, Google Analytics 4 (GA4) event tracking, high-ROI Meta & Google PPC ads, content funnels, and conversion rate optimization (CRO).',
    icon_name: 'TrendingUp',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['Google Analytics 4 Certification', 'Google Ads Search Certification', 'HubSpot Inbound Marketing']
    },
    weeks: [
      {
        id: 'dm-w1',
        week_number: 1,
        week_title: 'Technical SEO, Core Web Vitals & Keyword Strategy',
        theme_description: 'Audit crawlability, indexation, structured data schema (JSON-LD), site architecture, and optimize LCP/FID/CLS Core Web Vitals metrics.',
        learning_objectives: [
          'Execute comprehensive technical SEO audits using Screaming Frog and Google Search Console',
          'Implement rich structured data (Schema.org JSON-LD) for articles, FAQs, and products',
          'Perform high-intent keyword clustering and competitive search gap analysis with Ahrefs/SEMrush'
        ],
        topics: ['Technical SEO Audits', 'Core Web Vitals (LCP, INP, CLS)', 'Schema.org JSON-LD Markup', 'Keyword Clustering & Intent', 'Screaming Frog Crawls'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-dm-w1-1',
            task_code: 'TASK-DM-01',
            title: 'Full Technical SEO Site Audit & Schema.org Implementation Plan',
            description: 'Audit a target website, identify 404 errors, redirect chains, missing canonicals, and author custom Schema JSON-LD markup.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['technical_seo_audit.pdf', 'structured_data.jsonld']
          }
        ],
        projects: [
          {
            id: 'proj-dm-mini-1',
            project_type: 'mini_project',
            title: 'High-Converting Organic Content Strategy & Keyword Cluster Map',
            difficulty: 'Intermediate',
            description: 'Build a 3-month keyword cluster strategy targeting 50,000+ organic monthly search volume with topic authority pillars.',
            expected_outcome: 'Actionable content roadmap matrix with estimated keyword traffic value.',
            technologies: ['SEMrush', 'Google Search Console', 'Ahrefs', 'Notion'],
            deliverables: ['keyword_cluster_matrix.xlsx', 'content_briefs.pdf'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'dm-w2',
        week_number: 2,
        week_title: 'Google Analytics 4 (GA4), GTM & Conversion Tracking',
        theme_description: 'Configure Google Tag Manager (GTM) data layers, custom GA4 events, conversion funnels, and attribution modeling.',
        learning_objectives: [
          'Implement GTM web containers and dataLayer events for e-commerce and lead generation',
          'Build custom GA4 exploration reports analyzing conversion drop-off funnels',
          'Configure Cross-Domain tracking, UTM campaign parameters, and attribution channels'
        ],
        topics: ['Google Tag Manager (GTM)', 'GA4 Event Architecture', 'DataLayer JavaScript Variables', 'Conversion Funnels & Path Exploration', 'UTM Tagging & Attribution'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 1 SEO tasks.' },
        tasks: [
          {
            id: 'task-dm-w2-1',
            task_code: 'TASK-DM-02',
            title: 'GTM DataLayer Implementation Spec & GA4 Funnel Exploration',
            description: 'Write custom JavaScript dataLayer pushes for checkout steps and configure a GA4 exploration report detailing drop-offs.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['gtm_container_export.json', 'ga4_funnel_analysis.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-dm-mini-2',
            project_type: 'mini_project',
            title: 'Looker Studio Executive Marketing KPI & Attribution Dashboard',
            difficulty: 'Intermediate',
            description: 'Connect GA4, Google Ads, and Search Console to Looker Studio to build an automated real-time executive dashboard.',
            expected_outcome: 'Interactive Looker Studio dashboard with dynamic date range filters.',
            technologies: ['Looker Studio', 'GA4', 'Google Search Console'],
            deliverables: ['Looker Studio Share Link', 'PDF Export'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'dm-w3',
        week_number: 3,
        week_title: 'Performance Marketing: Meta & Google Ads Campaign Architecture',
        theme_description: 'Architect paid search, display, and Meta ad campaigns with audience targeting, ad copy A/B testing, and ROAS optimization.',
        learning_objectives: [
          'Design high-converting Google Search ad groups with negative keywords and smart bidding',
          'Build Meta Ads campaigns utilizing custom lookalike audiences and dynamic creative testing',
          'Calculate customer acquisition cost (CAC), return on ad spend (ROAS), and lifetime value (LTV)'
        ],
        topics: ['Google Ads Search & PMax', 'Meta Ads Manager & Pixels', 'Lookalike & Custom Audiences', 'A/B Ad Creative Testing', 'ROAS & CAC Economics'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-dm-w3-1',
            task_code: 'TASK-DM-03',
            title: 'Full Paid Advertising Campaign Blueprint & Budget Allocation',
            description: 'Design a comprehensive $10,000/month multi-channel paid acquisition plan with ad copy variations, landing page wireframes, and target ROAS.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['campaign_architecture.xlsx', 'ad_creatives_deck.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-dm-major-1',
            project_type: 'major_project',
            title: 'Conversion Rate Optimization (CRO) & A/B Testing Experiment',
            difficulty: 'Advanced',
            description: 'Perform a full qualitative and quantitative CRO audit on a SaaS landing page, design high-converting variants, and calculate statistical significance.',
            expected_outcome: 'Complete CRO experiment backlog and validated high-converting variant designs.',
            technologies: ['Hotjar', 'Google Optimize / VWO', 'Figma', 'Stats Calculator'],
            deliverables: ['cro_audit_report.pdf', 'variant_wireframes.fig'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'dm-w4',
        week_number: 4,
        week_title: 'Marketing Automation, Email Funnels & Growth Capstone',
        theme_description: 'Design automated lifecycle email drip campaigns, lead scoring sequences, viral referral funnels, and deliver the final marketing capstone.',
        learning_objectives: [
          'Build automated lifecycle email nurture drips with behavioral triggers in Klaviyo/HubSpot',
          'Implement viral referral mechanics and product-led growth (PLG) loops',
          'Synthesize all marketing channels into a unified go-to-market (GTM) growth strategy'
        ],
        topics: ['Email Lifecycle Nurture Drips', 'HubSpot / Klaviyo Automation', 'Product-Led Growth (PLG)', 'Viral Referral Loops', 'Capstone Growth Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-dm-w4-1',
            task_code: 'TASK-DM-04',
            title: 'Automated 7-Step Lifecycle Email Drip & Behavioral Trigger Sequence',
            description: 'Write high-converting email copy and map trigger logic for onboarding, cart abandonment, re-engagement, and upsell email workflows.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['email_copy_sequence.pdf', 'workflow_trigger_flowchart.png']
          }
        ],
        projects: [
          {
            id: 'proj-dm-capstone',
            project_type: 'capstone',
            title: 'End-to-End Multi-Channel Digital Growth & Acquisition Engine',
            difficulty: 'Advanced',
            description: 'Deliver an omni-channel growth engine combining technical SEO, GA4 tracking, paid Google/Meta ads, and automated email nurturing.',
            expected_outcome: 'Comprehensive go-to-market strategy and verified campaign assets.',
            technologies: ['Google Analytics 4', 'GTM', 'Google Ads', 'SEMrush', 'HubSpot'],
            deliverables: ['GTM Growth Strategy Masterdeck', 'Live Dashboard Link', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  },

  // 11. Financial Engineering
  {
    id: 'domain-financial-engineering',
    domain_code: 'FE',
    domain_name: 'Financial Engineering',
    slug: 'financial-engineering',
    category: 'Finance & Quantitative Analytics',
    description: 'Master quantitative financial modeling in Python, Black-Scholes options pricing, Monte Carlo risk simulations, algorithmic trading backtesting, and portfolio optimization.',
    icon_name: 'Coins',
    duration_weeks: 4,
    total_estimated_hours: 180,
    is_active: true,
    certification_requirements: {
      min_task_completion_rate: 80,
      min_project_score: 75,
      min_hours_required: 120,
      mandatory_linkedin_post: true,
      mandatory_final_report: true,
      recommended_certifications: ['CFA Investment Foundations', 'CQF (Certificate in Quantitative Finance)', 'FRM (Financial Risk Manager)']
    },
    weeks: [
      {
        id: 'fe-w1',
        week_number: 1,
        week_title: 'Financial Time-Series Analysis & Asset Return Modeling',
        theme_description: 'Ingest real market feeds via yfinance, calculate log returns, volatility clustering, rolling betas, and perform ADF stationarity tests.',
        learning_objectives: [
          'Download and clean historical tick & daily price data for equities, bonds, and forex',
          'Calculate compounding returns, annualized volatility, and maximum drawdown metrics',
          'Test for stationarity using Augmented Dickey-Fuller (ADF) and model autocorrelation (ACF/PACF)'
        ],
        topics: ['Financial Time-Series (Pandas)', 'Log Returns & Volatility', 'Rolling Beta & Alpha', 'Stationarity & ADF Testing', 'GARCH Volatility Modeling'],
        estimated_hours: 30,
        relative_deadline_days: 7,
        deadline_label: 'End of Sprint 1 (Day 7)',
        unlock_condition: { type: 'immediate', description: 'Available immediately.' },
        tasks: [
          {
            id: 'task-fe-w1-1',
            task_code: 'TASK-FE-01',
            title: 'Financial Asset Time-Series Return & Volatility Modeling Suite',
            description: 'Write Python pipeline fetching 10 years of multi-asset data, computing Sharpe ratios, Value at Risk (VaR), and rolling volatility.',
            task_type: 'sprint_task',
            estimated_hours: 15,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['time_series_analytics.py', 'asset_risk_report.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-fe-mini-1',
            project_type: 'mini_project',
            title: 'Automated Real-Time Stock Market Ticker & Technical Indicator Screener',
            difficulty: 'Intermediate',
            description: 'Build an automated screener calculating RSI, MACD, Bollinger Bands, and identifying breakout patterns across S&P 500 equities.',
            expected_outcome: 'Python screening script with automatic CSV/PDF output.',
            technologies: ['Python', 'Pandas-TA', 'yfinance', 'Matplotlib'],
            deliverables: ['screener.py', 'screener_results.csv'],
            estimated_effort: '12 Hours'
          }
        ]
      },
      {
        id: 'fe-w2',
        week_number: 2,
        week_title: 'Derivative Pricing, Black-Scholes & Greeks Calculation',
        theme_description: 'Implement the Black-Scholes-Merton options pricing formula, calculate Greeks (Delta, Gamma, Vega, Theta, Rho), and build binomial trees.',
        learning_objectives: [
          'Derive and implement analytical Black-Scholes European call/put pricing formulas in Python',
          'Calculate option Greeks for sensitivity analysis and delta-neutral hedging',
          'Construct Cox-Ross-Rubinstein (CRR) Binomial pricing models for American options'
        ],
        topics: ['Black-Scholes-Merton Formula', 'The Greeks (Delta, Gamma, Vega, Theta)', 'Binomial Tree Option Pricing', 'Implied Volatility (IV) Solvers', 'Delta Hedging Strategies'],
        estimated_hours: 35,
        relative_deadline_days: 14,
        deadline_label: 'End of Sprint 2 (Day 14)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 1.' },
        tasks: [
          {
            id: 'task-fe-w2-1',
            task_code: 'TASK-FE-02',
            title: 'Black-Scholes Options Pricer & Implied Volatility Surface Generator',
            description: 'Author a Python library computing option prices, Greeks, and fitting an implied volatility smile curve from market option chains.',
            task_type: 'sprint_task',
            estimated_hours: 18,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['options_pricer.py', 'volatility_surface.png']
          }
        ],
        projects: [
          {
            id: 'proj-fe-mini-2',
            project_type: 'mini_project',
            title: 'Interactive Options Strategy Payoff & P&L Visualizer',
            difficulty: 'Intermediate',
            description: 'Build an interactive web app visualizer simulating multi-leg option strategies (Iron Condor, Straddles, Bull Call Spreads) with Greeks.',
            expected_outcome: 'Interactive Streamlit options trading simulator.',
            technologies: ['Python', 'Streamlit', 'Plotly', 'NumPy'],
            deliverables: ['app.py', 'strategy_guide.pdf'],
            estimated_effort: '15 Hours'
          }
        ]
      },
      {
        id: 'fe-w3',
        week_number: 3,
        week_title: 'Monte Carlo Simulations, Risk Analytics & Portfolio Optimization',
        theme_description: 'Simulate asset price trajectories with Geometric Brownian Motion (GBM), calculate VaR & Expected Shortfall (CVaR), and optimize portfolios with Markowitz Efficient Frontier.',
        learning_objectives: [
          'Execute 100,000+ Monte Carlo simulations modeling portfolio risk and stress testing',
          'Calculate Historical, Parametric, and Monte Carlo Value at Risk (VaR) and CVaR at 95%/99% confidence',
          'Formulate quadratic programming optimization for Maximum Sharpe and Minimum Variance portfolios'
        ],
        topics: ['Monte Carlo GBM Simulations', 'Value at Risk (VaR & CVaR)', 'Markowitz Modern Portfolio Theory', 'Efficient Frontier Optimization (SciPy)', 'Stress Testing & Tail Risk'],
        estimated_hours: 40,
        relative_deadline_days: 21,
        deadline_label: 'End of Sprint 3 (Day 21)',
        unlock_condition: { type: 'min_hours_logged', threshold_value: 60, description: 'Requires 60+ verified hours.' },
        tasks: [
          {
            id: 'task-fe-w3-1',
            task_code: 'TASK-FE-03',
            title: 'Markowitz Efficient Frontier Portfolio Optimizer with Monte Carlo Risk',
            description: 'Implement quadratic programming to identify optimal asset weight allocations maximizing Sharpe ratio under constraints.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['portfolio_optimizer.py', 'efficient_frontier_plot.png']
          }
        ],
        projects: [
          {
            id: 'proj-fe-major-1',
            project_type: 'major_project',
            title: 'Institutional Risk Analytics & Value at Risk (VaR) Stress Test Suite',
            difficulty: 'Advanced',
            description: 'Build a risk management engine evaluating portfolio drawdowns during historical crash scenarios (2008 Lehman, 2020 COVID).',
            expected_outcome: 'Complete quantitative risk analytics platform with stress testing suite.',
            technologies: ['Python', 'NumPy', 'SciPy Optimize', 'Plotly'],
            deliverables: ['GitHub Repository', 'Risk Engine Code', 'Institutional Risk Report'],
            estimated_effort: '25 Hours'
          }
        ]
      },
      {
        id: 'fe-w4',
        week_number: 4,
        week_title: 'Algorithmic Trading Backtesting Engine & Capstone Defense',
        theme_description: 'Author vectorized and event-driven backtesting strategies, calculate transaction costs/slippage, compute Calmar & Sortino ratios, and deliver Capstone.',
        learning_objectives: [
          'Build an event-driven backtesting engine with realistic slippage, commission, and latency models',
          'Implement quantitative momentum and mean-reversion pairs trading strategies with cointegration',
          'Author an institutional quantitative investment memo and defend in academic viva'
        ],
        topics: ['Vectorized vs Event-Driven Backtesting', 'Pairs Trading & Cointegration', 'Slippage & Commission Modeling', 'Performance Metrics (Sortino / Calmar)', 'Capstone Investment Defense'],
        estimated_hours: 45,
        relative_deadline_days: 28,
        deadline_label: 'Final Capstone (Day 28)',
        unlock_condition: { type: 'previous_week_completed', description: 'Requires passing Sprint 3.' },
        tasks: [
          {
            id: 'task-fe-w4-1',
            task_code: 'TASK-FE-04',
            title: 'Statistical Arbitrage Pairs Trading Strategy & Vectorized Backtest',
            description: 'Implement a cointegration-based pairs trading strategy with Z-score entry/exit thresholds, stop losses, and performance tear sheets.',
            task_type: 'sprint_task',
            estimated_hours: 20,
            max_score: 100,
            is_mandatory: true,
            required_deliverables: ['pairs_trading_strategy.py', 'pyfolio_tearsheet.pdf']
          }
        ],
        projects: [
          {
            id: 'proj-fe-capstone',
            project_type: 'capstone',
            title: 'Automated Quantitative Trading Engine & Portfolio Management System',
            difficulty: 'Advanced',
            description: 'Deploy a full-stack algorithmic trading and portfolio risk management platform with automated backtesting, live paper execution, and interactive dashboard.',
            expected_outcome: 'End-to-end quantitative trading infrastructure with live paper trading results and documentation.',
            technologies: ['Python', 'FastAPI', 'Pandas', 'Streamlit', 'Interactive Brokers API / Alpaca'],
            deliverables: ['Production Trading Repo', 'Interactive Backtest UI', 'Final Academic Report'],
            estimated_effort: '35 Hours'
          }
        ]
      }
    ]
  }
];
