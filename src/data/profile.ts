import type {
  Achievement,
  Experience,
  Profile,
  Recommendation,
  SkillCategory,
} from '../types'
import { getAssetUrl } from '../lib/assets'

export { allProjects, recentProjects } from './projects'
export { certifications } from './certifications'

export const profile: Profile = {
  name: 'Jhon Michael Bautista',
  title: 'AI \\ Web Developer \\ Freelancer',
  location: 'Laguna, Philippines',
  tagline: 'AI \\ Web Developer \\ Freelancer',
  avatar: getAssetUrl('Avatar/myavatar.jpg'),
  status: 'available',
  statusLabel: 'Open to opportunities',
  highlightBadge: '2nd Place Winner - Cybersecurity CCSLYMPICS 2026',
  bio: [
    "I’m an Information Technology student specializing in full-stack web development and system design. I build practical applications using TypeScript, React, PHP, Laravel, Python, Flask,  and MySQL, focusing on both frontend and backend development.",
    "I have experience developing academic and personal projects such as POS, inventory management, and attendance systems with database integration and analytics features.",
    "I’m continuously improving my skills in building scalable, real-world applications and exploring backend systems, APIs, and modern web technologies.",
  ],
  stats: [
    { label: 'Web Projects Built', value: '5+' },
    { label: 'Full-Stack Systems', value: '3+' },
    { label: 'Technologies Used', value: '8+' },
    { label: 'Major Capstone Project', value: '1' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jm-bautista-842787329/', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/Jm-bautista-dev', icon: 'github' },
    { label: 'Instagram', href: 'https://www.instagram.com/michel_laurentt/', icon: 'instagram' },
  ],
  cvUrl: '#',
  email: 'jmbautistaa0428@gmail.com',
  calendlyUrl: 'https://calendly.com/jmbautistaa0428/30min',
}

