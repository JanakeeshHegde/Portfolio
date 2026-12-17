import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Cpu,
  Database,
  Github,
  Instagram,
  Layers,
  Layout,
  Linkedin,
  Mail,
  Server,
  Wrench,
} from 'lucide-react';

import smarteyeImg from '../assets/smarteye.png';
import geetasArtImg from '../assets/clients/geetasartgallery.png';
import snisIndiaImg from '../assets/clients/snisindia.png';
import pavanaPowersImg from '../assets/clients/pavanapowerstechnologies.png';
import designtechImg from '../assets/clients/designtechengineering.png';
import pavanaProjectsImg from '../assets/clients/pavanaprojects.png';
import soukhyaTechImg from '../assets/clients/soukhyatech.png';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  label: string;
  url: string;
  icon: LucideIcon;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ClientWorkItem {
  id: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  description: string;
  image: string;
}

export interface FeaturedCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  github: string;
  demo: string;
  image: string;
}

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  coursework?: string[];
  level: string;
}

export const RESUME_FILENAME = 'Janakeesh_Hegde_Resume.pdf';
export const RESUME_URL = `${import.meta.env.BASE_URL}${RESUME_FILENAME}`;

export const navLinks: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'client-work', label: 'Client Work', href: '#client-work' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const developer = {
  name: 'Janakeesh Hegde',
  displayName: 'JANAKEESH HEGDE',
  role: 'Software Engineer',
  specialization: 'Full-Stack Development | AI & Cloud Technologies',
  specializationLines: ['FULL-STACK DEVELOPMENT', 'AI & CLOUD TECHNOLOGIES'],
  tagline: 'Building scalable software solutions and intelligent digital experiences.',
  headline: 'Engineering Scalable Software.',
  headlineSecondary: 'Building Intelligent Experiences.',
  heroIntro:
    'I develop scalable full-stack applications and intelligent digital solutions, combining modern software engineering with practical problem-solving.',
  summary:
    'Software Engineer specializing in Full-Stack Development, AI-based systems, and cloud-deployed web applications, with hands-on experience building MERN stack software and six live client platforms. Currently pursuing a Bachelor of Engineering in Information Science and Engineering at Atria Institute of Technology, Bangalore.',
  location: 'Bangalore, Karnataka, India',
  email: 'janakeeshdanmav@gmail.com',
  phone: '+91 8088653820',
  phoneHref: 'tel:+918088653820',
  github: 'https://github.com/JanakeeshHegde',
  linkedin: 'https://linkedin.com/in/janakeesh-hegde',
  instagram: 'https://www.instagram.com/janakeesh_hegde/',
  socials: [
    {
      name: 'GitHub',
      label: 'github.com/JanakeeshHegde',
      url: 'https://github.com/JanakeeshHegde',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      label: 'linkedin.com/in/janakeesh-hegde',
      url: 'https://linkedin.com/in/janakeesh-hegde',
      icon: Linkedin,
    },
    {
      name: 'Instagram',
      label: '@janakeesh_hegde',
      url: 'https://www.instagram.com/janakeesh_hegde/',
      icon: Instagram,
    },
    {
      name: 'Email',
      label: 'janakeeshdanmav@gmail.com',
      url: 'mailto:janakeeshdanmav@gmail.com',
      icon: Mail,
    },
  ] satisfies SocialLink[],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'soukhya-tech-intern',
    role: 'Web Developer Intern',
    company: 'Soukhya Tech Pvt. Ltd.',
    location: 'Bangalore',
    period: 'January 2024 – May 2024',
    type: 'Internship',
    responsibilities: [
      'Developed an event management web application using HTML, CSS and JavaScript',
      'Designed responsive frontend interfaces',
      'Deployed the application on AWS',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'AWS'],
  },
];

export const clientWork: ClientWorkItem[] = [
  {
    id: 'geetas-art-gallery',
    index: '01',
    name: "Geetha's Art Gallery",
    domain: 'geetasartgallery.com',
    url: 'https://www.geetasartgallery.com/',
    category: 'Art & Handcrafted E-Commerce',
    description:
      'Bespoke storefront showcasing handcrafted mandala artworks, custom pieces, and direct WhatsApp ordering.',
    image: geetasArtImg,
  },
  {
    id: 'snis-india',
    index: '02',
    name: 'SNIS India',
    domain: 'snisindia.in',
    url: 'https://www.snisindia.in/',
    category: 'Industrial Automation',
    description:
      'Corporate web platform for industrial power, control systems, and partner product catalogs.',
    image: snisIndiaImg,
  },
  {
    id: 'pavana-powers',
    index: '03',
    name: 'Pavana Powers Technologies',
    domain: 'pavanapowerstechnologies.com',
    url: 'https://pavanapowerstechnologies.com/',
    category: 'Electrical Protection Systems',
    description:
      'Business website highlighting surge protection devices, industrial fuses, and technical inquiry workflows.',
    image: pavanaPowersImg,
  },
  {
    id: 'designtech-engineering',
    index: '04',
    name: 'DesignTech Engineering',
    domain: 'designtechengineering.in',
    url: 'https://designtechengineering.in/',
    category: 'Civil & Structural Consultancy',
    description:
      'Consultancy portfolio presenting structural engineering services, multi-sector capabilities, and project inquiries.',
    image: designtechImg,
  },
  {
    id: 'pavana-projects',
    index: '05',
    name: 'Pavana Projects',
    domain: 'pavanaprojects.com',
    url: 'https://pavanaprojects.com/',
    category: 'Real Estate & Construction PMC',
    description:
      'Editorial real estate and project management consultancy presence designed around architectural clarity.',
    image: pavanaProjectsImg,
  },
  {
    id: 'soukhya-tech',
    index: '06',
    name: 'Soukhya Tech',
    domain: 'soukhyatech.com',
    url: 'https://soukhyatech.com/',
    category: 'IIoT & Enterprise Technology',
    description:
      'Technology company website presenting intelligent monitoring products, IIoT solutions, and enterprise services.',
    image: soukhyaTechImg,
  },
];

