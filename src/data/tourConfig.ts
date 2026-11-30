export type TourSectionId =
  | 'hero'
  | 'about'
  | 'projects'
  | 'experience'
  | 'stack'
  | 'certifications'
  | 'achievements'
  | 'contact'

export type TourModalContextId =
  | 'projects'
  | 'stack'
  | 'certificates'
  | 'experience'

export type TourContextKey =
  | TourSectionId
  | `modal:${TourModalContextId}`

export type TourActionType =
  | 'open-projects-modal'
  | 'open-experience-modal'
  | 'open-stack-modal'
  | 'open-certificates-modal'
  | 'open-achievements-modal'
  | 'open-contact-modal'

export interface TourSectionConfig {
  id: TourSectionId
  stepNumber: string
  shortLabel: string
  header: string
  message: string
  /** DOM selector(s) observed for this section */
  selector: string
  /** Target vertical viewport ratio (0..1) for smooth cursor stationing on desktop */
  viewportYRatio: number
  /** Target horizontal offset from right edge of content column on desktop */
  desktopOffsetFactor: number
  actionLabel?: string
  actionType?: TourActionType
}

export interface TourModalConfig {
  modalId: TourModalContextId
  shortLabel: string
  header: string
  message: string
}

/**
 * Centralized section-to-message configuration for the Adaptive Cursor & Speech-Bubble Portfolio Tour.
 * Ordered to match the actual top-to-bottom DOM structure of DashboardLayout.
 */
export const TOUR_SECTIONS: TourSectionConfig[] = [
  {
    id: 'hero',
    stepNumber: '01',
    shortLabel: 'Introduction',
    header: 'JHON MICHAEL',
    message:
      "Hi! I'm Jhon Michael. Welcome to my portfolio! I'm an IT student specializing in Business Analytics, a developer passionate about building digital solutions, and a Cybersecurity competition second-place winner. Let me show you what I do!",
    selector: '[data-tour-section="hero"]',
    viewportYRatio: 0.24,
    desktopOffsetFactor: 0.0,
  },
  {
    id: 'about',
    stepNumber: '02',
    shortLabel: 'About',
    header: 'JHON MICHAEL',
    message:
      "Here's a little more about me! I'm passionate about technology, software development, and business analytics. I enjoy turning ideas into functional applications and finding practical solutions to real-world problems.",
    selector: '[data-tour-section="about"]',
    viewportYRatio: 0.34,
    desktopOffsetFactor: 0.25,
  },
  {
    id: 'projects',
    stepNumber: '03',
    shortLabel: 'Projects',
    header: 'JHON MICHAEL',
    message:
      "Welcome to my project showcase! Here you'll find applications I've developed, including MAKI DESU, Lambac Coffee Roastery, and Pcalley, along with my other software and analytics projects.",
    selector: '[data-tour-section="projects"]',
    viewportYRatio: 0.44,
    desktopOffsetFactor: 0.5,
    actionLabel: 'Explore Projects',
    actionType: 'open-projects-modal',
  },
  {
    id: 'experience',
    stepNumber: '04',
    shortLabel: 'Experience',
    header: 'JHON MICHAEL',
    message:
      "Let's explore my development journey! I've worked on application development projects, including freelance client work, where I've gained experience turning requirements into functional software solutions.",
    selector: '[data-tour-section="experience"]',
    viewportYRatio: 0.50,
    desktopOffsetFactor: 0.3,
    actionLabel: 'Explore Experience',
    actionType: 'open-experience-modal',
  },
  {
    id: 'stack',
    stepNumber: '05',
    shortLabel: 'Technical Stack',
    header: 'JHON MICHAEL',
    message:
      'Want to know what technologies I work with? Explore my technical stack, covering programming languages, frontend and backend development, mobile applications, databases, Business Analytics, Cybersecurity, and development tools.',
    selector: '[data-tour-section="stack"]',
    viewportYRatio: 0.56,
    desktopOffsetFactor: 0.6,
    actionLabel: 'Explore My Stack',
    actionType: 'open-stack-modal',
  },
  {
    id: 'certifications',
    stepNumber: '06',
    shortLabel: 'Certifications',
    header: 'JHON MICHAEL',
    message:
      "I'm always learning and improving my skills. Here you can explore my completed courses and certificates from educational institutions and technology providers.",
    selector: '[data-tour-section="certifications"]',
    viewportYRatio: 0.60,
    desktopOffsetFactor: 0.35,
    actionLabel: 'View My Certificates',
    actionType: 'open-certificates-modal',
  },
  {
    id: 'achievements',
    stepNumber: '07',
    shortLabel: 'Achievements',
    header: 'JHON MICHAEL',
    message:
      "Here's a look at some of my academic and technical achievements, including my second-place finish in the CCSLYMPICS 2026 Cybersecurity Competition.",
    selector: '[data-tour-section="achievements"]',
    viewportYRatio: 0.64,
    desktopOffsetFactor: 0.5,
    actionLabel: 'View Achievements',
    actionType: 'open-achievements-modal',
  },
  {
    id: 'contact',
    stepNumber: '08',
    shortLabel: 'Contact',
    header: 'JHON MICHAEL',
    message:
      "Thanks for exploring my portfolio! Have a project, internship opportunity, or something interesting in mind? I'd be happy to connect. Let's get in touch!",
    selector: '[data-tour-section="contact"]',
    viewportYRatio: 0.68,
    desktopOffsetFactor: 0.2,
    actionLabel: 'Contact Me',
    actionType: 'open-contact-modal',
  },
]

export const TOUR_MODALS: Record<TourModalContextId, TourModalConfig> = {
  projects: {
    modalId: 'projects',
    shortLabel: 'Projects Modal',
    header: 'JHON MICHAEL',
    message:
      "Let's take a closer look at my applications and development work! Click any project card to inspect full case study details or preview high-resolution screenshots.",
  },
  stack: {
    modalId: 'stack',
    shortLabel: 'Technical Stack Modal',
    header: 'JHON MICHAEL',
    message:
      'These are the technologies and tools I use across my projects! Filter by category or search for a specific language, framework, database, or analytics discipline.',
  },
  certificates: {
    modalId: 'certificates',
    shortLabel: 'Certifications Modal',
    header: 'JHON MICHAEL',
    message:
      "Here are the courses and credentials I've completed! Click any certificate card to inspect the full credential details or open a zoomable preview.",
  },
  experience: {
    modalId: 'experience',
    shortLabel: 'Experience Modal',
    header: 'JHON MICHAEL',
    message:
      "Here's a more detailed look at my development journey and client projects, including my freelance work on Pcalley, my academic capstone systems, and my BSIT Business Analytics education!",
  },
}

export const HASH_TO_TOUR_SECTION: Record<string, TourSectionId> = {
  top: 'hero',
  hero: 'hero',
  blog: 'about',
  about: 'about',
  projects: 'projects',
  experience: 'experience',
  stack: 'stack',
  certifications: 'certifications',
  certificates: 'certifications',
  testimonials: 'achievements',
  recommendations: 'achievements',
  affiliations: 'achievements',
  achievements: 'achievements',
  github: 'contact',
  contact: 'contact',
}
