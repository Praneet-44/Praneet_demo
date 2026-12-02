export type ThemeMode = 'dark' | 'light';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  category: 'Full-Stack' | 'Frontend' | 'Archive';
  year: string;
  status: 'Completed' | 'v1 Archive';
  accentColor: string;
  previewType: 'attendance' | 'ecommerce' | 'bus' | 'wedding' | 'portfolio-v1';
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  items: {
    name: string;
    level: string;
  }[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  score?: string;
  kind: 'Certification' | 'Event' | 'Achievement';
}

export interface PublicationItem {
  title: string;
  topic: string;
  abstract: string;
  keywords: string[];
}

export const PORTFOLIO_DATA = {
  owner: {
    name: 'Praneet K',
    role: 'Full-Stack Developer',
    availability: 'Open for Internships, Freelance & Full-Time Roles',
    location: 'Coimbatore 641006, India',
    headline: 'Building resilient full-stack products with sharp interfaces and real-world impact.',
    objective:
      'Motivated Information Technology student passionate about software development, web technologies, Vibe Coding, and AI Prompt Engineering. Seeking opportunities to apply technical skills, contribute to innovative projects, and gain hands-on experience in emerging technologies.',
    email: 'praneetpf@gmail.com',
    phone: '+91 9843264334',
    github: 'https://github.com/Praneet-44',
    portfolioRepo: 'https://github.com/Praneet-44/Praneet_portfolio-website',
    linkedin: 'https://www.linkedin.com/in/praneet-k-390a64383',
    resumePath: '/Praneet_K_Resume.pdf',
    resumeFileName: 'Praneet_K_Full_stack.pdf',
    /**
     * Optional Formspree endpoint (e.g. "https://formspree.io/f/yourFormId")
     * configured to forward submissions to praneetpf@gmail.com.
     * Leave empty to use built-in validation + direct email dispatch fallback.
     */
    formspreeEndpoint: '',
  },

  about: {
    languages: [
      { name: 'English', proficiency: 'Professional Working Proficiency' },
      { name: 'Tamil', proficiency: 'Native Proficiency' },
    ],
    softSkills: [
      'Strong Work Ethic',
      'Organizational Skills',
      'Continuous Learning',
      'Customer Focus',
      'Team Collaboration',
      'Emotional Intelligence',
    ],
    education: [
      {
        degree: 'Bachelor of Science – Information Technology',
        institution: 'Dr. N.G.P. Arts and Science College',
        period: '2024 – Present | Coimbatore',
        focus: 'Software Development, Web Technologies, Database Systems & AI Prompt Engineering',
      },
      {
        degree: 'Higher Secondary Education (12th and 11th Grade)',
        institution: 'Suburban Higher Secondary School',
        period: '2022 – 2024 | Coimbatore',
        focus: 'Foundational Mathematics, Computer Science & Analytical Problem Solving',
      },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      name: 'Programming Languages',
      summary: 'Core languages for full-stack applications, system logic, and algorithmic problem solving.',
      items: [
        { name: 'JavaScript', level: 'Primary' },
        { name: 'Java', level: '94% Cert' },
        { name: 'C & C++', level: 'Proficient' },
        { name: 'Python (ML)', level: '92% Cert' },
        { name: 'PHP', level: 'Applied' },
      ],
    },
    {
      id: 'web',
      name: 'Web Technologies',
      summary: 'Modern component architectures, SSR/SSG frameworks, RESTful APIs, and responsive UI systems.',
      items: [
        { name: 'HTML & CSS', level: 'Primary' },
        { name: 'React.js', level: 'Primary' },
        { name: 'Next.js', level: 'Proficient' },
        { name: 'Node.js & Express', level: 'Primary' },
        { name: 'Tailwind CSS', level: 'Primary' },
        { name: 'REST API & JWT', level: 'Proficient' },
        { name: 'Leaflet.js & OpenStreetMap', level: 'Applied' },
      ],
    },
    {
      id: 'databases',
      name: 'Databases & BaaS',
      summary: 'Relational SQL modeling, document stores, and managed cloud backends.',
      items: [
        { name: 'MySQL', level: 'Proficient' },
        { name: 'PostgreSQL', level: 'Proficient' },
        { name: 'MongoDB', level: 'Proficient' },
        { name: 'NoSQL', level: 'Proficient' },
        { name: 'Supabase', level: 'Proficient' },
      ],
    },
    {
      id: 'testing',
      name: 'Testing & Quality',
      summary: 'Load testing, API verification, responsive UI checks, and accessibility compliance.',
      items: [
        { name: 'Apache JMeter', level: 'Proficient' },
        { name: 'Responsive & Cross-Browser QA', level: 'Primary' },
        { name: 'Accessibility (WCAG 2.1 AA)', level: 'Applied' },
        { name: 'Form & Auth Validation', level: 'Primary' },
      ],
    },
    {
      id: 'tools',
      name: 'Tools & Platforms',
      summary: 'Version control, AI-assisted workflows, database tooling, and static/cloud hosting.',
      items: [
        { name: 'Git & GitHub', level: 'Primary' },
        { name: 'VS Code', level: 'Primary' },
        { name: 'Netlify & Vercel', level: 'Primary' },
        { name: 'Supabase', level: 'Proficient' },
        { name: 'AI Agents & Prompting', level: 'Primary' },
        { name: 'MongoDB Compass', level: 'Proficient' },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'student-attendance',
      number: '01',
      title: 'Student Attendance Management System',
      shortTitle: 'Attendance System',
      tagline: 'Full-stack attendance tracking platform backed by Express APIs and Supabase.',
      description:
        'A streamlined role-based academic attendance platform built to replace manual registers with fast digital check-ins, course-wise tracking, and real-time attendance analytics.',
      problem:
        'Manual classroom roll calls are slow, error-prone, and make identifying low-attendance trends difficult until late in the semester.',
      solution:
        'Engineered a responsive React dashboard connected to a Node.js and Express API layer with Supabase persistence for instant roster marking, student history queries, and summary reports.',
      highlights: [
        'Role-focused views for marking daily attendance and reviewing percentage thresholds',
        'RESTful Express backend integrating seamlessly with Supabase database records',
        'Responsive data tables and quick filtering across cohorts and subjects',
      ],
      techStack: ['React', 'Node.js', 'Express', 'Supabase'],
      category: 'Full-Stack',
      year: '2026',
      status: 'Completed',
      accentColor: '#22D3EE',
      previewType: 'attendance',
      githubUrl: 'https://github.com/Praneet-44',
    },
    {
      id: 'ecommerce-payment',
      number: '02',
      title: 'E-commerce Website with Payment System',
      shortTitle: 'E-Commerce Store',
      tagline: 'End-to-end storefront featuring JWT authentication, cart workflows, and checkout integration.',
      description:
        'A full-featured online retail application supporting product discovery, persistent shopping carts, protected user accounts, and an integrated payment checkout flow.',
      problem:
        'Small storefronts often struggle to bridge smooth browsing UX with secure user sessions and reliable order confirmation.',
      solution:
        'Built a React client wired to a Node.js and MongoDB REST API with stateless JWT authentication, structured order schemas, and payment gateway confirmation.',
      highlights: [
        'JWT-secured user registration, login, and protected checkout routes',
        'MongoDB schemas for catalog inventory, user carts, and order histories',
        'Structured REST API endpoints with clear validation and error handling',
      ],
      techStack: ['React', 'Node.js', 'MongoDB', 'JWT', 'REST API'],
      category: 'Full-Stack',
      year: '2026',
      status: 'Completed',
      accentColor: '#38BDF8',
      previewType: 'ecommerce',
      githubUrl: 'https://github.com/Praneet-44',
    },
    {
      id: 'crowd-bus-deployment',
      number: '03',
      title: 'Crowd-Triggered Dynamic Bus Deployment System',
      shortTitle: 'Dynamic Bus Transit',
      tagline: 'Geospatial transit dispatch app using live crowd signals and OpenStreetMap routing.',
      description:
        'An intelligent public transit coordination platform that monitors passenger demand across bus stops and enables dynamic fleet dispatch using interactive map visualizations.',
      problem:
        'Fixed transit schedules frequently cause overcrowding on high-demand corridors while leaving underutilized routes over-serviced.',
      solution:
        'Combined React.js, Tailwind CSS, and Leaflet.js + OpenStreetMap with a Node.js & PostgreSQL backend secured by JWT to visualize stop density and trigger dynamic bus deployments.',
      highlights: [
        'Interactive geospatial map powered by Leaflet.js and OpenStreetMap tiles',
        'PostgreSQL relational storage for routes, stop demand telemetry, and fleet status',
        'JWT-authenticated operator controls for dispatching backup buses on demand',
      ],
      techStack: ['React.js', 'Node.js', 'PostgreSQL', 'Leaflet.js', 'OpenStreetMap', 'Tailwind CSS', 'JWT'],
      category: 'Full-Stack',
      year: '2026',
      status: 'Completed',
      accentColor: '#10B981',
      previewType: 'bus',
      githubUrl: 'https://github.com/Praneet-44',
    },
    {
      id: 'wedding-invitation',
      number: '04',
      title: 'Interactive Wedding Invitation Website',
      shortTitle: 'Wedding Invitation',
      tagline: 'Custom Next.js celebration microsite with interactive storytelling and event schedules.',
      description:
        'A bespoke, mobile-first digital wedding invitation designed to delight guests with smooth interactive sections, event timelines, venue details, and RSVP engagement.',
      problem:
        'Static PDF invites feel impersonal and fail to give out-of-town guests an easy mobile experience for schedules and venue navigation.',
      solution:
        'Crafted a fast Next.js and React.js application styled with Tailwind CSS, delivering crisp typography, interactive schedule cards, and instant mobile responsiveness.',
      highlights: [
        'Next.js server-ready structure for fast initial loads and clean metadata sharing',
        'Responsive Tailwind CSS layout tuned from 320px smartphones to widescreen displays',
        'Interactive timeline and guest-friendly event navigation',
      ],
      techStack: ['Next.js', 'React.js', 'Tailwind CSS', 'JavaScript'],
      category: 'Frontend',
      year: '2026',
      status: 'Completed',
      accentColor: '#F59E0B',
      previewType: 'wedding',
      githubUrl: 'https://github.com/Praneet-44',
    },
    {
      id: 'portfolio-v1',
      number: '05',
      title: 'Portfolio Website (v1)',
      shortTitle: 'Portfolio v1 (Archive)',
      tagline: 'The original foundational HTML, CSS, and vanilla JavaScript portfolio—preserved to show the v2 leap.',
      description:
        'My first personal portfolio built purely with semantic HTML, custom CSS, and vanilla JavaScript. Preserved alongside this React + TypeScript v2 build to highlight architectural growth.',
      problem:
        'Needed a lightweight initial web presence before expanding into component-driven design systems, interactive CLIs, and case-study tooling.',
      solution:
        'Built a clean single-page site from scratch using zero frameworks, practicing layout fundamentals, responsive media queries, and DOM scripting.',
      highlights: [
        'Zero-dependency semantic HTML5, CSS3, and vanilla JavaScript implementation',
        'Showcases clear progression from v1 static markup to v2 interactive React architecture',
        'Clean baseline typography, navigation, and responsive grid layout',
      ],
      techStack: ['HTML', 'CSS', 'JavaScript'],
      category: 'Archive',
      year: '2025',
      status: 'v1 Archive',
      accentColor: '#94A3B8',
      previewType: 'portfolio-v1',
      githubUrl: 'https://github.com/Praneet-44',
    },
  ] as ProjectItem[],

  experiences: [
    {
      role: 'Front-End Development Intern',
      organization: 'Live Stream Technologies',
      type: 'Internship',
      period: '05/2026 | Coimbatore',
      summary:
        'Worked as a Front-End Development Intern in Coimbatore, building responsive web interfaces, refining UI flows, and collaborating on modern frontend deliverables.',
      highlights: [
        'Built and refined responsive UI views with clean HTML, CSS, JavaScript, and modern component patterns',
        'Collaborated on cross-browser layout polish, usability improvements, and frontend bug fixes',
        'Applied structured Git workflows and production-oriented code quality practices',
      ],
    },
  ] satisfies ExperienceItem[],

  publications: [
    {
      title: 'Cybersecurity Risks in Digital Transformation of Business',
      topic: 'International Conference Research Paper',
      abstract:
        'Presented at an International Conference organized by Sri Ramakrishna College of Arts & Science (Autonomous), Coimbatore. Discusses cybersecurity challenges, data privacy, and secure digital transformation strategies.',
      keywords: ['Cybersecurity', 'Digital Transformation', 'Data Privacy', 'Secure Architecture'],
    },
  ] satisfies PublicationItem[],

  certifications: [
    {
      title: 'Full Stack Java Certification',
      issuer: 'skillDzire SWAYAM Plus',
      date: '03/2026',
      score: '94%',
      kind: 'Certification',
    },
    {
      title: 'Python for Machine Learning Training',
      issuer: 'EduPyramids SINE IIT Bombay',
      date: '03/2026',
      score: '92%',
      kind: 'Certification',
    },
    {
      title: 'Linux Training',
      issuer: 'EduPyramids SINE IIT Bombay (SWAYAM Plus)',
      date: '04/2026',
      score: '90%',
      kind: 'Certification',
    },
    {
      title: 'PHP and MySQL Training',
      issuer: 'EduPyramids SINE IIT Bombay',
      date: '03/2026',
      kind: 'Certification',
    },
    {
      title: 'Diploma in Web Designing',
      issuer: 'Web Design Diploma Course (HTML, CSS, Responsive Design)',
      date: 'Completed',
      kind: 'Achievement',
    },
    {
      title: 'Cognitive Skills Enhancement - II & Aptis General English Assessment',
      issuer: 'Dr. N.G.P. Arts and Science College / British Council',
      date: '2025 – 2026',
      kind: 'Achievement',
    },
    {
      title: 'App Development Event (Adividya 2026) & Coding Challenge Participation',
      issuer: 'Sri Krishna Adithya College of Arts and Science',
      date: '2026',
      kind: 'Event',
    },
  ] as CertificationItem[],
};
