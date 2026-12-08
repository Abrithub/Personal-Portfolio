import { FaTelegram } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa6";

export const STATS = [
  { id: '01', count: '7+', label: 'Real Projects Deployed' },
  { id: '02', count: '15+', label: 'Technologies Mastered' },
  { id: '03', count: 'Full-Stack', label: 'Expertise' }
];

export const SKILL_TABS = [
  { id: '01', label: 'All',        value: 'all'        },
  { id: '02', label: 'Frontend',   value: 'frontend'   },
  { id: '03', label: 'Backend',    value: 'backend'    },
  { id: '04', label: 'Mobile',     value: 'mobile'     },
  { id: '05', label: 'AI',         value: 'ai'         },
  { id: '06', label: 'Tools',      value: 'tools'      },
  { id: '07', label: 'Soft Skills',value: 'softskills' },
];

export const SKILLS = [
  // ── Frontend ──────────────────────────────────────────────
  {
    id: '01', icon: 'react', skill: 'React 18', progress: '90', type: 'frontend',
    description: 'Advanced React — components, hooks, state, props, React Router, protected routes, and role-based redirects.'
  },
  {
    id: '02', icon: 'javascript', skill: 'JavaScript (ES6+)', progress: '85', type: 'frontend',
    description: 'Strong modern JS — async/await, REST API integration, DOM manipulation, and form handling with validation.'
  },
  {
    id: '03', icon: 'tailwind', skill: 'Tailwind CSS', progress: '92', type: 'frontend',
    description: 'Utility-first responsive design with custom configurations, dark mode, and reusable component styling.'
  },
  {
    id: '04', icon: 'html', skill: 'HTML5 / CSS3', progress: '92', type: 'frontend',
    description: 'Semantic, accessible markup paired with modern CSS layouts, animations, and responsive design patterns.'
  },
  {
    id: '05', icon: 'oauth', skill: 'Google OAuth', progress: '76', type: 'frontend',
    description: 'Social login integration with Google OAuth for secure, seamless user authentication flows.'
  },
  {
    id: '05b', icon: 'uiux', skill: 'UI/UX Design', progress: '82', type: 'frontend',
    description: 'Designing clean, user-friendly interfaces with a focus on layout, color, accessibility, and user flow.'
  },
  // ── Backend ───────────────────────────────────────────────
  {
    id: '06', icon: 'node', skill: 'Node.js + Express', progress: '88', type: 'backend',
    description: 'REST API design with Express — middleware, auth guards, error handling, and structured route architecture.'
  },
  {
    id: '07', icon: 'mongodb', skill: 'MongoDB + Mongoose', progress: '82', type: 'backend',
    description: 'Schema design, queries, and relationships in MongoDB using Mongoose for scalable NoSQL data modeling.'
  },
  {
    id: '08', icon: 'mysql', skill: 'MySQL', progress: '70', type: 'backend',
    description: 'Relational database design with MySQL — tables, joins, queries, and integration with Node.js backends.'
  },
  {
    id: '09', icon: 'postgres', skill: 'PostgreSQL', progress: '65', type: 'backend',
    description: 'Structured data storage with PostgreSQL — schema design, SQL queries, and ORM-based integration.'
  },
  {
    id: '10', icon: 'jwt', skill: 'Auth & Security', progress: '85', type: 'backend',
    description: 'JWT auth, bcrypt password hashing, role-based access control, CORS config, and environment variable management.'
  },
  {
    id: '11', icon: 'cloudinary', skill: 'File Uploads & Email', progress: '78', type: 'backend',
    description: 'Multer + Cloudinary for file/image uploads and Nodemailer for SMTP transactional emails.'
  },
  // ── Mobile ────────────────────────────────────────────────
  {
    id: '12', icon: 'reactnative', skill: 'React Native + Expo', progress: '72', type: 'mobile',
    description: 'Cross-platform mobile apps with React Native — screens, navigation, AsyncStorage, Expo AV, and API integration.'
  },
  // ── AI ────────────────────────────────────────────────────
  {
    id: '13', icon: 'nlp', skill: 'NLP & Naive Bayes', progress: '65', type: 'ai',
    description: 'Built a custom Naive Bayes classifier for text classification, urgency scoring, and keyword-based crisis detection.'
  },
  {
    id: '14', icon: 'python', skill: 'Python', progress: '45', type: 'ai',
    description: 'Foundational Python programming — scripting, data structures, and basic ML/NLP model building.'
  },
  // ── Tools ─────────────────────────────────────────────────
  {
    id: '15', icon: 'git', skill: 'Git + GitHub', progress: '80', type: 'tools',
    description: 'Version control, branching strategies, pull requests, code review workflows, and collaborative development with Git and GitHub.'
  },
  {
    id: '16', icon: 'deploy', skill: 'Deployment', progress: '78', type: 'tools',
    description: 'Frontend on Vercel, backend on Render, database on Railway — full-stack deployment with environment config.'
  },
  {
    id: '17', icon: 'vite', skill: 'Vite + VS Code', progress: '90', type: 'tools',
    description: 'Fast dev builds with Vite and an optimized VS Code workflow with debugging and extensions.'
  },
  {
    id: '17b', icon: 'figma', skill: 'Figma', progress: '78', type: 'tools',
    description: 'Wireframing, prototyping, and designing responsive UI layouts and component systems in Figma.'
  },
  // ── Soft Skills ───────────────────────────────────────────
  {
    id: '18', icon: 'problem-solving', skill: 'Problem Solving', progress: '85', type: 'softskills',
    description: 'Strong analytical thinking to break down complex problems and develop efficient, clean solutions.'
  },
  {
    id: '19', icon: 'communication', skill: 'Communication', progress: '88', type: 'softskills',
    description: 'Clear verbal and written communication skills for articulating technical concepts to any audience.'
  },
  {
    id: '20', icon: 'collaboration', skill: 'Collaboration', progress: '90', type: 'softskills',
    description: 'Effective team player — leads and contributes across frontend, backend, and mobile workstreams.'
  },
  {
    id: '21', icon: 'leadership', skill: 'Team Leadership', progress: '82', type: 'softskills',
    description: 'Led a full development team through design, backend, AI, and mobile workstreams on SafeSpeak.'
  },
  {
    id: '22', icon: 'creativity', skill: 'Creativity & Design', progress: '85', type: 'softskills',
    description: 'UI/UX design skills with a sharp eye for layout, color, and user-friendly interface design.'
  },
];

