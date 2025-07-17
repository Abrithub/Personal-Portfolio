import { FaTelegram } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
export const STATS = [
  { id: '01', count: '1+', label: 'Year of experience' },
  { id: '02', count: '5+', label: 'Certificate Earned' },
  { id: '03', count: '10+', label: 'project completed' }
];

export const SKILL_TABS = [
  { id: '01', label: 'All', value: 'all' },
  { id: '02', label: 'Frontend', value: 'frontend' },
  { id: '03', label: 'Android apps', value: 'android apps' },
  { id: '04', label: 'Tools', value: 'tools' },
  { id: '05', label: 'Skills', value: 'skills' },
  { id: '06', label: 'Other', value: 'other' },  // Changed 'Other' to lowercase 'other' for consistency
];

export const SKILLS = [

  {
    id: '01',
    icon: 'html',
    skill: 'HTML',
    progress: '99',
    type: 'frontend',
    description: 'Proficient in creating semantic HTML5 markup for accessible, well-structured web pages. Experienced in building responsive page layouts and integrating with modern frameworks.'
  },
  {
    id: '02',
    icon: 'css',
    skill: 'CSS',
    progress: '43',
    type: 'frontend',
    description: 'Skilled in crafting visually appealing interfaces with CSS3 and modern layout techniques. Expertise includes animations, responsive design.'
  },
  {
    id: '03',
    icon: 'javascript',
    skill: 'JavaScript',
    progress: '65',
    type: 'frontend',
    description: /* 'Strong command of modern JavaScript (ES6+) */' for creating interactive web experiences. Experienced with DOM manipulation.'/* , async programming, and API integrations .'*/
  },
  {
    id: '04',
    icon: 'react',
    skill: 'React',
    progress: '60',
    type: 'frontend',
    description: 'Proficient in building dynamic single-page applications using React.js and its ecosystem. Experienced with hooks and state management solutions.'
  },
  {
    id: '05',
    icon: 'android',
    skill: 'XML',
    progress: '80',
    type: 'android apps',
    description: 'Proficient in designing responsive Android UIs with XML layouts. Experienced with ConstraintLayout, styles/themes, and Material Design components for optimal user experiences.'
  },
  {
    id: '06',
    icon: 'tailwind',
    skill: 'Tailwind CSS',
    progress: '90',
    type: 'frontend',
    description: 'Highly proficient in Tailwind CSS for building responsive, utility-first UIs. Expert in component abstraction with @apply, custom configurations, and dark mode implementation.'
  },
  {
    id: '07',
    icon: 'vscode',
    skill: 'VS Code',
    progress: '95',
    type: 'tools',
    description: 'Highly proficient with VS Code as primary code editor with customized workflow. Expert in using extensions, debugging tools, and integrated terminal for efficient development.'
  },
  {
    id: '08',
    icon: 'java',
    skill: 'Java',
    progress: '55',
    type: 'other',
    description: 'Experienced in Java programming with strong understanding of OOP principles and design patterns. Proficient in building console applications and Android apps using Java frameworks.'
  },
  {
    id: '09',
    icon: 'git',
    skill: 'Version Control (Git/GitHub)',
    progress: '60',
    type: 'tools',
    description: 'Expert in Git workflows including branching strategies, rebasing, and conflict resolution. Proficient in GitHub for CI/CD pipelines, code reviews, and collaborative project management.'
  },
  {
    id: '10',
    icon: 'netbeans',
    skill: 'NetBeans IDE',
    progress: '72',
    type: 'tools',
    description: 'Proficient in NetBeans for Java application development with expertise in debugging, GUI building and Experienced with its code templates, profiler tools, and Java EE support for enterprise projects.'
/*  Maven integration */
  },
/*   {
    id: '11',
    icon: 'figma',
    skill: 'UI/UX Design (Figma)',
    progress: '35',
    type: 'frontend',
    description: 'Learning UI/UX fundamentals with Figma including wireframing, prototyping, and design systems. Developing skills in creating responsive layouts and component-based designs for web applications.'
  }, */
  {
    id: '12',
    icon: 'problem-solving',
    skill: 'Problem Solving',
    progress: '80',
    type: 'skills',
    description: 'Strong analytical and logical thinking skills to break down complex problems and develop efficient solutions.'
  },
  {
    id: '13',
    icon: 'communication',
    skill: 'Communication',
    progress: '90',
    type: 'skills',
    description: 'Excellent verbal and written communication skills, able to clearly articulate technical concepts.'
  },
  {
    id: '14',
    icon: 'collaboration',
    skill: 'Collaboration',
    progress: '85',
    type: 'skills',
    description: 'Proven ability to work effectively in team environments, contributing ideas while being open to feedback.'
  }
];


