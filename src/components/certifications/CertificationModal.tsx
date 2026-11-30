import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Hash,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Certification } from '../../types'
import { easeOut } from '../../lib/motion'
import { modalVariants, overlayVariants } from '../../lib/modal'
import { useScrollLock } from '../../hooks/useScrollLock'
import { UrlTag } from '../ui/UrlTag'
import { CertificatePreview } from './CertificatePreview'
import { soundManager } from '../../lib/sounds'

interface CertificationModalProps {
  certification: Certification | null
  onClose: () => void
}

const panelVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.06, duration: 0.4, ease: easeOut },
  }),
}

export function CertificationModal({ certification, onClose }: CertificationModalProps) {
  const isOpen = certification !== null
  useScrollLock(isOpen)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (certification) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      const timer = setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [certification])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        soundManager.play('click')
        onClose()
      }
    },
    [onClose],
  )

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleKeyDown])

  const handleDownload = () => {
    const fileUrl = certification?.pdf ?? certification?.image
    if (!fileUrl || !certification) return
    soundManager.play('click')
    const ext = certification.pdf ? 'pdf' : 'svg'
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = `${certification.title.replace(/\s+/g, '-').toLowerCase()}.${ext}`
    link.target = '_blank'
    link.rel = 'noreferrer'
    link.click()
  }

  return createPortal(
    <AnimatePresence>
      {certification && (
        <motion.div
          key={certification.id}
          data-nested-modal="true"
          className="fixed inset-0 z-120 flex items-center justify-center p-3 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.button
            type="button"
            aria-label="Close certificate viewer"
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => {
              soundManager.play('click')
              onClose()
            }}
          />

          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-black shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#111114] dark:text-white dark:shadow-none md:rounded-3xl"
            style={{
              boxShadow:
                '0 0 0 1px rgba(255,255,255,0.08), 0 25px 50px -12px rgba(0,0,0,0.45)',
            }}
          >
            <header className="flex shrink-0 flex-wrap items-start justify-between gap-3 border-b border-gray-200 px-4 py-4 dark:border-white/10 sm:px-6">
              <div className="min-w-0 flex-1 pr-2">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {certification.category}
                </p>
                <h2
                  id="cert-modal-title"
                  className="mt-1 font-pixel text-base leading-snug text-black dark:text-white sm:text-xl"
                >
                  {certification.title}
                </h2>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  Issued by <span className="font-medium text-black dark:text-white">{certification.issuer}</span>
                  {certification.platform && (
                    <span> · Platform: {certification.platform}</span>
                  )}
                  {' '}· Completed {certification.date}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {certification.verifyUrl && (
                  <a
                    href={certification.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.play('click')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-black px-3 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verify Certificate</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {(certification.pdf || certification.image) && (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3 py-2 font-mono text-xs font-medium text-black transition-colors hover:border-black dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    soundManager.play('click')
                    onClose()
                  }}
                  aria-label="Close certificate preview"
                  className="rounded-xl border border-gray-300 bg-white p-2 text-gray-600 transition-colors hover:border-black hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:border-white dark:hover:text-white dark:focus-visible:ring-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
              <motion.aside
                custom={0}
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                className="order-2 flex w-full shrink-0 flex-col gap-5 overflow-y-auto border-t border-gray-200 p-4 dark:border-white/10 sm:p-6 lg:order-1 lg:w-80 lg:max-h-full lg:border-t-0 lg:border-r xl:w-88"
              >
                <div className="space-y-5">
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <p className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      <Award className="h-3.5 w-3.5" />
                      Credential Overview
                    </p>
                    <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                      {certification.summary}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
                      <BookOpen className="h-3.5 w-3.5" />
                      Issuing Organization
                    </p>
                    <p className="text-xs font-medium text-black dark:text-white">
                      {certification.issuer}
                    </p>
                  </div>

                  {certification.platform && (
                    <div>
                      <p className="mb-1 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
                        <Layers className="h-3.5 w-3.5" />
                        Learning Platform
                      </p>
                      <p className="text-xs text-gray-700 dark:text-gray-300">
                        {certification.platform}
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
                      <Calendar className="h-3.5 w-3.5" />
                      Completion Date
                    </p>
                    <p className="text-xs text-gray-700 dark:text-gray-300">
                      {certification.date}
                    </p>
                  </div>

                  {certification.credentialId && (
                    <div>
                      <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
                        <Hash className="h-3.5 w-3.5" />
                        Credential ID
                      </p>
                      <UrlTag url={certification.credentialId} href={certification.verifyUrl} />
                    </div>
                  )}

                  <div>
                    <p className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      Skills &amp; Topics Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {certification.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[10.5px] text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {certification.verifyUrl && (
                      <a
                        href={certification.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black px-3 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Verify Official Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {(certification.pdf || certification.image) && (
                      <a
                        href={certification.pdf ?? certification.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-3 py-2.5 font-mono text-xs font-medium text-black transition-colors hover:border-black dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white"
                      >
                        <span>Open full document in new tab</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.aside>

              <motion.div
                custom={1}
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                className="order-1 min-h-0 flex-1 overflow-auto p-3 sm:p-6 lg:order-2"
              >
                <CertificatePreview key={certification.id} certification={certification} />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
