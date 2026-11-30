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
      'Core programming languages, query languages, and web standards used to build structured, reliable applications.',
    skills: [
      'JavaScript',
      'TypeScript',
      'PHP',
      'Dart',
      'SQL',
      'HTML5',
      'CSS3',
    ],
    featuredSkills: ['TypeScript', 'JavaScript', 'PHP', 'SQL', 'Dart'],
  },
  {
    id: 'frontend-development',
    name: 'Frontend Development',
    shortName: 'Frontend',
    icon: 'layout',
    description:
      'Building responsive, accessible, and component-driven user interfaces with modern web frameworks and styling workflows.',
    skills: [
      'React.js',
      'Responsive Web Development',
      'Component-Based Development',
      'UI Implementation',
      'Modern JavaScript',
      'TypeScript Integration',
      'User Interface Development',
      'Tailwind CSS',
      'Next.js',
      'Framer Motion',
    ],
    featuredSkills: ['React.js', 'Tailwind CSS', 'Next.js', 'Responsive Web Development'],
  },
  {
    id: 'backend-development',
    name: 'Backend Development and Frameworks',
    shortName: 'Backend',
    icon: 'server',
    description:
      'Designing server-side application logic, MVC and API architectures, and secure user authentication workflows.',
    skills: [
      'Node.js',
      'Express.js',
      'Laravel',
      'PHP Backend Development',
      'REST API Development',
      'API Integration',
      'Server-Side Application Logic',
      'Authentication and Authorization',
    ],
    featuredSkills: ['Laravel', 'Node.js', 'Express.js', 'REST API Development'],
  },
  {
    id: 'mobile-development',
    name: 'Mobile Application Development',
    shortName: 'Mobile',
    icon: 'smartphone',
    description:
      'Developing cross-platform mobile experiences with reactive UI components, cloud backend services, and state management.',
    skills: [
      'Flutter',
      'Dart',
      'Cross-Platform Mobile Development',
      'Firebase Integration',
      'Mobile UI Development',
      'Application State Management',
    ],
    featuredSkills: ['Flutter', 'Dart', 'Cross-Platform Mobile Development'],
  },
  {
    id: 'database-orm',
    name: 'Database Management and ORM',
    shortName: 'Database & ORM',
    icon: 'database',
    description:
      'Structuring relational and NoSQL data models, optimizing queries, and maintaining data integrity across systems.',
    skills: [
      'MySQL',
      'Firebase Firestore',
      'Firebase',
      'Prisma ORM',
      'Database Design',
      'Database Relationships',
      'SQL Queries',
      'Data Management',
    ],
    featuredSkills: ['MySQL', 'Prisma ORM', 'Firebase Firestore', 'Database Design'],
  },
  {
    id: 'business-analytics',
    name: 'Business Analytics and Data Analysis',
    shortName: 'Business Analytics',
    icon: 'chart',
    description:
      'Academic specialization in Business Analytics—transforming operational, sales, and inventory data into actionable insights and forecasts.',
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
      'Data Interpretation',
      'Reporting and Visualization',
      'Business Process Analysis',
      'Demand Forecasting',
    ],
    featuredSkills: [
      'Business Analytics',
      'Dashboard Development',
      'Sales Analytics',
      'Demand Forecasting',
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity and Information Security',
    shortName: 'Cybersecurity',
    icon: 'shield',
    description:
      'Applying foundational security practices, access control, and secure development principles to protect web applications and data.',
    highlightNote: '2nd Place Winner — Cybersecurity CCSLYMPICS 2026',
    skills: [
      'Cybersecurity Fundamentals',
      'Information Security',
      'Authentication and Authorization',
      'Access Control',
      'Database Security',
      'API Security Fundamentals',
      'Secure Application Development',
      'Web Application Security Fundamentals',
      'Security Awareness',
    ],
    featuredSkills: [
      'Cybersecurity Fundamentals',
      'Secure Application Development',
      'Authentication and Authorization',
    ],
  },
  {
    id: 'cloud-deployment',
    name: 'Cloud Services and Deployment',
    shortName: 'Cloud & Deployment',
    icon: 'cloud',
    description:
      'Configuring production environments, hosting full-stack web apps and APIs, and working with foundational cloud infrastructure.',
    skills: [
      'Amazon Web Services (AWS) Fundamentals',
      'Firebase',
      'Firebase Authentication',
      'Firebase Hosting',
      'Render',
      'GitHub Pages',
      'Cloud-Based Application Deployment',
      'Production Environment Configuration',
      'API Hosting and Deployment',
    ],
    featuredSkills: [
      'Amazon Web Services (AWS) Fundamentals',
      'Firebase',
      'Render',
      'GitHub Pages',
    ],
  },
  {
    id: 'dev-tools-platforms',
    name: 'Development Tools and Platforms',
    shortName: 'Tools & Platforms',
    icon: 'wrench',
    description:
      'Daily development environment, version control, CLI utilities, and platform consoles used to build, test, and ship software.',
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
    featuredSkills: ['Visual Studio Code', 'Git', 'GitHub'],
  },
  {
    id: 'api-payment-integrations',
    name: 'API, Payment and Third-Party Integrations',
    shortName: 'APIs & Integrations',
    icon: 'plug',
    description:
      'Connecting frontend interfaces with backend services, payment gateways, webhook pipelines, and external third-party APIs.',
    skills: [
      'REST APIs',
      'PayMongo API Integration',
      'Payment Webhooks',
      'Firebase Authentication',
      'Third-Party API Integration',
      'Backend-to-Frontend Integration',
      'JSON Data Handling',
    ],
    featuredSkills: ['REST APIs', 'PayMongo API Integration', 'Payment Webhooks'],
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
