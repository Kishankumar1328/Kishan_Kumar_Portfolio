import type {
  ContactLink,
  HeroSocialLink,
  VerifiedHighlight,
} from '@/types/portfolio';

export const PERSON = {
  firstName: 'Kishan Kumar',
  lastName: 'Suresh Kumar',
  canonicalName: 'Kishankumar Sureshkumar',
  title: 'AI Engineer',
  roleLine: 'AI / ML Engineer · Tiruppur, India',
  specializations: [
    'Agentic AI',
    'Generative AI',
    'RAG Systems',
    'Computer Vision',
  ],
  aboutSummary:
    'I build practical AI applications across generative AI, retrieval-augmented generation, and computer vision. At Neointelli Technologies, I contribute to AI recruitment, industrial monitoring, asset management, and agent-assisted development.',
  location: 'Tiruppur, Tamil Nadu, India',
  resumeUrl: '/resume/kishankumar-sureshkumar-resume.pdf',
  portraitUrl: '/images/about-portrait-stand.webp',
  heroPosterUrl: '/images/hero-poster.webp',
  availability: 'Available for AI / ML Engineering Roles',
} as const;

export const HERO_SOCIAL_LINKS: HeroSocialLink[] = [
  {
    id: 'github',
    label: 'GitHub Profile',
    href: 'https://github.com/Kishankumar1328',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/kishankumar1328/',
  },
  {
    id: 'gitlab',
    label: 'GitLab Profile',
    href: 'https://gitlab.com/krss132005',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'krss132005@gmail.com',
    href: 'mailto:krss132005@gmail.com',
    iconSrc: '/icons/contact/mail.svg',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/kishankumar1328',
    href: 'https://www.linkedin.com/in/kishankumar1328/',
    external: true,
    iconSrc: '/icons/contact/linkedin.svg',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Kishankumar1328',
    href: 'https://github.com/Kishankumar1328',
    external: true,
    iconSrc: '/icons/contact/github.svg',
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    value: 'gitlab.com/krss132005',
    href: 'https://gitlab.com/krss132005',
    external: true,
    iconSrc: '/icons/contact/gitlab.svg',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 63803 83183',
    href: 'tel:+916380383183',
    iconSrc: '/icons/contact/phone.svg',
  },
];

export const VERIFIED_HIGHLIGHTS: VerifiedHighlight[] = [
  {
    value: '80%',
    label: 'Dataset Efficiency Gain',
    detail: 'Improved synthetic dataset creation efficiency in SYNTHESIS.',
  },
  {
    value: '40%',
    label: 'Lower Retrieval Latency',
    detail: 'Reduced RAG retrieval latency using Redis and optimized indexing.',
  },
  {
    value: '7.88',
    label: 'B.Tech CGPA',
    detail: 'AI & Data Science at M. Kumarasamy College of Engineering.',
  },
  {
    value: '10',
    label: 'Production & AI Projects',
    detail: 'Spanning Agentic AI, RAG, Computer Vision, BI, and Fintech.',
  },
];

export const FOCUS_TECHNOLOGIES: string[] = [
  'Agentic AI & MCP',
  'LangGraph & LangChain',
  'RAG & Vector Search',
  'Computer Vision (YOLO / OpenCV)',
  'FastAPI & Python',
  'Full-Stack AI Apps',
];

export const CONTACT_SERVICES: string[] = [
  'AI & RAG Systems',
  'Agentic AI',
  'Full Stack Web',
  'Data Analytics & Dashboards',
  'Computer Vision',
  'Other',
];
