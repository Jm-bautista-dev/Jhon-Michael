import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { type ReactNode, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '../../hooks/useScrollLock'
import { cn } from '../../lib/cn'
import { modalVariants, overlayVariants } from '../../lib/modal'
import { soundManager } from '../../lib/sounds'

interface ContentDialogModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle: string
  badgeCount?: string
  children: ReactNode
  maxWidthClass?: string
}

export function ContentDialogModal({
  isOpen,
  onClose,
  title,
  subtitle,
  badgeCount,
  children,
  maxWidthClass = 'max-w-5xl',
}: ContentDialogModalProps) {
  useScrollLock(isOpen)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 45)
      return () => clearTimeout(timer)
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // If a nested modal or lightbox (z-100 or z-200) is open in the DOM, let the nested layer handle Escape first
        const nestedDialogs = document.querySelectorAll('[data-nested-modal="true"]')
        if (nestedDialogs.length > 0) return

        e.preventDefault()
        e.stopPropagation()
        soundManager.play('click')
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={`dialog-${title}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`dialog-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
          className="fixed inset-0 z-80 flex items-center justify-center p-2 sm:p-4 md:p-6"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label={`Close ${title} modal`}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => {
              soundManager.play('click')
              onClose()
            }}
            className="absolute inset-0 bg-black/75 backdrop-blur-md cursor-default"
          />

          {/* Modal Container */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'relative z-10 flex max-h-[92vh] sm:max-h-[88vh] w-[96vw] sm:w-[90vw] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-black shadow-2xl dark:border-white/12 dark:bg-[#111115] dark:text-[#f4f4f5] sm:rounded-3xl',
              maxWidthClass,
            )}
            style={{
              boxShadow:
                '0 0 0 1px rgba(255,255,255,0.07), 0 30px 70px -15px rgba(0,0,0,0.65)',
            }}
          >
            {/* Modal Header */}
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-gray-200 bg-gray-50/70 px-5 py-4 dark:border-white/10 dark:bg-[#15151a] sm:px-7 sm:py-5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    id={`dialog-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
                    className="font-pixel text-lg tracking-tight text-black dark:text-white sm:text-2xl"
                  >
                    {title}
                  </h2>
                  {badgeCount && (
                    <span className="rounded-full border border-gray-200 bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                      {badgeCount}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-[13.5px]">
                  {subtitle}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  soundManager.play('click')
                  onClose()
                }}
                aria-label={`Close ${title} modal`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition-colors hover:border-black hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:border-white dark:hover:text-white dark:focus-visible:ring-white cursor-pointer"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </header>

            {/* Scrollable Modal Body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-7 sm:py-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
