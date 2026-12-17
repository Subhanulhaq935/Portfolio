/** Update LinkedIn/GitHub URLs when you have them */
export const contact = {
  email: 'subhanulhaq935@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hafiz-subhan-ul-haq-745861261/',
  github: 'https://github.com/Subhanulhaq935',
  /** E.164 without + for wa.me */
  whatsappPhone: '923338133811',
  whatsappPrefillMessage: 'Hello Subhan, I want to contact you.',
}

export const featuredProject = {
  id: 'trackifyr',
  category: 'Full Stack',
  title: 'Trackifyr / Cognitive Load Estimation',
  description:
    'Desktop and web experience for monitoring cognitive load from facial and behavioral signals. Includes a real-time dashboard, analytics pipeline, and activity logging backed by a FastAPI service and PostgreSQL.',
  highlights: [
    'Real-time cognitive load estimation dashboard with live visual analytics',
    'Cross-platform desktop & web workflow powered by Electron.js and React.js',
    'FastAPI backend service with PostgreSQL activity logging and pipeline processing',
  ],
  tech: ['Python', 'React.js', 'Electron.js', 'FastAPI', 'PostgreSQL'],
  liveUrl: 'https://trackifyr-app.vercel.app',
  githubUrl: null,
  imageSrc: '/images/trackifyr.png',
  videoSrc: null,
}

export const projects = [
  {
    id: 'skill-hub',
    category: '.NET',
    title: 'SkillHub',
    description:
      'Service marketplace to connect users with trusted local providers. Includes admin dashboard, user directory, provider listings, and quick discovery with a modern purple-themed UI.',
    highlights: [
      'Role-based admin dashboard, user directory, and service provider listings',
      'Built on ASP.NET Core MVC with REST APIs and MongoDB data persistence',
      'Clean discovery experience with responsive purple-themed UI',
    ],
    tech: ['ASP.NET Core', 'MongoDB', 'REST APIs', 'Entity Framework'],
    liveUrl: null,
    githubUrl: 'https://github.com/Subhanulhaq935/.NET/tree/main/MyMvcApp',
    imageSrc: '/images/skill-hub.png',
    videoSrc: null,
  },
  {
    id: 'paktravels',
    category: 'MERN',
    title: 'Pak Travels',
    description:
      'Travel booking app with destination browsing, booking management, and user authentication — branded around global discovery (“Experience the World”).',
    highlights: [
      'End-to-end destination browsing and booking management flow',
      'JWT-backed user authentication and protected booking routes',
      'Full MERN stack architecture with responsive travel-focused UI',
    ],
    tech: ['MERN', 'MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: null,
    githubUrl: 'https://github.com/Subhanulhaq935/PakTravels',
    imageSrc: '/images/paktravels.png',
    videoSrc: null,
  },
  {
    id: 'gymms',
    category: 'MERN',
    title: 'GymMS — Gym Management System',
    description:
      'MERN-stack gym platform with authentication, dashboard, class scheduling, membership plans, and payments. Includes dark/light mode and a focused login and signup experience.',
    highlights: [
      'Member dashboard with class scheduling, membership plans, and payments',
      'Theme-aware dark and light mode across authentication and app views',
      'RESTful Node.js & Express backend connected to MongoDB',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: null,
    githubUrl: 'https://github.com/Subhanulhaq935/gym',
    imageSrc: '/images/gymms.png',
    videoSrc: null,
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: ['C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    title: 'Frameworks / libraries',
    items: ['React.js', 'Node.js', 'Express.js', 'ASP.NET Core', 'MongoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Vercel'],
  },
]
