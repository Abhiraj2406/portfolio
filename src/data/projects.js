export const PROJECTS = [
  {
    id: 'openchat',
    title: 'OpenChat',
    subtitle: 'Multi-Agent AI Platform',
    category: 'AI & Multi-Agent',
    description:
      'Multi-Agent AI Platform using the MERN Stack and modern AI technologies, featuring microservices architecture, LangGraph, LangChain, RAG with Qdrant, Redis caching, and streaming responses.',
    architectureNotes:
      'Designed as a modular multi-agent system with orchestrated LangGraph workflows and LangChain tool-calling agents. Uses Qdrant for dense vector retrieval-augmented generation (RAG), Redis for low-latency caching of repeated context lookups, Docker for containerized service isolation, and real-time streaming responses to the React client.',
    highlights: [
      'Microservices architecture',
      'LangGraph & LangChain orchestration',
      'RAG pipeline with Qdrant vector DB',
      'Redis caching & streaming responses',
    ],
    stack: ['MERN Stack', 'Multi-Agent AI', 'LangGraph', 'RAG & Qdrant', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/Abhiraj2406/OpenChat',
    imageAlt: 'OpenChat Multi-Agent AI Platform architecture diagram',
    hasCustomVisual: true,
  },
  {
    id: 'sakshya',
    title: 'Sakshya',
    kicker: 'Smart India Hackathon 2026',
    subtitle: 'AICTE Student Data Management & Verification Platform',
    category: 'Full-Stack',
    description:
      'Developed a secure student data management and verification platform for AICTE institutions, featuring role-based access, APAAR ID privacy, duplicate detection, intake monitoring and consent-aware verification.',
    architectureNotes:
      'Built on Next.js, TypeScript, Node.js, and PostgreSQL with Prisma ORM. Implements multi-role authorization boundaries, privacy-preserving APAAR ID handling, automated duplicate-record checks across institutional submissions, intake quota monitoring, and consent-aware verification flows protected by JWT authentication.',
    highlights: [
      'Multi-role access control',
      'APAAR ID privacy',
      'Duplicate detection',
      'Secure student verification',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma ORM',
      'JWT Authentication',
      'Node.js',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Abhiraj2406/Sakshya-',
    liveUrl: 'https://sakshya-iota.vercel.app',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnlemLzcbrTSdDkeNOI-8wvf3moX-YaJynLSjkxOWZA9PlZbCee09e4QwxWpfm-qAu-DsYDgKUDFGvLqLcysVmnhEMbfEXA0P5sH__Pu4W9_EAIV9CiLkeMor7cqDSmvHWYhcBtuX5p3EoxQpjruHU5AT6SGM7LncROdgS6eb046SuEggIN7vU5mm8kKLK8mKKPzB82QLgKUJ1Qtdzl1Ns_fMTpB2I7wKO7uIpEAlQDxIgktUmmx1R',
    imageAlt: 'Sakshya AICTE Student Data Management and Verification Platform interface',
  },
  {
    id: 'careersync',
    title: 'CareerSync',
    subtitle: 'Full-Stack Job Portal',
    category: 'Full-Stack',
    description:
      'MERN-based job portal connecting job seekers and recruiters with secure authentication, job management, application tracking, and responsive UI.',
    architectureNotes:
      'Full-stack MongoDB, Express.js, React, and Node.js application separating candidate and recruiter workflows. Supports authenticated role sessions, CRUD job listings, structured application status tracking, and responsive layouts across desktop and mobile viewports.',
    highlights: [
      'Recruiter & candidate roles',
      'Job posting management',
      'Application tracking workflow',
      'Responsive UI',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    githubUrl: 'https://github.com/Abhiraj2406/CareerSync',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAADugIQzwUiDYu_9fPChPXTMDfmNEtPVVWJCU9-DzACpZCkYWsg03iWai8wzeFIaXVPX4vMFa-udTpGsVWYXK4R3Xcb5x9zEtGHjhShBIz-LZvsz0At9YEgI-npAs5xRZclm-sjKJ6zJn8oy9ZNA0CBdoqs0jvZJ-DsGI4QKF8CqqqOgsW6JfnPYHuhlAtyESsKPF0VqG2SD6M78_7l7hPcVqNcu4aD8Tqs2iAEYWCya7EomdykYflwU8Ypw',
    imageAlt: 'CareerSync job portal interface',
  },
  {
    id: 'snapvibe',
    title: 'SnapVibe',
    subtitle: 'Social & Image-Sharing Platform',
    category: 'Full-Stack',
    description:
      'MERN social and image-sharing platform enabling users to share photos, post captions, and connect with secure JWT auth and ImageKit media handling.',
    architectureNotes:
      'Built on the MERN stack with JWT-secured APIs and ImageKit for optimized cloud media upload and delivery. Enables users to publish photo posts with captions, manage personal feeds, and interact within a clean responsive interface.',
    highlights: [
      'ImageKit cloud media pipeline',
      'JWT-secured user sessions',
      'Photo uploads with captions',
      'Responsive social feed',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'ImageKit', 'JWT'],
    githubUrl: 'https://github.com/Abhiraj2406/SnapVibe',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrATez-JmyF-NZF74AHgb5N8RvOU3ZddaldDN_nzq4wSUlIHx79JXpdMuRKdva61MwUcJ9U_xTrE2wpJZdJYXlhMpK6OWwRsJff-j7xid8VbakqxSi2bU4RaMZ6iOdbquD8YRAjqwLecmzch5j9BheabUklnUFC0GcJMP6hBI75ghGGLqb7JerKwFMhTCv4Cp03VTcZyapSDSOewX7-S5KeXmzKJmt-Y6JouWKAsCfU8RLQbcr95TcimcQ',
    imageAlt: 'SnapVibe social platform interface',
  },
];

export const PROJECT_FILTERS = ['All', 'AI & Multi-Agent', 'Full-Stack'];
