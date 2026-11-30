export interface Profile {
  name: string
  title: string
  location: string
  tagline: string
  avatar: string
  status: 'available' | 'busy' | 'open'
  statusLabel: string
  highlightBadge: string
  bio: string[]
  stats: { label: string; value: string }[]
  socials: { label: string; href: string; icon: string }[]
  cvUrl: string
  email: string
  calendlyUrl: string
}

export interface SkillItem {
  name: string
  featured?: boolean
}

export interface SkillCategory {
  id?: string
  name: string
  shortName?: string
  description?: string
  icon?: string
  highlightNote?: string
  skills: string[]
  featuredSkills?: string[]
}

export type ProjectStatus = 'completed' | 'in-progress' | 'archived'

export interface RepoLanguage {
  name: string
  percent: number
  color: string
}

export interface ProjectRepoStats {
  commits: number
  stars: number
  languages: RepoLanguage[]
}

export interface Project {
  id: string
  name: string
  fullName?: string
  description: string
  longDescription: string
  problemStatement?: string
  objectives?: string[]
  teacherFeatures?: string[]
  studentFeatures?: string[]
  contributions?: string[]
  displayUrl: string
  url?: string
  github?: string
  videoUrl?: string
  tags: string[]
  status: ProjectStatus
  category: string
  typeLabel: string
  year: string
  tagline: string
  images: string[]
  features: string[]
  repoStats?: ProjectRepoStats
}

export interface Certification {
  id: string
  title: string
  issuer: string
  platform?: string
  year: string
  date: string
  category: string
  summary: string
  skills: string[]
  credentialId?: string
  verifyUrl?: string
  issuerBadge?: 'aws' | 'ibm' | 'rutgers' | 'lu' | 'ynform'
  /** PDF filename in public/certificates/ or full path e.g. /certificates/file.pdf */
  pdf?: string
  /** Optional PNG/JPG/SVG preview; falls back to inline PDF viewer */
  image?: string
}

export interface Recommendation {
  id: string
  quote: string
  author: string
  initials?: string
  role: string
  company?: string
}

export type ExperienceCategory =
  | 'Freelance & Client Projects'
  | 'Academic Projects'
  | 'Independent Projects'
  | 'Education'

export interface Experience {
  id: string
  role: string
  projectTitle?: string
  company: string
  year: string
  category?: ExperienceCategory
  employmentType?: string[]
  summary?: string
  responsibilities?: string[]
  technologies?: string[]
  relatedProjectId?: string
}

export interface Achievement {
  id: string
  title: string
  issuer: string
  year: string
  type: 'certification' | 'award' | 'hackathon'
}