export const ABOUT_ME = {
  content: "I'm a passionate Full-Stack Developer specializing in building complete web applications from the ground up. With expertise in React, Node.js, MongoDB, and modern deployment practices, I transform business requirements into practical, scalable software solutions.\n\nI've led development of platforms like SafeSpeak — a multilingual crisis reporting system with real-time features, role-based authentication, and AI integration — and delivered multiple client projects including restaurant management systems and e-commerce solutions.\n\nMy approach combines clean code, thoughtful architecture, and user-centered design to ensure every application I build is fast, secure, and maintainable. I specialize in full-stack development, from database design and REST APIs to responsive frontends and deployment infrastructure.\n\nWhether it's a SaaS platform, management system, or client website, I focus on turning complex requirements into elegant, working software. Let's build something great together."
};

export const SOCIAL_LINKS = [
  { id: '01', icon: FaSquareGithub, link: 'https://github.com/Abrithub',                                   name: 'GitHub'    },
  { id: '02', icon: FaTwitter,      link: 'https://twitter.com/yourusername',                               name: 'Twitter'   },
  { id: '03', icon: FaLinkedin,     link: 'https://www.linkedin.com/in/abraham-berhanu-7b4a883158',         name: 'LinkedIn'  },
  { id: '04', icon: FaInstagram,    link: 'https://www.instagram.com/lolirick1',                            name: 'Instagram' },
  { id: '05', icon: FaWhatsapp,     link: 'https://wa.me/251965485715',                                     name: 'WhatsApp'  },
  { id: '06', icon: FaEnvelope,     link: 'mailto:abbetterment@gmail.com',                                  name: 'Email'     },
  { id: '07', icon: FaTelegram,     link: 'https://t.me/ForBetterment',                                     name: 'Telegram'  },
];

