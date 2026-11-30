import { motion } from 'framer-motion'
import {
  Calendar,
  ExternalLink,
  Eye,
  Hash,
  ShieldCheck,
  ZoomIn,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Certification } from '../../types'
import { getAssetUrl } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { easeOut } from '../../lib/motion'
import { soundManager } from '../../lib/sounds'
import { CertificationModal } from './CertificationModal'

interface CertificationsGalleryProps {
  certifications: Certification[]
  hideHeader?: boolean
}

function IssuerLogoBadge({ badge }: { badge?: Certification['issuerBadge'] }) {
  switch (badge) {
    case 'aws':
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-amber-500/30 bg-[#232f3e] px-2 font-mono text-[10px] font-bold tracking-wider text-[#ff9900]">
          AWS
        </span>
      )
    case 'ibm':
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-blue-500/30 bg-[#0530ad] px-2 font-mono text-[10px] font-bold tracking-widest text-white">
          IBM
        </span>
      )
    case 'rutgers':
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-red-500/30 bg-[#cc0033] px-2 font-serif text-[10px] font-bold tracking-wider text-white">
          RUTGERS
        </span>
      )
    case 'lu':
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-emerald-600/30 bg-emerald-900 px-2 font-mono text-[10px] font-bold tracking-wider text-emerald-100">
          LU · CCS
        </span>
      )
    case 'ynform':
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-indigo-500/30 bg-indigo-950 px-2 font-mono text-[10px] font-bold tracking-wider text-indigo-200">
          YNFORM · EU
        </span>
      )
    default:
      return (
        <span className="inline-flex h-7 items-center rounded-md border border-gray-300 bg-gray-100 px-2 font-mono text-[10px] font-semibold text-gray-700 dark:border-white/15 dark:bg-white/10 dark:text-gray-200">
          CERT
        </span>
      )
  }
}

