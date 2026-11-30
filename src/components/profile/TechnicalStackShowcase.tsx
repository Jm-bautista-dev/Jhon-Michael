import { motion } from 'framer-motion'
import {
  Award,
  BarChart3,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GraduationCap,
  Layout,
  Plug,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { SkillCategory } from '../../types'
import { cn } from '../../lib/cn'
import { easeOut } from '../../lib/motion'
import { soundManager } from '../../lib/sounds'

interface TechnicalStackShowcaseProps {
  categories: SkillCategory[]
  hideHeader?: boolean
}

function getCategoryIcon(iconName?: string) {
  switch (iconName) {
    case 'code':
      return <Code2 className="h-4 w-4" />
    case 'layout':
      return <Layout className="h-4 w-4" />
    case 'server':
      return <Server className="h-4 w-4" />
    case 'smartphone':
      return <Smartphone className="h-4 w-4" />
    case 'database':
      return <Database className="h-4 w-4" />
    case 'chart':
      return <BarChart3 className="h-4 w-4" />
    case 'shield':
      return <ShieldCheck className="h-4 w-4" />
    case 'cloud':
      return <Cloud className="h-4 w-4" />
    case 'wrench':
      return <Wrench className="h-4 w-4" />
    case 'plug':
      return <Plug className="h-4 w-4" />
    default:
      return <Terminal className="h-4 w-4" />
  }
}

function getProgrammingLanguageBadge(skill: string): string | null {
  switch (skill) {
    case 'JavaScript':
      return 'JS'
    case 'TypeScript':
      return 'TS'
    case 'PHP':
      return 'PHP'
    case 'Dart':
      return 'DT'
    case 'SQL':
      return 'SQL'
    case 'HTML5':
      return 'H5'
    case 'CSS3':
      return 'C3'
    default:
      return null
  }
}

export function TechnicalStackShowcase({ categories, hideHeader = false }: TechnicalStackShowcaseProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const totalSkillsCount = useMemo(
    () => categories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [categories],
  )

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return categories
      .filter((cat) => {
        if (activeCategoryId !== 'all' && cat.id !== activeCategoryId) {
          return false
        }
        if (!q) return true
        const matchesTitle = cat.name.toLowerCase().includes(q)
        const matchesDesc = cat.description?.toLowerCase().includes(q) ?? false
        const matchesSkill = cat.skills.some((s) => s.toLowerCase().includes(q))
        return matchesTitle || matchesDesc || matchesSkill
      })
      .map((cat) => {
        if (!q) return cat
        const matchingSkills = cat.skills.filter((s) => s.toLowerCase().includes(q))
        return {
          ...cat,
          skills: matchingSkills.length > 0 ? matchingSkills : cat.skills,
        }
      })
  }, [categories, activeCategoryId, searchQuery])

  return (
    <div className="space-y-6">
      {/* Section Header */}
      {!hideHeader && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-pixel text-xl tracking-tight text-black dark:text-white sm:text-2xl">
              Technical Stack
            </h2>
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
              {categories.length} categories · {totalSkillsCount} capabilities
            </span>
          </div>

          <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">
            The technologies, tools, and technical disciplines I use to build applications, solve
            problems, and develop practical digital solutions.
          </p>
        </div>
      )}

      {/* Interactive Search & Category Filter Bar */}
      <div className="space-y-3 rounded-2xl border border-gray-200 bg-gray-50/70 p-3.5 dark:border-white/10 dark:bg-[#141418]">
        {/* Search Input */}
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills, languages, frameworks, analytics, security, or tools..."
            aria-label="Filter technical skills"
            className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-8 font-mono text-xs text-black placeholder:text-gray-400 focus:border-black focus:outline-none dark:border-white/10 dark:bg-[#0c0c0f] dark:text-white dark:focus:border-white/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                soundManager.play('click')
                setSearchQuery('')
              }}
              aria-label="Clear filter"
              className="absolute right-2.5 rounded-md p-1 text-gray-400 hover:text-black dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Technical stack categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategoryId === 'all'}
            onClick={() => {
              soundManager.play('click')
              setActiveCategoryId('all')
            }}
            className={cn(
              'rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-all cursor-pointer',
              activeCategoryId === 'all'
                ? 'bg-black text-white shadow-xs dark:bg-white dark:text-black font-medium'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:border-white/25 dark:hover:text-white',
            )}
          >
            All ({categories.length})
          </button>

          {categories.map((cat) => {
            const catId = cat.id ?? cat.name
            const isActive = activeCategoryId === catId
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  soundManager.play('click')
                  setActiveCategoryId(catId)
                }}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-all cursor-pointer',
                  isActive
                    ? 'bg-black text-white shadow-xs dark:bg-white dark:text-black font-medium'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:border-white/25 dark:hover:text-white',
                )}
              >
                <span>{cat.shortName ?? cat.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Category Cards Grid */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center dark:border-white/15">
          <p className="font-mono text-xs text-gray-500 dark:text-gray-400">
            No matching technical skills found for &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              soundManager.play('click')
              setSearchQuery('')
              setActiveCategoryId('all')
            }}
            className="mt-3 inline-flex items-center rounded-lg border border-gray-300 px-3 py-1.5 font-mono text-xs text-black hover:border-black dark:border-white/20 dark:text-white dark:hover:border-white cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredCategories.map((cat, idx) => {
            const isFullWidth =
              cat.id === 'business-analytics' ||
              cat.id === 'cybersecurity' ||
              filteredCategories.length === 1
            const isLanguagesCategory = cat.id === 'languages-fundamentals'
            const isAnalyticsCategory = cat.id === 'business-analytics'
            const isSecurityCategory = cat.id === 'cybersecurity'

            return (
              <motion.article
                key={cat.id ?? cat.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: idx * 0.03, duration: 0.35, ease: easeOut }}
                className={cn(
                  'group relative flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_8px_24px_-18px_rgba(10,10,10,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_18px_36px_-20px_rgba(10,10,10,0.28)] dark:border-white/10 dark:bg-[#141418] dark:shadow-none dark:hover:border-white/25',
                  isFullWidth && 'sm:col-span-2',
                )}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-black transition-colors group-hover:border-black group-hover:bg-black group-hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-black">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <div>
                        <span className="block font-mono text-[9.5px] uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Category {String(categories.findIndex((c) => c.name === cat.name) + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-pixel text-[15px] leading-snug text-black dark:text-white">
                          {cat.name}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[9.5px] text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                      {cat.skills.length}
                    </span>
                  </div>

                  {/* Category Description */}
                  {cat.description && (
                    <p className="mt-3 text-[12.5px] leading-relaxed text-gray-600 dark:text-gray-400">
                      {cat.description}
                    </p>
                  )}

                  {/* Highlight Note (Academic Specialization or Competition Achievement) */}
                  {cat.highlightNote && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-gray-200/90 bg-gray-50/90 px-3 py-2 font-mono text-[11px] text-gray-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-gray-200">
                      {isAnalyticsCategory ? (
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                      ) : isSecurityCategory ? (
                        <Award className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" />
                      )}
                      <span className="font-medium">{cat.highlightNote}</span>
                    </div>
                  )}

                  {/* Individual Skill Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {cat.skills.map((skill) => {
                      const isFeatured = cat.featuredSkills?.includes(skill) ?? false
                      const langCode = isLanguagesCategory
                        ? getProgrammingLanguageBadge(skill)
                        : null

                      return (
                        <span
                          key={skill}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors',
                            isFeatured
                              ? 'border-gray-900/80 bg-gray-900 text-white dark:border-white/80 dark:bg-white dark:text-black font-medium'
                              : 'border-gray-200 bg-gray-50/80 text-gray-700 hover:border-gray-400 hover:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:hover:border-white/30 dark:hover:text-white',
                          )}
                        >
                          {langCode ? (
                            <span
                              className={cn(
                                'inline-flex h-4 min-w-4 items-center justify-center rounded px-1 font-mono text-[9px] font-bold tracking-tight',
                                isFeatured
                                  ? 'bg-white/20 text-white dark:bg-black/15 dark:text-black'
                                  : 'bg-gray-200/80 text-gray-800 dark:bg-white/10 dark:text-gray-200',
                              )}
                            >
                              {langCode}
                            </span>
                          ) : isLanguagesCategory ? (
                            <FileCode2 className="h-3 w-3 shrink-0 opacity-75" />
                          ) : null}
                          <span>{skill}</span>
                        </span>
                      )
                    })}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}
    </div>
  )
}
