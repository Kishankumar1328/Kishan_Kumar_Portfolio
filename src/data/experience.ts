import type { TimelineEntry } from '@/types/portfolio';

export const EXPERIENCE_ENTRIES: TimelineEntry[] = [
  {
    step: '05',
    kind: 'Experience',
    roleOrDegree: 'Artificial Intelligence Intern',
    organization: 'Neointelli Technologies',
    duration: 'Aug – Nov 2026',
    logo: '/logos/organizations/neointelli.webp',
    isCurrent: true,
    summary: 'AI recruiting CV, multi-agent workflows & industrial asset lifecycle systems.',
    responsibilities: [
      'Contributing to production AI recruiting, industrial monitoring, and asset lifecycle platforms.',
      'Developing computer vision, multi-agent, and agent-assisted software engineering workflows.',
    ],
    technologies: ['Python', 'Computer Vision', 'Agentic AI', 'RAG', 'Multi-Agent Systems', 'QA'],
    contributions: [
      'NeoHireX: Interview computer vision module for motion, gesture, and anomaly detection.',
      'NeoPharma: Industrial monitoring initiatives.',
      'NeoAssets Horizon: Supervisor-agent industrial asset lifecycle and obsolescence management.',
      'ApexSkill: Reusable skill framework for AI coding & QA agents.',
    ],
  },
  {
    step: '04',
    kind: 'Experience',
    roleOrDegree: 'AI & Data Analytics Intern',
    organization: 'Edunet Foundation',
    duration: 'Apr – May 2025',
    logo: '/logos/organizations/edunet.svg',
    summary: 'ML crop recommendation & LLM analytics chatbot.',
    responsibilities: [
      'Built an end-to-end machine learning and analytics application for agricultural decision support.',
      'Combined predictive modeling with conversational AI for interpretable recommendations.',
    ],
    technologies: ['Python', 'Machine Learning', 'Streamlit', 'LLM Chatbot', 'Data Analytics'],
    contributions: [
      'Crop & Fertilizer Recommendation system using soil and climate datasets.',
      'Interactive Streamlit web interface with an integrated LLM explanation chatbot.',
    ],
  },
];

export const EDUCATION_ENTRIES: TimelineEntry[] = [
  {
    step: '03',
    kind: 'Education',
    roleOrDegree: 'B.Tech · AI & Data Science',
    organization: 'M. Kumarasamy College of Engineering',
    duration: '2022 – 2026',
    logo: '/logos/organizations/mkce.png',
    summary: 'AI, Machine Learning & Data Science · CGPA 7.88.',
    responsibilities: [
      'Undergraduate specialization in Artificial Intelligence, Machine Learning, and Data Science.',
      'Built academic and production-oriented projects in RAG, computer vision, and data engineering.',
    ],
    technologies: ['Python', 'Deep Learning', 'NLP', 'Computer Vision', 'SQL', 'Data Engineering'],
    contributions: [
      'Achieved CGPA 7.88.',
      'Built SYNTHESIS, MedBot, CreateX, FinSentinel, and Smart Retail Analytics systems.',
    ],
  },
  {
    step: '02',
    kind: 'Education',
    roleOrDegree: 'Higher Secondary',
    organization: 'Golden Choice Matric HSS',
    duration: '2021 – 2022',
    logo: '/logos/organizations/golden-choice.webp',
    summary: 'Higher Secondary Certificate in mathematics & science.',
    responsibilities: [
      'Completed Higher Secondary Certificate with foundational focus on mathematics and sciences.',
    ],
    technologies: ['Mathematics', 'Computer Science', 'Analytical Foundations'],
    contributions: ['Higher Secondary Certificate'],
  },
  {
    step: '01',
    kind: 'Education',
    roleOrDegree: 'Secondary School',
    organization: 'Golden Choice Matric HSS',
    duration: '2019 – 2020',
    logo: '/logos/organizations/golden-choice.webp',
    summary: 'Secondary School Leaving Certificate.',
    responsibilities: [
      'Completed Secondary School Leaving Certificate.',
    ],
    technologies: ['Core Sciences', 'Mathematics'],
    contributions: ['Secondary School Leaving Certificate'],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  ...EXPERIENCE_ENTRIES,
  ...EDUCATION_ENTRIES,
];