function CertificateCardThumbnail({ cert }: { cert: Certification }) {
  if (cert.image) {
    return (
      <img
        src={getAssetUrl(cert.image)}
        alt={`${cert.title} — ${cert.issuer} certificate preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain bg-[#f8fafc] p-1.5 transition-transform duration-500 ease-out group-hover/thumb:scale-[1.03]"
      />
    )
  }

  const accentBar =
    cert.issuerBadge === 'aws'
      ? 'bg-[#ff9900]'
      : cert.issuerBadge === 'ibm'
        ? 'bg-[#0530ad]'
        : cert.issuerBadge === 'rutgers'
          ? 'bg-[#cc0033]'
          : 'bg-emerald-700'

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#fafaf9] p-3.5 text-left text-[#0f172a] transition-transform duration-500 ease-out group-hover/thumb:scale-[1.02]">
      {/* Certificate Inner Frame */}
      <div className="pointer-events-none absolute inset-2 rounded border border-slate-300/90" />
      <div className={cn('relative z-10 h-1 w-12 rounded-full', accentBar)} />

      {/* Top Row: Issuer & Ribbon */}
      <div className="relative z-10 flex items-start justify-between gap-2 px-1.5 pt-0.5">
        <div className="min-w-0">
          <p className="truncate font-mono text-[8.5px] font-bold uppercase tracking-widest text-slate-500">
            {cert.issuer}
          </p>
          <p className="font-serif text-[8px] italic text-slate-400">
            {cert.platform ? `Offered through ${cert.platform}` : 'Certificate of Participation'}
          </p>
        </div>
        <span className="shrink-0 rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[7.5px] font-semibold uppercase tracking-wider text-slate-600 shadow-2xs">
          {cert.year}
        </span>
      </div>

      {/* Center Content: Recipient & Title */}
      <div className="relative z-10 my-auto px-1.5 py-1">
        <p className="font-mono text-[7.5px] uppercase tracking-wider text-slate-400">
          Awarded to
        </p>
        <p className="font-serif text-[12px] font-bold leading-tight text-slate-900">
          Jhon Michael Bautista
        </p>
        <p className="mt-1 line-clamp-2 font-sans text-[10.5px] font-semibold leading-snug text-slate-800">
          {cert.title}
        </p>
      </div>

      {/* Bottom Row: Date & Credential ID */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-slate-200/90 px-1.5 pt-1.5 font-mono text-[7.5px] text-slate-500">
        <span className="truncate">{cert.date}</span>
        {cert.credentialId && (
          <span className="truncate font-semibold text-slate-700">
            ID: {cert.credentialId}
          </span>
        )}
      </div>
    </div>
  )
}

function getShortCategoryLabel(category: string): string {
  switch (category) {
    case 'Information Technology and Cloud Computing':
      return 'IT & Cloud Computing'
    case 'Business Analytics and Management':
      return 'Business & Analytics'
    case 'Cybersecurity':
      return 'Cybersecurity'
    case 'Programming and Software Development':
      return 'Software & DevOps'
    case 'Other Professional Development':
      return 'Professional Development'
    default:
      return category
  }
}

export function CertificationsGallery({ certifications, hideHeader = false }: CertificationsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [activeCertification, setActiveCertification] = useState<Certification | null>(null)

  const categories = useMemo(() => {
    const unique: string[] = []
    for (const c of certifications) {
      if (!unique.includes(c.category)) {
        unique.push(c.category)
      }
    }
    return unique
  }, [certifications])

  const filteredCertifications = useMemo(() => {
    if (selectedCategory === 'All') return certifications
    return certifications.filter((c) => c.category === selectedCategory)
  }, [certifications, selectedCategory])

  const groupedCategories = useMemo(() => {
    const groups: { category: string; items: Certification[] }[] = []
    for (const cat of categories) {
      const items = filteredCertifications.filter((c) => c.category === cat)
      if (items.length > 0) {
        groups.push({ category: cat, items })
      }
    }
    return groups
  }, [categories, filteredCertifications])

  const handleOpenPreview = (cert: Certification) => {
    soundManager.play('pop')
    setActiveCertification(cert)
  }

  return (
    <>
      <div className="space-y-6">
        {/* Section Header */}
        {!hideHeader && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-pixel text-xl tracking-tight text-black dark:text-white sm:text-2xl">
                Certifications
              </h2>
              <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                {certifications.length} verified credentials
              </span>
            </div>

            <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">
              Professional learning, industry-recognized credentials, and continuous development across
              technology, analytics, and business.
            </p>
          </div>
        )}

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-gray-200 bg-gray-50/70 p-2.5 dark:border-white/10 dark:bg-[#141418]"
          role="tablist"
          aria-label="Filter certificates by category"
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
            All ({certifications.length})
          </button>

          {categories.map((cat) => {
            const count = certifications.filter((c) => c.category === cat).length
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
                  'rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-all cursor-pointer',
                  isActive
                    ? 'bg-black font-medium text-white shadow-xs dark:bg-white dark:text-black'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:border-white/25 dark:hover:text-white',
                )}
              >
                {getShortCategoryLabel(cat)} ({count})
              </button>
            )
          })}
        </div>

        {/* Categorized Certificate Gallery */}
        <div className="space-y-9">
          {groupedCategories.map((group) => (
            <div key={group.category} className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-2.5 dark:border-white/10">
                <h3 className="font-pixel text-[14px] text-black dark:text-white">
                  {group.category}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                  {group.items.length} {group.items.length === 1 ? 'certificate' : 'certificates'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {group.items.map((cert, index) => (
                  <motion.article
                    key={cert.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ delay: index * 0.04, duration: 0.35, ease: easeOut }}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_8px_24px_-16px_rgba(10,10,10,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_18px_36px_-18px_rgba(10,10,10,0.28)] dark:border-white/10 dark:bg-[#141418] dark:shadow-none dark:hover:border-white/25"
                  >
                    {/* Clickable Certificate Thumbnail Header */}
                    <button
                      type="button"
                      onClick={() => handleOpenPreview(cert)}
                      aria-label={`Inspect ${cert.title} certificate in full resolution`}
                      className="group/thumb relative aspect-16/11 w-full overflow-hidden border-b border-gray-200 bg-gray-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black dark:border-white/10 dark:bg-[#1c1c22] dark:focus-visible:ring-white cursor-zoom-in"
                    >
                      <CertificateCardThumbnail cert={cert} />

                      {/* Subtle Hover Overlay */}
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-linear-to-t from-black/65 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover/thumb:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>Click to preview certificate</span>
                        </span>
                      </div>
                    </button>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      {/* Provider Badge & Category Label */}
                      <div className="flex items-center justify-between gap-2">
                        <IssuerLogoBadge badge={cert.issuerBadge} />
                        <span className="truncate font-mono text-[9.5px] uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          {getShortCategoryLabel(cert.category)}
                        </span>
                      </div>

                      {/* Full Certificate Title */}
                      <h4 className="mt-3 font-pixel text-[14.5px] leading-snug text-black dark:text-white">
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(cert)}
                          className="text-left hover:underline focus-visible:outline-none cursor-pointer"
                        >
                          {cert.title}
                        </button>
                      </h4>

                      {/* Issuing Organization & Platform */}
                      <p className="mt-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                        {cert.issuer}
                        {cert.platform && (
                          <span className="font-normal text-gray-500 dark:text-gray-400">
                            {' '}
                            · via {cert.platform}
                          </span>
                        )}
                      </p>

                      {/* Completion Date & Credential ID */}
                      <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-2.5 font-mono text-[10.5px] text-gray-500 dark:border-white/10 dark:text-gray-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 shrink-0 text-gray-400" />
                          <span>Completed: {cert.date}</span>
                        </div>
                        {cert.credentialId && (
                          <div className="flex items-center gap-1.5">
                            <Hash className="h-3 w-3 shrink-0 text-gray-400" />
                            <span className="truncate">
                              Credential ID:{' '}
                              <span className="font-medium text-gray-700 dark:text-gray-200">
                                {cert.credentialId}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Skills Tags */}
                      {cert.skills.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {cert.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[9.5px] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Action Footer: View Certificate & Verify Certificate */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3.5 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(cert)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-black transition-colors hover:border-black hover:bg-gray-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-white dark:hover:bg-white/10 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Certificate</span>
                        </button>

                        {cert.verifyUrl ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundManager.play('click')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                          >
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Verify Certificate</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Verified Institutional Record</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Image/PDF Preview Modal */}
      <CertificationModal
        certification={activeCertification}
        onClose={() => setActiveCertification(null)}
      />
    </>
  )
}
