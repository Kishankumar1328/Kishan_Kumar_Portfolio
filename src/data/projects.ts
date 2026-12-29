import type { ProjectFilterCategory, ProjectItem } from '@/types/portfolio';

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'AI & Agentic',
  'Computer Vision & ML',
  'Data & Analytics',
  'Web & Fintech',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neoassets-horizon',
    title: 'NeoAssets Horizon',
    eyebrow: 'ENTERPRISE AI',
    tagline: 'AI industrial asset lifecycle management',
    category: 'AI-powered industrial asset lifecycle management',
    filterGroup: 'AI & Agentic',
    badgeType: 'AI / Agentic',
    bentoSpan: 6,
    cardBg: 'linear-gradient(135deg, #F3F8FD 0%, #DCEBFB 100%)',
    summary:
      'Tracks industrial equipment across plants and flags obsolescence and end-of-support risks. A supervisor agent coordinates document extraction, validation, and lifecycle analysis to surface alerts and recommend replacements.',
    problem:
      'Industrial plants manage diverse hardware and equipment lifecycles across fragmented specification documents, making obsolescence and end-of-support risks difficult to detect proactively.',
    solution:
      'Built a multi-agent workflow led by a supervisor agent that orchestrates technical document extraction, asset data validation, and lifecycle risk analysis to surface timely alerts and replacement options.',
    techStack: ['Python', 'Supervisor Agent', 'Multi-Agent AI', 'Document Extraction', 'Lifecycle Analytics'],
    features: [
      'Supervisor-coordinated document extraction and validation pipeline',
      'Automated detection of asset obsolescence and end-of-support milestones',
      'Structured replacement recommendations across plant equipment',
    ],
    results: [
      'Centralizes industrial asset lifecycle visibility across plant equipment',
      'Surfaces proactive end-of-support alerts and actionable replacement candidates',
    ],
    link: 'https://github.com/Kishankumar1328/NeoAssets-Horizon',
    image: '/images/projects/neoassets-device.webp',
  },
  {
    id: 'apex-skill',
    title: 'Apex Skill',
    eyebrow: 'DEVTOOLS',
    tagline:
      'Development and testing skill for AI coding agents supporting coding, refactoring, debugging, unit, smoke, and regression testing, and QA.',
    category: 'AI-assisted development & QA',
    filterGroup: 'AI & Agentic',
    badgeType: 'AI / Agentic',
    bentoSpan: 6,
    cardBg: 'linear-gradient(135deg, #F7F4FC 0%, #E7DCF4 100%)',
    summary:
      'A development and testing skill for AI coding agents supporting coding, refactoring, debugging, unit testing, smoke testing, regression testing, and QA release readiness based on recorded verification evidence.',
    problem:
      'AI coding agents often skip verification discipline, mix implementation with ad-hoc checks, or claim readiness without traceable test evidence.',
    solution:
      'Designed a modular development and testing skill framework for AI coding agents covering structured coding, behavior-preserving refactoring, root-cause debugging, unit testing, smoke testing, regression testing, and QA evaluation.',
    techStack: ['Agentic Skills', 'MCP Workflows', 'Unit & Smoke Testing', 'Regression QA', 'Code Review'],
    features: [
      'Structured coding, refactoring, and root-cause debugging workflows for AI agents',
      'Dedicated unit testing, smoke testing, and regression testing verification gates',
      'Independent code review and evidence-backed QA release readiness',
    ],
    results: [
      'Standardizes end-to-end engineering and QA workflows for AI coding agents',
      'Enforces evidence-driven verification across coding, testing, and release gates',
    ],
    link: 'https://github.com/Kishankumar1328/Apex-Skill',
    image: '/images/projects/apex-skill.webp',
  },
  {
    id: 'neohirex',
    title: 'NeoHireX',
    eyebrow: 'RECRUITMENT AI',
    tagline: 'AI interviews & computer vision',
    category: 'AI interviews & computer vision',
    filterGroup: 'Computer Vision & ML',
    badgeType: 'AI · Vision',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #F2F8FD 0%, #DCECFB 100%)',
    summary:
      'NeoHireX brings AI interviews, recruiter tools, and hiring workflows into one platform. I worked on the interview computer vision module, which detects motion and gestures and flags possible impersonation and other anomalies during interviews.',
    problem:
      'Remote AI-assisted interviews require reliable integrity checks to detect suspicious movement, gesture cues, or potential impersonation without disrupting candidate flow.',
    solution:
      'Contributed to the interview computer vision module to analyze live visual streams for motion, gesture patterns, and behavioral anomalies during automated interview sessions.',
    techStack: ['Computer Vision', 'OpenCV', 'MediaPipe', 'Python', 'Anomaly Detection'],
    features: [
      'Real-time motion and gesture tracking during live interviews',
      'Automated flagging of potential impersonation and session anomalies',
      'Integrated seamlessly into NeoHireX recruiter and hiring workflows',
    ],
    results: [
      'Strengthened automated interview integrity within the NeoHireX platform',
      'Provides recruiters with anomaly signals alongside interview evaluations',
    ],
    link: 'https://neohirex.ai/',
    image: '/images/projects/neohirex-reference.webp',
  },
  {
    id: 'synthesis',
    title: 'SYNTHESIS',
    eyebrow: 'SYNTHETIC DATA',
    tagline: 'Multimodal synthetic data',
    category: 'Multimodal synthetic data',
    filterGroup: 'AI & Agentic',
    badgeType: 'AI / Agentic',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #F7F4FC 0%, #E8DFF3 100%)',
    trimWhiteBorder: true,
    summary:
      'Generates synthetic tabular, image, audio, and video datasets. Improved dataset creation efficiency by 80% and reduced retrieval latency by 40% using Redis and optimized RAG.',
    problem:
      'Training and evaluating ML systems is frequently bottlenecked by scarce, sensitive, or slow-to-retrieve multimodal training datasets.',
    solution:
      'Engineered a multimodal synthetic data generator supporting tabular, image, audio, and video outputs, paired with Redis caching and an optimized RAG retrieval pipeline.',
    techStack: ['Python', 'Generative AI', 'RAG', 'Redis', 'Multimodal Pipelines'],
    features: [
      'Multimodal synthesis across tabular, image, audio, and video formats',
      'Optimized RAG indexing with Redis caching layer',
      'Streamlined dataset generation workflow for downstream ML tasks',
    ],
    results: [
      'Improved dataset creation efficiency by 80%',
      'Reduced retrieval latency by 40% using Redis and optimized RAG',
    ],
    link: 'https://gitlab.com/krss132005/synthesis',
    image: '/images/projects/synthesis-color.webp',
  },
  {
    id: 'medbot',
    title: 'MedBot',
    eyebrow: 'HEALTHCARE AI',
    tagline: 'Semantic search & RAG prototype',
    category: 'Semantic search and RAG',
    filterGroup: 'AI & Agentic',
    badgeType: 'AI / Agentic',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #F2FAF8 0%, #DAF0EB 100%)',
    trimWhiteBorder: true,
    summary:
      'A prototype using SBERT embeddings and ChromaDB to retrieve relevant medical information from symptom descriptions.',
    problem:
      'Keyword-based medical lookups miss semantic phrasing when users describe symptoms in natural, everyday language.',
    solution:
      'Built a semantic retrieval prototype encoding medical knowledge and symptom descriptions with SBERT embeddings stored in ChromaDB for fast vector similarity lookup.',
    techStack: ['Python', 'SBERT', 'ChromaDB', 'RAG', 'NLP'],
    features: [
      'Dense semantic embedding of natural-language symptom queries via SBERT',
      'Vector similarity retrieval backed by ChromaDB',
      'Focused retrieval of relevant medical reference information',
    ],
    results: [
      'Demonstrates semantic symptom-to-knowledge retrieval beyond exact keyword matching',
    ],
    link: 'https://github.com/Kishankumar1328/MedBot',
    image: '/images/projects/medbot-color.webp',
  },
  {
    id: 'createx',
    title: 'CreateX',
    eyebrow: 'AI CONTENT GENERATION',
    tagline: 'AI content generation',
    category: 'AI content generation',
    filterGroup: 'AI & Agentic',
    badgeType: 'AI / Agentic',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #FAF4F7 0%, #EFE2EC 100%)',
    trimWhiteBorder: true,
    summary:
      'Uses LLMs and LangChain to draft, rewrite, summarize, and refine content in a Flask and MySQL application.',
    problem:
      'Content workflows often require switching between disconnected tools to draft, rewrite, summarize, and store iterations.',
    solution:
      'Developed a full-stack Flask and MySQL web application integrating LangChain and LLMs for unified drafting, rewriting, summarization, and refinement.',
    techStack: ['Python', 'LangChain', 'LLMs', 'Flask', 'MySQL'],
    features: [
      'Multi-mode LLM pipelines for drafting, rewriting, summarizing, and refining',
      'Persistent content storage and workflow management in MySQL',
      'Clean Flask web backend and user interface',
    ],
    results: [
      'Consolidates end-to-end LLM writing utilities into a single persistent web app',
    ],
    link: 'https://github.com/Kishankumar1328/CreateX',
    image: '/images/projects/createx-color.webp',
  },
  {
    id: 'finsentinel',
    title: 'FinSentinel',
    eyebrow: 'FINTECH',
    tagline: 'Personal finance application',
    category: 'AI-powered personal finance',
    filterGroup: 'Web & Fintech',
    badgeType: 'Fintech',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #F2FAF7 0%, #D9EFE8 100%)',
    summary:
      'A Next.js personal finance app with voice-based expense entry, income and budget tracking, savings goals, and recurring transactions. It analyzes spending patterns, suggests savings opportunities, and exports reports as CSV or JSON.',
    problem:
      'Manual expense logging creates friction that causes users to abandon personal budget tracking and miss actionable spending insights.',
    solution:
      'Built a Next.js personal finance platform featuring voice-based expense entry, budget & savings goal tracking, recurring transactions, spending pattern analysis, and CSV/JSON export.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Voice Input', 'CSV / JSON Export'],
    features: [
      'Hands-free voice-based expense entry alongside manual tracking',
      'Income, budget limits, savings goals, and recurring transaction tracking',
      'Spending pattern insights with savings suggestions and CSV/JSON export',
    ],
    results: [
      'Live production deployment accessible on Vercel',
      'Supports full personal finance tracking with portable CSV and JSON reporting',
    ],
    link: 'https://github.com/Kishankumar1328/FinSentinel',
    demo: 'https://fin-sentinel.vercel.app/',
    image: '/images/projects/finsentinel.webp',
  },
  {
    id: 'smart-retail',
    title: 'Smart Retail Inventory & Sales Forecasting',
    eyebrow: 'DATA ENGINEERING & BI',
    tagline: 'Retail analytics & demand forecasting',
    category: 'Data engineering and BI',
    filterGroup: 'Data & Analytics',
    badgeType: 'Analytics',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #F2F8FD 0%, #DDECFB 100%)',
    trimWhiteBorder: true,
    summary:
      'Uses Informatica and Snowflake ETL pipelines and Power BI dashboards to track revenue, inventory, and business performance while forecasting demand.',
    problem:
      'Retail operations struggle to connect raw transactional sales records with inventory replenishment and demand forecasting across disparate sources.',
    solution:
      'Implemented ETL pipelines with Informatica and Snowflake feeding interactive Power BI dashboards to monitor revenue, inventory levels, and demand forecasts.',
    techStack: ['Informatica', 'Snowflake', 'Power BI', 'SQL', 'Demand Forecasting'],
    features: [
      'Automated ETL ingestion and transformation into Snowflake',
      'Executive Power BI dashboards for revenue and inventory tracking',
      'Demand forecasting to support proactive stock planning',
    ],
    results: [
      'Unified ETL-to-BI pipeline connecting retail sales, inventory, and forecasting',
    ],
    link: 'https://github.com/Kishankumar1328/Smart-Retail-Inventory-Sales-Forecasting-System',
    image: '/images/projects/retail-color.webp',
  },
  {
    id: 'crop-fertilizer',
    title: 'Crop & Fertilizer Recommendation',
    eyebrow: 'APPLIED ML',
    tagline: 'Applied machine learning',
    category: 'Applied machine learning',
    filterGroup: 'Computer Vision & ML',
    badgeType: 'ML',
    bentoSpan: 4,
    cardBg: 'linear-gradient(135deg, #FAF8F2 0%, #F1EBDA 100%)',
    trimWhiteBorder: true,
    summary:
      'Uses soil and climate data to recommend crops and fertilizer through a Streamlit app, with an LLM chatbot to explain recommendations.',
    problem:
      'Agricultural recommendations often lack transparency, leaving farmers without clear explanations behind suggested crops or fertilizer mixes.',
    solution:
      'Trained machine learning models on soil and climate parameters inside a Streamlit app, paired with an LLM chatbot that explains each recommendation clearly.',
    techStack: ['Python', 'scikit-learn', 'Streamlit', 'LLM Chatbot', 'Data Analytics'],
    features: [
      'Data-driven crop and fertilizer predictions from soil and climate inputs',
      'Interactive Streamlit web interface for rapid scenario testing',
      'Integrated LLM chatbot providing clear explanations for recommendations',
    ],
    results: [
      'Developed during the Edunet Foundation AI & Data Analytics internship',
    ],
    link: 'https://github.com/Kishankumar1328/Crop-and-Fertilizer-Recommendation-System',
    image: '/images/projects/crop-color.webp',
  },
  {
    id: 'anvi-yarns',
    title: 'Anvi Yarns',
    eyebrow: 'FULL-STACK WEB DEVELOPMENT',
    tagline: 'Full-stack B2B textile sourcing website',
    category: 'Full-stack B2B textile sourcing platform',
    filterGroup: 'Web & Fintech',
    badgeType: 'Web · Full-Stack',
    bentoSpan: 8,
    cardBg: 'linear-gradient(135deg, #FCF7F1 0%, #F6E9D9 100%)',
    summary:
      'Full-stack B2B textile sourcing website built for Anvi Yarns, showcasing polyester and textile yarn catalogues, product specifications, and direct business enquiry workflows.',
    problem:
      'B2B textile buyers need a clear, structured digital catalogue to browse yarn varieties, evaluate specifications, and submit bulk sourcing enquiries quickly.',
    solution:
      'Built and deployed a responsive full-stack web platform presenting yarn collections, product categories, and streamlined business enquiry flows.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    features: [
      'Structured B2B product catalogue for polyester and textile yarns',
      'Responsive storefront layout tailored for global sourcing enquiries',
      'Production deployment hosted on Vercel',
    ],
    results: [
      'Live production web presence at anvi-yarns.vercel.app',
    ],
    link: 'https://anvi-yarns.vercel.app/',
    demo: 'https://anvi-yarns.vercel.app/',
    image: '/images/projects/anvi-yarns-site.webp',
  },
  {
    id: 'neointelli',
    title: 'NeoIntelli',
    eyebrow: 'WEBSITE QUALITY ASSURANCE',
    tagline:
      'Public website QA & functional testing — verified functionality across website pages.',
    category: 'Website quality assurance',
    filterGroup: 'Web & Fintech',
    badgeType: 'Web · QA',
    bentoSpan: 12,
    cardBg: 'linear-gradient(135deg, #F3F8FD 0%, #D8E9FA 100%)',
    summary:
      'NeoIntelli helps global companies build AI, data, and engineering teams and establish Global Capability Centers in India. I tested the full public website to verify functionality across its pages.',
    problem:
      'A multi-page corporate web presence requires thorough functional verification across routes, forms, and responsive layouts before and after updates.',
    solution:
      'Executed comprehensive end-to-end quality assurance across the full public NeoIntelli website to verify navigation, interactive flows, and cross-page reliability.',
    techStack: ['Quality Assurance', 'Functional Testing', 'Cross-Page Verification', 'Web UX'],
    features: [
      'End-to-end verification across all public site pages and routes',
      'Interactive flow and layout checks across desktop and mobile breakpoints',
    ],
    results: [
      'Verified functional reliability across the live NeoIntelli public website',
    ],
    link: 'https://neointelli.com/',
    image: '/images/projects/neointelli-reference.webp',
  },
];