export const featuredCaseStudy: FeaturedCaseStudy = {
  id: 'smarteye',
  title: 'Smarteye',
  subtitle: 'AI-Powered Smart Civic Issue Reporting & Management System',
  overview:
    'A full-stack civic reporting and management platform built to connect citizens with municipal response workflows through intelligent automation and live status visibility.',
  problem:
    'Citizens lack streamlined channels to report neighborhood civic issues with real-time transparency, while manual triage slows down routing and resolution across departments.',
  solution:
    'Engineered an end-to-end web platform combining React.js, Node.js, Express.js, MongoDB, Socket.IO, Chart.js, Tailwind CSS, and Python for AI-based issue detection, automated routing, workflow automation, interactive maps, chatbot support, emergency SOS, and an analytics dashboard.',
  technologies: [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Chart.js',
    'Tailwind CSS',
    'Socket.IO',
    'Python',
  ],
  features: [
    'Full-stack civic reporting and tracking',
    'AI-based issue detection',
    'Automatic routing',
    'Workflow automation',
    'Interactive maps',
    'Chatbot',
    'SOS',
    'Analytics dashboard',
  ],
  github: 'https://github.com/JanakeeshHegde/SmartEye',
  demo: 'https://janakeeshhegde.github.io/SmartEye/',
  image: smarteyeImg,
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    icon: Code2,
    items: ['JavaScript', 'Python'],
  },
  {
    category: 'Frontend',
    icon: Layout,
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
  },
  {
    category: 'Databases',
    icon: Database,
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'VS Code', 'AWS'],
  },
  {
    category: 'Core',
    icon: Layers,
    items: ['DBMS', 'Full-Stack Development', 'Responsive Web Design'],
  },
];

export const achievements: string[] = [
  'Developed and deployed six live client websites',
  'Completed multiple end-to-end web development projects',
  'Active GitHub contributor',
  'Participated in college technical events and workshops',
];

export const educationTimeline: EducationItem[] = [
  {
    id: 'be-ise',
    degree: 'B.E. Information Science and Engineering',
    institution: 'Atria Institute of Technology, Bangalore',
    period: 'Expected 2027',
    coursework: ['DBMS', 'Operating Systems', 'Software Engineering'],
    level: 'Undergraduate',
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'Government Polytechnic Siddapur',
    period: '2022 – 2024',
    level: 'Diploma',
  },
  {
    id: 'puc',
    degree: 'PUC',
    institution: 'Govt PU College Nanikatta',
    period: '2020 – 2022',
    level: 'Pre-University',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: 'Govt High School Lambapur',
    period: '2020',
    level: 'Secondary',
  },
];

export const terminalPresets: Record<string, string> = {
  help: 'Commands: whoami, location, experience, clients, projects, skills, education, contact, clear',
  whoami: 'Janakeesh Hegde — Software Engineer | Full-Stack Development | AI & Cloud Technologies',
  location: 'Bangalore, Karnataka, India',
  experience: 'Web Developer Intern @ Soukhya Tech Pvt. Ltd., Bangalore (Jan 2024 – May 2024)',
  clients:
    '6 Live Sites: geetasartgallery.com, snisindia.in, pavanapowerstechnologies.com, designtechengineering.in, pavanaprojects.com, soukhyatech.com',
  projects:
    'Featured: Smarteye — AI-Powered Smart Civic Issue Reporting & Management System (MERN + Python + Socket.IO)',
  skills:
    'JS, Python | React.js, Tailwind CSS, Vite | Node.js, Express.js, REST APIs, Socket.IO | MongoDB, MySQL | Git, GitHub, VS Code, AWS',
  education:
    'B.E. ISE @ Atria Institute of Technology (Expected 2027) | Diploma CSE @ Govt Polytechnic Siddapur (2022–2024)',
  contact:
    'Email: janakeeshdanmav@gmail.com | Phone: +91 8088653820 | GitHub: /JanakeeshHegde | LinkedIn: /in/janakeesh-hegde',
};

export { Cpu };
