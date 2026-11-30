import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '../../hooks/useScrollLock'
import { getAssetUrl } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { easeOut } from '../../lib/motion'
import { soundManager } from '../../lib/sounds'

export interface LightboxState {
  images: string[]
  initialIndex: number
  title: string
  category?: string
}

interface ImageLightboxModalProps {
  lightbox: LightboxState | null
  onClose: () => void
}

export function ImageLightboxModal({ lightbox, onClose }: ImageLightboxModalProps) {
  const isOpen = lightbox !== null
  useScrollLock(isOpen)

  const [activeState, setActiveState] = useState<{
    source: LightboxState | null
    index: number
  }>({
    source: null,
    index: 0,
  })
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  const currentIndex =
    lightbox && activeState.source === lightbox
      ? activeState.index
      : (lightbox?.initialIndex ?? 0)

  const setCurrentIndex = useCallback(
    (updater: number | ((prev: number) => number)) => {
      if (!lightbox) return
      setActiveState((prev) => {
        const baseIndex = prev.source === lightbox ? prev.index : lightbox.initialIndex
        const nextIndex = typeof updater === 'function' ? updater(baseIndex) : updater
        return { source: lightbox, index: nextIndex }
      })
    },
    [lightbox],
  )

  useEffect(() => {
    if (lightbox) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [lightbox])

  const images = lightbox?.images ?? []
  const total = images.length

  const go = useCallback(
    (dir: -1 | 1) => {
      if (total <= 1) return
      soundManager.play('click')
      setCurrentIndex((prev) => (prev + dir + total) % total)
    },
    [total, setCurrentIndex],
  )

  const goTo = useCallback(
    (idx: number) => {
      if (idx === currentIndex) return
      soundManager.play('click')
      setCurrentIndex(idx)
    },
    [currentIndex, setCurrentIndex],
  )

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        soundManager.play('click')
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(-1)
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [isOpen, onClose, go])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || total <= 1) return
    const deltaX = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(deltaX) > 45) {
      go(deltaX > 0 ? -1 : 1)
    }
    touchStartX.current = null
  }

  const currentSrc = images[currentIndex] ? getAssetUrl(images[currentIndex]) : ''
  const isLoaded = loadedSrc === currentSrc

  return createPortal(
    <AnimatePresence>
      {lightbox && (
        <motion.div
          key="image-lightbox-overlay"
          data-nested-modal="true"
          data-lightbox-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: easeOut }}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} screenshot preview`}
          onClick={() => {
            soundManager.play('click')
            onClose()
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-200 flex flex-col items-center justify-between bg-black/90 p-3 sm:p-6 backdrop-blur-md select-none"
        >
          {/* Top Header Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 flex w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/50 px-4 py-2.5 text-white backdrop-blur-md"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <ZoomIn className="h-3.5 w-3.5 shrink-0 text-white/60" />
                <p className="truncate font-mono text-xs font-medium text-white sm:text-sm">
                  {lightbox.title}
                </p>
              </div>
              {lightbox.category && (
                <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-white/50">
                  {lightbox.category} · Screenshot {currentIndex + 1} of {total}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/70 sm:inline-block">
                {currentIndex + 1} / {total}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  soundManager.play('click')
                  onClose()
                }}
                aria-label="Close image preview"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Image Container */}
          <div className="relative my-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center py-3 sm:py-5">
            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
                aria-label="Previous screenshot"
                className="absolute left-1 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/40 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-3 sm:h-11 sm:w-11 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full max-w-full items-center justify-center"
            >
              {!isLoaded && (
                <div className="flex h-56 w-80 max-w-[85vw] items-center justify-center rounded-xl border border-white/10 bg-white/5 font-mono text-xs text-white/50 animate-pulse">
                  Loading preview...
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSrc}
                  src={currentSrc}
                  alt={`${lightbox.title} — Screenshot ${currentIndex + 1} of ${total}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: isLoaded ? 1 : 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: easeOut }}
                  onLoad={() => setLoadedSrc(currentSrc)}
                  className={cn(
                    'max-h-[72vh] sm:max-h-[75vh] w-auto max-w-[94vw] sm:max-w-[86vw] rounded-xl border border-white/15 bg-black/40 object-contain shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)]',
                    !isLoaded && 'sr-only',
                  )}
                />
              </AnimatePresence>
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
                aria-label="Next screenshot"
                className="absolute right-1 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/40 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-3 sm:h-11 sm:w-11 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip & Keyboard Hint */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 flex w-full max-w-4xl flex-col items-center gap-2.5"
          >
            {total > 1 && (
              <div className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-black/50 p-1.5 backdrop-blur-md">
                {images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`View screenshot ${i + 1}`}
                    aria-current={i === currentIndex ? 'true' : undefined}
                    className={cn(
                      'relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer',
                      i === currentIndex
                        ? 'border-white ring-2 ring-white/50 scale-105'
                        : 'border-white/15 opacity-50 hover:opacity-90',
                    )}
                  >
                    <img
                      src={getAssetUrl(img)}
                      alt={`${lightbox.title} thumbnail ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="rounded-full border border-white/10 bg-black/45 px-3.5 py-1 text-center font-mono text-[10px] text-white/60 backdrop-blur">
              Screenshot {currentIndex + 1} of {total} · Click backdrop or press{' '}
              <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] text-white">Esc</kbd> to close
              {total > 1 && (
                <span className="hidden sm:inline">
                  {' '}
                  · Use <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] text-white">←</kbd>{' '}
                  <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] text-white">→</kbd> to navigate
                </span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
