import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Eye,
  GraduationCap,
  Images,
  Layers,
  Terminal,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Experience, ExperienceCategory, Project } from '../../types'
import { getAssetUrl } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { easeOut } from '../../lib/motion'
import { soundManager } from '../../lib/sounds'
import { ImageLightboxModal, type LightboxState } from '../projects/ImageLightboxModal'
import { ProjectModal } from '../projects/ProjectModal'

interface ExperienceHistoryShowcaseProps {
  experiences: Experience[]
  projects: Project[]
}

const CATEGORY_ORDER: ExperienceCategory[] = [
  'Freelance & Client Projects',
  'Academic Projects',
  'Independent Projects',
  'Education',
]

function getCategoryIcon(category?: ExperienceCategory) {
  switch (category) {
    case 'Freelance & Client Projects':
      return <Briefcase className="h-4 w-4" />
    case 'Academic Projects':
      return <Code2 className="h-4 w-4" />
    case 'Independent Projects':
      return <Terminal className="h-4 w-4" />
    case 'Education':
      return <GraduationCap className="h-4 w-4" />
    default:
      return <Briefcase className="h-4 w-4" />
  }
}

export function ExperienceHistoryShowcase({
  experiences,
  projects,
}: ExperienceHistoryShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const availableCategories = useMemo(() => {
    return CATEGORY_ORDER.filter((cat) =>
      experiences.some((exp) => (exp.category ?? 'Independent Projects') === cat),
    )
  }, [experiences])

  const groupedExperiences = useMemo(() => {
    const categoriesToRender =
      selectedCategory === 'All'
        ? availableCategories
        : availableCategories.filter((cat) => cat === selectedCategory)

    return categoriesToRender
      .map((cat) => ({
        category: cat,
        items: experiences.filter(
          (exp) => (exp.category ?? 'Independent Projects') === cat,
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [experiences, availableCategories, selectedCategory])

  const handleOpenProjectDetails = (project: Project) => {
    soundManager.play('pop')
    setSelectedProject(project)
  }

  const handleOpenLightbox = (project: Project, initialIndex = 0) => {
    soundManager.play('pop')
    setLightbox({
      images: project.images,
      initialIndex,
      title: project.name,
      category: `${project.category} · ${project.year}`,
    })
  }

  return (
    <>
      <div className="space-y-6">
        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-gray-200 bg-gray-50/70 p-2.5 dark:border-white/10 dark:bg-[#141418]"
          role="tablist"
          aria-label="Filter experience by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => {
              soundManager.play('click')
              setSelectedCategory('All')
            }}
            className={cn(
              'rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-all cursor-pointer',
              selectedCategory === 'All'
                ? 'bg-black font-medium text-white shadow-xs dark:bg-white dark:text-black'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:border-white/25 dark:hover:text-white',
            )}
          >
            All ({experiences.length})
          </button>

          {availableCategories.map((cat) => {
            const count = experiences.filter(
              (exp) => (exp.category ?? 'Independent Projects') === cat,
            ).length
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  soundManager.play('click')
                  setSelectedCategory(cat)
                }}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-all cursor-pointer',
                  isActive
                    ? 'bg-black font-medium text-white shadow-xs dark:bg-white dark:text-black'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:border-white/25 dark:hover:text-white',
                )}
              >
                <span>{cat}</span>
                <span className="opacity-60">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Categorized Timeline */}
        <div className="space-y-9">
          {groupedExperiences.map((group) => (
            <section key={group.category} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-2.5 dark:border-white/10">
                <div className="flex items-center gap-2 text-black dark:text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5">
                    {getCategoryIcon(group.category)}
                  </span>
                  <h3 className="font-pixel text-[14.5px]">{group.category}</h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                  {group.items.length} {group.items.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              {/* Timeline Cards */}
              <div className="relative space-y-5 pl-4 before:absolute before:bottom-4 before:left-1.5 before:top-4 before:w-px before:bg-gray-200 dark:before:bg-white/10 sm:pl-6">
                {group.items.map((exp, idx) => {
                  const connectedProject = exp.relatedProjectId
                    ? projects.find((p) => p.id === exp.relatedProjectId)
                    : undefined
                  const isFreelance = group.category === 'Freelance & Client Projects'

                  return (
                    <motion.article
                      key={exp.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-20px' }}
                      transition={{ delay: idx * 0.04, duration: 0.35, ease: easeOut }}
                      className={cn(
                        'relative rounded-2xl border bg-white p-5 shadow-[0_8px_24px_-16px_rgba(10,10,10,0.16)] transition-all dark:bg-[#141418] dark:shadow-none sm:p-6',
                        isFreelance
                          ? 'border-gray-900/25 dark:border-white/25'
                          : 'border-gray-200 dark:border-white/10',
                      )}
                    >
                      {/* Timeline Node Dot */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -left-[13px] top-6 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#111115] sm:-left-[21px]',
                          isFreelance
                            ? 'bg-black ring-2 ring-black/20 dark:bg-white dark:ring-white/25'
                            : 'bg-gray-400 dark:bg-gray-500',
                        )}
                      />

                      {/* Top Metadata Row: Employment Type Badges & Year */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider',
                              isFreelance
                                ? 'bg-black text-white dark:bg-white dark:text-black'
                                : 'border border-gray-200 bg-gray-100 text-gray-700 dark:border-white/15 dark:bg-white/10 dark:text-gray-200',
                            )}
                          >
                            {group.category}
                          </span>
                          {exp.employmentType?.map((type) => (
                            <span
                              key={type}
                              className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400"
                            >
                              {type}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[10px] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span>{exp.year}</span>
                        </span>
                      </div>

                      {/* Role, Project Title & Organization */}
                      <div className="mt-3">
                        <h4 className="font-pixel text-base leading-snug text-black dark:text-white sm:text-lg">
                          {exp.role}
                        </h4>
                        {exp.projectTitle && (
                          <p className="mt-1 font-mono text-xs font-semibold text-gray-800 dark:text-gray-200">
                            Project: {exp.projectTitle}
                          </p>
                        )}
                        <p className="mt-0.5 font-mono text-[11px] text-gray-500 dark:text-gray-400">
                          Organization: {exp.company}
                        </p>
                      </div>

                      {/* Description */}
                      {exp.summary && (
                        <p className="mt-3.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300 sm:text-[13.5px]">
                          {exp.summary}
                        </p>
                      )}

                      {/* Verified Responsibilities & Contributions */}
                      {exp.responsibilities && exp.responsibilities.length > 0 && (
                        <div className="mt-4 rounded-xl border border-gray-200/80 bg-gray-50/70 p-4 dark:border-white/10 dark:bg-white/3">
                          <h5 className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Responsibilities &amp; Contributions
                          </h5>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs leading-relaxed text-gray-700 dark:text-gray-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Verified Technology Stack */}
                      {exp.technologies && exp.technologies.length > 0 && (
                        <div className="mt-4">
                          <h5 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                            Verified Technology Stack
                          </h5>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[10.5px] text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Connected Project Showcase (Screenshots & Open Project Details Button) */}
                      {connectedProject && (
                        <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50/80 p-4 dark:border-white/10 dark:bg-white/3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-gray-400">
                                Connected Portfolio Project
                              </span>
                              <h5 className="font-pixel text-sm text-black dark:text-white">
                                {connectedProject.fullName ?? connectedProject.name}
                              </h5>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {connectedProject.url && (
                                <a
                                  href={connectedProject.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-gray-700 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-white dark:hover:text-white"
                                >
                                  <span>Live Demo</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}

                              {connectedProject.github && (
                                <a
                                  href={connectedProject.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-gray-700 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-white dark:hover:text-white"
                                >
                                  <Code2 className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              )}

                              <button
                                type="button"
                                onClick={() => handleOpenLightbox(connectedProject, 0)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-gray-700 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-white dark:hover:text-white cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Preview Screenshots ({connectedProject.images.length})</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleOpenProjectDetails(connectedProject)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 cursor-pointer"
                              >
                                <Layers className="h-3.5 w-3.5" />
                                <span>View Project Details</span>
                              </button>
                            </div>
                          </div>

                          {/* Clickable Project Screenshot Strip */}
                          {connectedProject.images.length > 0 && (
                            <div className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-1">
                              {connectedProject.images.slice(0, 6).map((img, imgIdx) => (
                                <button
                                  key={`${connectedProject.id}-exp-img-${imgIdx}`}
                                  type="button"
                                  onClick={() => handleOpenLightbox(connectedProject, imgIdx)}
                                  aria-label={`Inspect ${connectedProject.name} screenshot ${imgIdx + 1}`}
                                  className="group/thumb relative h-14 w-22 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:scale-105 hover:border-black dark:border-white/15 dark:bg-black/40 dark:hover:border-white cursor-zoom-in"
                                >
                                  <img
                                    src={getAssetUrl(img)}
                                    alt={`${connectedProject.name} screenshot ${imgIdx + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    className={
                                      img.includes('logo') || img.includes('icon')
                                        ? 'h-full w-full bg-white object-contain p-1'
                                        : 'h-full w-full object-cover'
                                    }
                                  />
                                </button>
                              ))}

                              {connectedProject.images.length > 6 && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenLightbox(connectedProject, 6)}
                                  className="flex h-14 px-3 shrink-0 items-center justify-center gap-1 rounded-lg border border-gray-200 bg-white font-mono text-[10.5px] font-medium text-gray-600 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:border-white dark:hover:text-white cursor-pointer"
                                >
                                  <Images className="h-3.5 w-3.5" />
                                  <span>+{connectedProject.images.length - 6} more</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.article>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Connected Project Details Modal (Nested above Experience Modal) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Connected Project Lightbox Preview (Nested above Experience Modal) */}
      <ImageLightboxModal
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
      />
    </>
  )
}
