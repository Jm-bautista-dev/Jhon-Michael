import { useState } from 'react'
import { soundManager } from '../../lib/sounds'
import { getAssetUrl } from '../../lib/assets'
import { allProjects } from '../../data/projects'
import type { Project } from '../../types'
import { ImageLightboxModal, type LightboxState } from './ImageLightboxModal'
import { ProjectModal } from './ProjectModal'

interface DeckProject {
  id: string
  projectDataId?: string
  title: string
  badge: string
  tags: string[]
  icon: string
  description: string
  liveUrl?: string
  githubUrl?: string
}

const DECK_PROJECTS: DeckProject[] = [
  {
    id: 'maki-desu',
    projectDataId: '5',
    title: 'Maki Desu – POS & Inventory',
    badge: '#1 POS & Analytics System',
    tags: ['Full-Stack', 'MySQL'],
    icon: '/projects/makidesu-logo.jpg',
    description:
      'An offline & cloud-ready POS & inventory management system with real-time stock tracking and business analytics.',
    liveUrl: 'https://makidesuoperation.site/',
    githubUrl: 'https://github.com/Jm-bautista-dev/Updated-Capstone-Project',
  },
  {
    id: 'lambac-coffee',
    projectDataId: 'lambac-coffee',
    title: 'Lambac Coffee Roastery',
    badge: '#1 Mobile Ordering System',
    tags: ['Flutter', 'PayMongo'],
    icon: '/projects/lambac-icon.jpg',
    description:
      'An integrated coffee shop mobile ordering and customer communication system featuring product browsing, pickup ordering, payment integration, and business management capabilities.',
    liveUrl: 'https://play.google.com/apps/testing/com.lambac.coffeeroastery',
    githubUrl: 'https://github.com/Jm-bautista-dev/LambacApp',
  },
  {
    id: 'pcalley',
    projectDataId: 'pcalley',
    title: 'Pcalley – Retail POS & Analytics',
    badge: '#1 Prescriptive Analytics POS',
    tags: ['Next.js', 'Node.js'],
    icon: '/projects/pcalley-logo.jpg',
    description:
      'Multi-branch computer hardware POS, inventory control, financial telemetry, and prescriptive business analytics in one integrated system.',
    liveUrl: 'https://pcalley.shop/',
    githubUrl: 'https://github.com/Jm-bautista-dev/Pc-Alley-Management-System',
  },
]

interface ProjectDeckProps {
  onNavigateToProjects?: () => void
}

export function ProjectDeck({ onNavigateToProjects }: ProjectDeckProps) {
  // centerIndex stores which project index is currently in the center
  const [centerIdx, setCenterIdx] = useState(0)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleCardClick = (targetIdx: number) => {
    if (targetIdx === centerIdx) {
      const proj = DECK_PROJECTS[targetIdx]
      const matched = proj.projectDataId
        ? allProjects.find((p) => p.id === proj.projectDataId)
        : undefined
      if (matched) {
        soundManager.play('pop')
        setSelectedProject(matched)
      }
      return
    }
    soundManager.play('pop')
    setCenterIdx(targetIdx)
  }

  const handleOpenDetails = (e: React.MouseEvent, proj: DeckProject) => {
    e.stopPropagation()
    const matched = proj.projectDataId
      ? allProjects.find((p) => p.id === proj.projectDataId)
      : undefined
    if (matched) {
      soundManager.play('pop')
      setSelectedProject(matched)
    }
  }

  const handlePreviewImage = (e: React.MouseEvent, proj: DeckProject) => {
    e.stopPropagation()
    soundManager.play('pop')
    const matched = proj.projectDataId
      ? allProjects.find((p) => p.id === proj.projectDataId)
      : undefined
    setLightbox({
      images: matched ? matched.images : [getAssetUrl(proj.icon)],
      initialIndex: 0,
      title: matched ? matched.name : proj.title,
      category: matched ? `${matched.category} · ${matched.year}` : proj.badge,
    })
  }

  // Calculate card slot class: center, left, or right
  const getSlotClass = (idx: number) => {
    if (idx === centerIdx) return 'is-center'
    const leftIdx = (centerIdx - 1 + DECK_PROJECTS.length) % DECK_PROJECTS.length
    if (idx === leftIdx) return 'is-left'
    return 'is-right'
  }

  return (
    <>
      <div className="deck" data-deck>
        {DECK_PROJECTS.map((proj, idx) => {
          const slot = getSlotClass(idx)
          return (
            <article
              key={proj.id}
              className={`deck-card ${slot} rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#151518]`}
              role="button"
              tabIndex={0}
              aria-label={`Show ${proj.title}`}
              onClick={() => handleCardClick(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleCardClick(idx)
                }
              }}
            >
              {/* Laurel Wreath Badge */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white dark:bg-white dark:text-black">
                  <svg viewBox="0 0 13 22" fill="currentColor" aria-hidden="true" className="h-3.75 w-auto shrink-0">
                    <path d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z" transform="translate(8 5) rotate(46)" />
                    <path d="M0 -4.3C2.3 -2.8 2.3 2.8 0 4.3C-2.3 2.8 -2.3 -2.8 0 -4.3Z" transform="translate(4.6 11) rotate(14)" />
                    <path d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z" transform="translate(8 17) rotate(-30)" />
                  </svg>
                  {proj.badge}
                  <span className="inline-flex -scale-x-100">
                    <svg viewBox="0 0 13 22" fill="currentColor" aria-hidden="true" className="h-3.75 w-auto shrink-0">
                      <path d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z" transform="translate(8 5) rotate(46)" />
                      <path d="M0 -4.3C2.3 -2.8 2.3 2.8 0 4.3C-2.3 2.8 -2.3 -2.8 0 -4.3Z" transform="translate(4.6 11) rotate(14)" />
                      <path d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z" transform="translate(8 17) rotate(-30)" />
                    </svg>
                  </span>
                </span>
                {proj.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-gray-300 dark:border-white/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* App Icon + Title */}
              <div className="mt-4 flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={(e) => handlePreviewImage(e, proj)}
                  aria-label={`Preview ${proj.title} screenshot`}
                  title="Click to preview screenshot"
                  className="group/icon relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gray-200 shadow-sm transition-transform hover:scale-105 dark:border-white/10 cursor-zoom-in"
                >
                  <img
                    src={getAssetUrl(proj.icon)}
                    alt={`${proj.title} thumbnail`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
                <h3 className="font-pixel text-base leading-tight text-black dark:text-white truncate">
                  {proj.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-3 text-[13px] leading-relaxed text-gray-600 dark:text-gray-400 line-clamp-2">
                {proj.description}
              </p>

              {/* Buttons */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-black px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors"
                    >
                      <span>Live Demo</span>
                      <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                        <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-white/20 px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-gray-700 dark:text-gray-300 hover:border-black dark:hover:border-white transition-colors"
                    >
                      <span>Code ↗</span>
                    </a>
                  )}
                  {proj.projectDataId && (
                    <button
                      type="button"
                      onClick={(e) => handleOpenDetails(e, proj)}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-gray-700 hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:border-white dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Details</span>
                    </button>
                  )}
                </div>

                {onNavigateToProjects && slot === 'is-center' && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onNavigateToProjects()
                    }}
                    aria-label="Open all projects modal"
                    className="group/btn inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white cursor-pointer"
                  >
                    <span>All</span>
                    <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5">→</span>
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ImageLightboxModal lightbox={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}