export const allSkillCategories: SkillCategory[] = [
  {
    id: 'languages-fundamentals',
    name: 'Programming Languages and Web Fundamentals',
    shortName: 'Languages & Web',
    icon: 'code',
    description:
      'Core programming languages, query languages, and web standards used across my full-stack web and mobile projects.',
    skills: [
      'JavaScript',
      'TypeScript',
      'PHP',
      'Dart',
      'SQL',
      'HTML5',
      'CSS3',
    ],
    featuredSkills: ['TypeScript', 'JavaScript', 'PHP', 'Dart', 'SQL'],
  },
  {
    id: 'frontend-development',
    name: 'Frontend Development',
    shortName: 'Frontend',
    icon: 'layout',
    description:
      'Building responsive, accessible, and component-driven web user interfaces with modern TypeScript and React workflows.',
    skills: [
      'React.js',
      'Responsive Web Development',
      'Component-Based Development',
      'UI Implementation',
      'TypeScript Integration',
    ],
    featuredSkills: ['React.js', 'Responsive Web Development', 'TypeScript Integration'],
  },
  {
    id: 'backend-development',
    name: 'Backend Development',
    shortName: 'Backend',
    icon: 'server',
    description:
      'Designing server-side application logic, REST API endpoints, and authentication workflows using Node.js, Express.js, and Laravel.',
    skills: [
      'Node.js',
      'Express.js',
      'Laravel',
      'REST API Development',
      'API Integration',
      'Server-Side Development',
      'Authentication and Authorization',
    ],
    featuredSkills: ['Node.js', 'Express.js', 'Laravel', 'REST API Development'],
  },
  {
    id: 'mobile-development',
    name: 'Mobile Development',
    shortName: 'Mobile',
    icon: 'smartphone',
    description:
      'Developing cross-platform mobile applications with Flutter, Dart, and Firebase integration.',
    skills: [
      'Flutter',
      'Dart',
      'Firebase Integration',
      'Cross-Platform Development',
      'Mobile UI Development',
    ],
    featuredSkills: ['Flutter', 'Dart', 'Firebase Integration'],
  },
  {
    id: 'database-orm',
    name: 'Database Management',
    shortName: 'Databases',
    icon: 'database',
    description:
      'Structuring relational and cloud NoSQL data models, writing SQL queries, and managing application data persistence.',
    skills: [
      'MySQL',
      'Firebase Firestore',
      'Firebase',
      'Prisma ORM',
      'Database Design',
      'SQL Queries',
      'Data Management',
    ],
    featuredSkills: ['MySQL', 'Firebase Firestore', 'Prisma ORM', 'Database Design'],
  },
  {
    id: 'business-analytics',
    name: 'Business Analytics',
    shortName: 'Business Analytics',
    icon: 'chart',
    description:
      'Academic specialization in Business Analytics—transforming sales, inventory, and operational data into descriptive, predictive, and prescriptive insights.',
    highlightNote: 'BS Information Technology — Major in Business Analytics (Laguna University)',
    skills: [
      'Business Analytics',
      'Data Analysis',
      'Descriptive Analytics',
      'Predictive Analytics',
      'Prescriptive Analytics',
      'Business Intelligence',
      'Dashboard Development',
      'Sales Analytics',
      'Inventory Analytics',
      'Demand Forecasting',
      'Reporting and Data Visualization',
    ],
    featuredSkills: [
      'Business Analytics',
      'Dashboard Development',
      'Sales Analytics',
      'Inventory Analytics',
      'Demand Forecasting',
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity and Information Security',
    shortName: 'Cybersecurity',
    icon: 'shield',
    description:
      'Applying foundational security practices, access control, and secure development principles to protect applications and data.',
    highlightNote: '2nd Place Winner — Cybersecurity CCSLYMPICS 2026',
    skills: [
      'Cybersecurity Fundamentals',
      'Information Security',
      'Authentication and Authorization',
      'Access Control',
      'Database Security',
      'API Security Fundamentals',
      'Secure Application Development',
    ],
    featuredSkills: [
      'Cybersecurity Fundamentals',
      'Authentication and Authorization',
      'Secure Application Development',
    ],
  },
  {
    id: 'cloud-deployment',
    name: 'Cloud Services and Deployment',
    shortName: 'Cloud & Deployment',
    icon: 'cloud',
    description:
      'Configuring production environments, deploying cloud web applications and APIs, and working with foundational cloud services.',
    skills: [
      'AWS Fundamentals',
      'Firebase',
      'Firebase Authentication',
      'Firebase Hosting',
      'Render',
      'GitHub Pages',
      'Cloud Application Deployment',
      'Production Environment Configuration',
    ],
    featuredSkills: ['AWS Fundamentals', 'Firebase', 'Render', 'GitHub Pages'],
  },
  {
    id: 'dev-tools-platforms',
    name: 'Development Tools',
    shortName: 'Development Tools',
    icon: 'wrench',
    description:
      'Daily development environment, version control, CLI utilities, and cloud management consoles used to build and release applications.',
    skills: [
      'Visual Studio Code',
      'Git',
      'GitHub',
      'FlutterFire CLI',
      'Prisma CLI',
      'Render Dashboard',
      'Firebase Console',
      'Google Play Console',
      'Browser Developer Tools',
    ],
    featuredSkills: ['Visual Studio Code', 'Git', 'GitHub', 'Firebase Console'],
  },
  {
    id: 'api-payment-integrations',
    name: 'APIs and Integrations',
    shortName: 'APIs & Integrations',
    icon: 'plug',
    description:
      'Connecting frontend and mobile clients with REST APIs, PayMongo payment gateways, webhook pipelines, and Firebase authentication.',
    skills: [
      'REST APIs',
      'PayMongo Integration',
      'Payment Webhooks',
      'Firebase Authentication',
      'JSON Data Handling',
      'Third-Party API Integration',
    ],
    featuredSkills: ['REST APIs', 'PayMongo Integration', 'Payment Webhooks'],
  },
]

export const skillCategories: SkillCategory[] = allSkillCategories

export const corePreviewSkills: string[] = [
  'TypeScript',
  'JavaScript',
  'React.js',
  'PHP',
  'Laravel',
  'Node.js',
  'Express.js',
  'Flutter',
  'Dart',
  'MySQL',
  'Prisma ORM',
  'Firebase',
  'Tailwind CSS',
  'REST APIs',
  'Business Analytics',
  'Cybersecurity Fundamentals',
]

export const recommendations: Recommendation[] = [
  {
    id: '1',
    quote: 'Worked well in developing system features and improving the overall user experience of our project. Demonstrated strong willingness to learn modern technologies.',
    author: 'Capstone Teammate',
    role: 'Project Member',
    company: 'Laguna University',
  },
  {
    id: '2',
    quote: 'JM showed good problem-solving skills during project development and was able to adapt quickly to technical challenges.',
    author: 'Professor',
    role: 'IT Instructor',
    company: 'Laguna University',
  },
]

export const experience: Experience[] = [
  {
    id: '1',
    role: 'Capstone Developer - Point-of-Sale & Inventory Management System with Analytics',
    company: 'Laguna University',
    year: '2026-2027',
    summary: 'Developed a full-stack Point of Sale and Inventory Management System with analytics as a capstone project. Implemented sales tracking, inventory monitoring, reporting dashboards, and database-driven analytics to support business decision-making.',
  },
  {
    id: '2',
    role: 'Full-Stack Web Developer (Personal & Academic Projects)',
    company: 'Self-Directed Learning',
    year: '2021 - present',
    summary: 'Built multiple web applications using React, Flask, PHP, and MySQL. Focused on full-stack development, UI design, and API integration.',
  },
  {
    id: '3',
    role: 'Project Developer - Attendance Management System (Attendo)',
    company: 'Laguna University',
    year: '2024',
    summary: 'Developing core web systems, SEO pipelines, and digital operations infrastructure.',
  },
  {
    id: '4',
    role: 'BS Information Technology - Business Analytics',
    company: 'Laguna University',
    year: '2022 - 2027',
    summary: 'Studied modern computing, database systems, and Business Analytics.',
  },
  {
    id: '5',
    role: 'Hello World!',
    company: 'Wrote my first line of code',
    year: '2021',
    summary: 'Discovered programming and fell in love with code.',
  },
]

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'OpenGov Hackathon Champion',
    issuer: 'DICT',
    year: '2025',
    type: 'hackathon',
  },
  {
    id: '2',
    title: 'PH100 List of Brightest Minds',
    issuer: 'StellarPH',
    year: '2025',
    type: 'award',
  },
]
