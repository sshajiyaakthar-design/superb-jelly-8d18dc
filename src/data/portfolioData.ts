import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Globe2,
  NotebookTabs,
  Sparkles,
} from 'lucide-react'

export const socialLinks = {
  github: 'https://github.com/Shajiya-Shaik',
  linkedin: 'https://linkedin.com/in/shajiyaakthar-shaik-b251933a7',
  email: 'mailto:shajiyaaktharshaik@gmail.com',
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  {
    title: 'Programming',
    description: 'Languages I use to turn ideas into working projects.',
    icon: Code2,
    skills: ['Python', 'JavaScript'],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Core concepts I am actively learning and applying.',
    icon: BrainCircuit,
    skills: [
      'Machine Learning',
      'Supervised Learning',
      'Data Preprocessing',
      'Model Evaluation',
      'Generative AI Basics',
    ],
  },
  {
    title: 'Web Technologies',
    description: 'Tools for building clear, responsive web experiences.',
    icon: Globe2,
    skills: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Tailwind CSS'],
  },
  {
    title: 'Data & Tools',
    description: 'Everyday tools for analysis, versioning, and data work.',
    icon: Database,
    skills: ['Data Analytics', 'Jupyter Notebook', 'Git', 'MongoDB'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Smart Career Path Finder',
    eyebrow: 'AI-assisted guidance',
    description:
      'An AI-powered career guidance project designed to help users explore suitable career paths based on their interests and skills.',
    problem:
      'Makes early career exploration more structured by connecting personal interests and skills with possible directions.',
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'AI'],
    features: undefined,
    featured: false,
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Healthy Diet & Fitness Planner',
    eyebrow: 'Personal planning tool',
    description:
      'A web-based application designed to help users organize personalized diet and fitness planning.',
    problem:
      'Brings diet and activity planning into one practical, easy-to-manage experience.',
    technologies: ['React.js', 'Node.js', 'MongoDB'],
    features: undefined,
    featured: false,
    icon: NotebookTabs,
  },
  {
    number: '03',
    title: 'Stock Market Portfolio Tracker',
    eyebrow: 'Full-stack MERN application',
    description:
      'A MERN-based application for tracking stock portfolios, investments, current prices, and profit or loss information.',
    problem:
      'Gives investors a single dashboard for understanding holdings, stock details, and portfolio movement.',
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    features: [
      'Authentication',
      'Portfolio dashboard',
      'Add stocks',
      'Portfolio tracking',
      'Stock details',
      'Price charts',
      'Profit/loss calculation',
      'Profile and settings',
    ],
    icon: GitBranch,
    featured: true,
  },
]

export const education = [
  {
    degree: 'B.Tech — Artificial Intelligence & Machine Learning',
    institution: "St. Mary’s Women’s Engineering College",
    period: '2023 — 2027',
    current: true,
  },
  {
    degree: 'Intermediate — MPC',
    institution: 'Sri Chaitanya Junior College',
    period: '2021 — 2023',
  },
  {
    degree: 'SSC',
    institution: 'SPVZP High School',
    period: '2020 — 2021',
  },
]

export const certifications = [
  { organization: 'Deloitte', name: 'Data Analytics' },
  { organization: 'Tata Group', name: 'Generative AI' },
  { organization: 'Microsoft', name: 'AI Skills' },
]
