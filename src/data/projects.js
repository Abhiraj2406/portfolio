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
    imageUrl:
      'https://ik.imagekit.io/madxraj/Gemini_Generated_Image_ce621e0a9ff833a5.png',
    imageAlt: 'OpenChat Multi-Agent AI Platform architecture diagram',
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
    imageUrl: 'https://ik.imagekit.io/madxraj/image_2.png',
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
    imageUrl: 'https://ik.imagekit.io/madxraj/image_3.png',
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
    imageUrl: 'https://ik.imagekit.io/madxraj/image_1.png',
    imageAlt: 'SnapVibe social platform interface',
  },
];

export const PROJECT_FILTERS = ['All', 'AI & Multi-Agent', 'Full-Stack'];
