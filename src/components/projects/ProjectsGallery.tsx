import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Eye, Images, Layers } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../../types'
import { getAssetUrl } from '../../lib/assets'
import { easeOut } from '../../lib/motion'
import { soundManager } from '../../lib/sounds'
import { ImageLightboxModal, type LightboxState } from './ImageLightboxModal'
import { ProjectModal } from './ProjectModal'

interface ProjectsGalleryProps {
  projects: Project[]
  columns?: 1 | 2
}

export function ProjectsGallery({ projects, columns = 2 }: ProjectsGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [loadedThumbnails, setLoadedThumbnails] = useState<Record<string, boolean>>({})

  const handleOpenLightbox = (project: Project, initialIndex = 0) => {
    soundManager.play('pop')
    setLightbox({
      images: project.images,
      initialIndex,
      title: project.name,
      category: `${project.category} · ${project.year}`,
    })
  }

  const handleOpenDetails = (project: Project) => {
    soundManager.play('pop')
    setSelectedProject(project)
  }

  const featuredProjects = projects.slice(0, 3)
  const additionalProjects = projects.slice(3)

  const renderProjectCard = (project: Project, index: number, isFeatured: boolean) => {
    const primaryImage = project.images[0] ? getAssetUrl(project.images[0]) : ''
    const liveHref = project.url || project.videoUrl
    const isThumbLoaded = loadedThumbnails[project.id]
    const isLogoCover =
      primaryImage.includes('lambac-icon') ||
      primaryImage.includes('makidesu-logo') ||
      primaryImage.includes('pcalley-logo')

    return (
      <motion.article
        key={project.id}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ delay: index * 0.04, duration: 0.4, ease: easeOut }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_8px_24px_-16px_rgba(10,10,10,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_20px_40px_-20px_rgba(10,10,10,0.3)] dark:border-white/10 dark:bg-[#141417] dark:shadow-none dark:hover:border-white/25"
      >
        {/* Clickable Project Screenshot Header */}
        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-gray-100 bg-gray-100 dark:border-white/10 dark:bg-[#1c1c21]">
          {!isThumbLoaded && (
            <div
              className="absolute inset-0 animate-pulse bg-gray-200/70 dark:bg-white/5"
              aria-hidden="true"
            />
          )}

          <button
            type="button"
            onClick={() => handleOpenLightbox(project, 0)}
            aria-label={`Preview ${project.name} screenshots`}
            className="group/img relative block h-full w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black dark:focus-visible:ring-white cursor-zoom-in"
          >
            <img
              src={primaryImage}
              alt={`${project.name} preview screenshot`}
              loading="lazy"
              decoding="async"
              onLoad={() =>
                setLoadedThumbnails((prev) => ({ ...prev, [project.id]: true }))
              }
              className={
                isLogoCover
                  ? 'h-full w-full bg-white object-contain p-4 transition-transform duration-500 ease-out group-hover/img:scale-105'
                  : 'h-full w-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-105'
              }
            />

            {/* Subtle gradient overlay */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-75 transition-opacity duration-300 group-hover/img:opacity-90" />

            {/* Top Badges: Year & Type */}
            <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white backdrop-blur-md">
                {project.typeLabel}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[9.5px] text-white/90 backdrop-blur-md">
                {project.year}
              </span>
            </div>

            {/* Bottom Bar on Image: Screenshot count & Zoom cue */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-md transition-transform duration-200 group-hover/img:scale-105">
                <Images className="h-3 w-3 text-white/80" />
                <span>
                  {project.images.length}{' '}
                  {project.images.length === 1 ? 'screenshot' : 'screenshots'}
                </span>
              </span>

              <span className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/15 px-2.5 py-1 font-mono text-[10px] font-medium text-white opacity-90 backdrop-blur-md transition-all duration-200 group-hover/img:bg-white group-hover/img:text-black">
                <span>Click to preview</span>
              </span>
            </div>
          </button>
        </div>

        {/* Mini Screenshot Strip (if multiple screenshots exist) */}
        {project.images.length > 1 && (
          <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50/70 px-4 py-2 dark:border-white/5 dark:bg-white/2">
            {project.images.slice(0, 5).map((img, imgIdx) => (
              <button
                key={`${project.id}-thumb-${imgIdx}`}
                type="button"
                onClick={() => handleOpenLightbox(project, imgIdx)}
                aria-label={`Open ${project.name} screenshot ${imgIdx + 1}`}
                className="group/mini relative h-8 w-12 shrink-0 overflow-hidden rounded-md border border-gray-200/80 transition-all hover:scale-105 hover:border-black dark:border-white/15 dark:hover:border-white cursor-zoom-in"
              >
                <img
                  src={getAssetUrl(img)}
                  alt={`${project.name} thumbnail ${imgIdx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
            {project.images.length > 5 && (
              <button
                type="button"
                onClick={() => handleOpenLightbox(project, 5)}
                aria-label={`View all ${project.images.length} screenshots for ${project.name}`}
                className="flex h-8 px-2 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white font-mono text-[10px] font-medium text-gray-600 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:border-white dark:hover:text-white cursor-pointer"
              >
                +{project.images.length - 5}
              </button>
            )}
          </div>
        )}

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5">
          {/* Category & Featured Badge */}
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              {project.category}
            </span>
            {isFeatured ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-white dark:bg-white dark:text-black">
                Featured #{index + 1}
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {project.status}
              </span>
            )}
          </div>

          {/* Title & Optional Full Title Subtitle */}
          <h3 className="mt-1.5 font-pixel text-[16px] leading-snug text-black dark:text-white">
            <button
              type="button"
              onClick={() => handleOpenDetails(project)}
              className="text-left hover:underline focus-visible:outline-none cursor-pointer"
            >
              {project.name}
            </button>
          </h3>
          {project.fullName && project.fullName !== project.name && (
            <p className="mt-0.5 font-mono text-[10.5px] font-medium text-gray-500 dark:text-gray-400 line-clamp-1">
              {project.fullName}
            </p>
          )}

          {/* Description */}
          <p className="mt-2 text-[13px] leading-relaxed text-gray-600 dark:text-gray-400 line-clamp-2">
            {project.description}
          </p>

          {/* Key Features Preview */}
          {project.features && project.features.length > 0 && (
            <ul className="mt-3.5 space-y-1.5 border-t border-gray-100 pt-3 dark:border-white/10">
              {project.features.slice(0, 2).map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-[11.5px] leading-snug text-gray-500 dark:text-gray-400"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gray-400 dark:bg-gray-500" />
                  <span className="line-clamp-1">{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Technology Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[10px] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              {liveHref && (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 font-mono text-[11px] font-medium text-gray-700 transition-colors hover:border-black hover:text-black dark:border-white/20 dark:text-gray-300 dark:hover:border-white dark:hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleOpenLightbox(project, 0)}
                aria-label={`Preview images for ${project.name}`}
                title="Preview screenshots"
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 font-mono text-[11px] text-gray-600 transition-colors hover:border-black hover:text-black dark:border-white/10 dark:text-gray-400 dark:hover:border-white dark:hover:text-white cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Preview</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenDetails(project)}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 font-mono text-[11px] text-gray-600 transition-colors hover:border-black hover:text-black dark:border-white/10 dark:text-gray-400 dark:hover:border-white dark:hover:text-white cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    )
  }

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 gap-5 sm:grid-cols-2'
      : 'grid grid-cols-1 gap-6'

  return (
    <>
      <div className="space-y-9">
        {/* Featured Projects Section (Top 3) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-2.5 dark:border-white/10">
            <h3 className="font-pixel text-[14px] text-black dark:text-white">
              Featured Projects
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
              Top {featuredProjects.length} Flagship Systems
            </span>
          </div>

          <div className={gridClass}>
            {featuredProjects.map((project, index) =>
              renderProjectCard(project, index, true),
            )}
          </div>
        </section>

        {/* Additional Projects Section */}
        {additionalProjects.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-2.5 dark:border-white/10">
              <h3 className="font-pixel text-[14px] text-black dark:text-white">
                Additional Projects
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                {additionalProjects.length} Web, Mobile &amp; Client Applications
              </span>
            </div>

            <div className={gridClass}>
              {additionalProjects.map((project, index) =>
                renderProjectCard(project, index + featuredProjects.length, false),
              )}
            </div>
          </section>
        )}
      </div>

      {/* Detailed Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Fullscreen Lightbox Modal */}
      <ImageLightboxModal
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
      />
    </>
  )
}