export const ABOUT_ME = {
  content: "I'm passionate frontend Developer with strong foundation in building responsive,user-friendly applications. with good eye of design and performance, I specialize in  crafting seamless digital experiences using modern technology using react.js,javascript,and tailwindCSS.My goal is bridge the gap between aesthrtics and functionality,ensuring every project i work on is both visually and highly performant.\n \n \n My Journey in web development started with simple curisity-how does the web work? Fast Forward to today. I have built dynamic applications. collabroated with teams and add my skills in frontend development, i love tackling challenges,optmization user experiences and bringing creative ideas to life through code. let built something together!. "
}

export const SOCIAL_LINKS = [
  { id: '01', icon: FaSquareGithub, link: 'https://github.com/Abrithub', name: 'GitHub' },
  { id: '02', icon: FaTwitter, link: 'https://twitter.com/yourusername', name: 'Twitter' },
  { id: '03', icon: FaLinkedin, link: 'https://www.linkedin.com/in/abraham-berhanu-7b4a883158', name: 'LinkedIn' },
  { id: '04', icon: FaFacebook, link: 'https://facebook.com/yourusername', name: 'Facebook' },
  { id: '05', icon: FaInstagram, link: 'https://www.instagram.com/lolirick1', name: 'Instagram' },
  { id: '06', icon: FaWhatsapp, link: 'https://wa.me/+251965485715', name: 'WhatsApp' },
  { id: '07', icon: FaEnvelope, link: 'mailto:abbetterment@gmail.com', name: 'Email' },
  { id: '08', icon: FaTelegram, link: 'https://t.me/ForBetterment', name: 'Telegram' },
];

export const PROJECTS = [
  {
    id: '01',
    title: 'Personal Portfolio',
    description: 'A modern, responsive portfolio website built with React and Tailwind CSS.',
    image: 'src/images/Screenshot (718).png',
    link: 'https://yourportfolio.com',
    github: 'https://github.com/yourusername/portfolio'
  },
 /*  {
    id: '02',
    title: 'Weather App',
    description: 'A weather forecast app using OpenWeatherMap API and React.',
    image: 'src/images/dow).jpg',
    link: 'https://yourweatherapp.com',
    github: 'https://github.com/yourusername/weather-app'
  }, */

 
  {
    id: '04',
    title: 'Book Store',
    description: 'A desktop application for managing a bookstore, built using Java.',
    image: 'src/images/download.jpg',
    link: '#',
    github:'https://github.com/Abrithub/Java-project'
  },
  {
    id: '05',
    title: 'Calculator android app',
    description: 'A calculator app designed with XML layouts and Java for Android.',
    image: 'src/images/photo_2025-06-30_23-39-28.jpg',
    link: '#',
    github: 'https://github.com/Abrithub/Android-calculator-App'
  },
  {
    id: '06',
    title: 'Visit Jimma',
    description: 'A travel guide web app for Jimma, built with React and Tailwind CSS.',
    image: 'src/images/images (13).jpg',
    link: '#',
    github: 'https://github.com/yourusername/visit-jimma'
  },
  {
    id: '07',
    title: ' Quote Generator',
    description: 'A quote generator app inspired by my grandpa, built with React and Tailwind CSS.',
    image: 'src/images/Screenshot (717).png',
    link: '#',
    github: 'https://github.com/Abrithub/-Quote-Generator-'
  }
];