// imageType: 'url' = real image, 'screenshot' = live site iframe, 'illustration' = animated SVG card
export const PROJECTS = [
  {
    id: '01',
    title: 'SafeSpeak',
    description: 'A full-stack crisis reporting platform with real-time updates, AI chat, role-based access, and multilingual support.',
    imageType: 'screenshot',
    image: 'https://safe-speak-csqk.vercel.app/',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AI'],
    link: 'https://safe-speak-csqk.vercel.app/',
    github: 'https://github.com/Abrithub',
    featured: true,
    caseStudyUrl: '/safespeak-case-study.html',
  },
  {
    id: '02',
    title: 'SchoolOS',
    description: 'A comprehensive SaaS school management system with multi-tenant architecture, student/teacher portals, attendance tracking, and grade management.',
    imageType: 'illustration',
    image: null,
    tags: ['React', 'Node.js', 'PostgreSQL', 'Multi-tenant', 'RBAC'],
    link: '#',
    github: 'https://github.com/Abrithub',
    status: 'In Development',
  },
  {
    id: '03',
    title: 'Green House Café',
    description: 'A restaurant web app with table-based ordering, menu browser, and smooth customer experience.',
    imageType: 'screenshot',
    image: 'https://green-house-cafe.vercel.app/',
    tags: ['React', 'Tailwind CSS', 'REST API'],
    link: 'https://green-house-cafe.vercel.app/?table=7',
    github: 'https://github.com/Abrithub',
  },
  {
    id: '04',
    title: 'Black & Brown Coffee',
    description: 'A stylish coffee shop web app with menu, ordering, promotions, and a fully responsive layout.',
    imageType: 'screenshot',
    image: 'https://black-and-brown-coffee-shop.vercel.app/',
    tags: ['React', 'Tailwind CSS'],
    link: 'https://black-and-brown-coffee-shop.vercel.app/',
    github: 'https://github.com/Abrithub',
  },
  {
    id: '05',
    title: 'NESTIQ',
    description: 'An interactive real estate web experience with 3D property visualization using Next.js and Three.js for immersive browsing.',
    imageType: 'illustration',
    image: null,
    tags: ['Next.js', 'Three.js', 'Tailwind CSS', '3D'],
    link: '#',
    github: 'https://github.com/Abrithub',
    status: 'In Development',
  },
  {
    id: '06',
    title: 'Visit Jimma',
    description: 'A travel guide web app showcasing the culture, places, and experiences of Jimma city.',
    imageType: 'screenshot',
    image: 'https://visit-jimma.vercel.app/',
    tags: ['React', 'Tailwind CSS'],
    link: 'https://visit-jimma.vercel.app/',
    github: 'https://github.com/Abrithub',
  },
  {
    id: '07',
    title: 'TesfaCare',
    description: 'A healthcare platform for patient appointment scheduling, medical records management, and doctor-patient communication.',
    imageType: 'illustration',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Healthcare'],
    link: '#',
    github: 'https://github.com/Abrithub',
    status: 'In Development',
  },
  {
    id: '08',
    title: 'Personal Finance Manager',
    description: 'A JavaFX desktop app to track income & expenses, set monthly budgets by category, and visualize spending with charts. Features SHA-256 password hashing and local data persistence.',
    imageType: 'illustration',
    image: null,
    tags: ['JavaFX', 'Java', 'SHA-256', 'Charts', 'SQLite'],
    link: '#',
    github: 'https://github.com/Abrithub/Personal-Finance-Manager',
  },
  {
    id: '09',
    title: 'Book Store',
    description: 'A desktop Java application for managing a bookstore — inventory, search, and billing built with Java Swing.',
    imageType: 'url',
    image: '/images/download.jpg',
    tags: ['Java', 'NetBeans'],
    link: '#',
    github: 'https://github.com/Abrithub/Java-project',
  },
  {
    id: '10',
    title: 'Calculator (Android)',
    description: 'A native Android calculator app with XML layouts, clean UI, and standard arithmetic operations.',
    imageType: 'illustration-calc',
    image: null,
    tags: ['Java', 'Android', 'XML'],
    link: '#',
    github: 'https://github.com/Abrithub/Android-calculator-App',
  },
];
