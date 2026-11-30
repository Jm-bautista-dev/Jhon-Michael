import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  HASH_TO_TOUR_SECTION,
  TOUR_MODALS,
  TOUR_SECTIONS,
  type TourActionType,
  type TourContextKey,
  type TourModalContextId,
  type TourSectionId,
} from '../../data/tourConfig'
import { soundManager } from '../../lib/sounds'

interface GuidedCursorProps {
  onLook?: (x: number, y: number) => void
  onReleaseGaze?: () => void
  activeModal?: TourModalContextId | null
  isOverlayBlocking?: boolean
  onOpenProjectsModal?: () => void
  onOpenExperienceModal?: () => void
  onOpenStackModal?: () => void
  onOpenCertificatesModal?: () => void
  onOpenAchievementsModal?: () => void
  onOpenContactModal?: () => void
}

const SESSION_MINIMIZED_KEY = 'portfolio_tour_minimized_v2'
const SESSION_DISMISSED_KEY = 'portfolio_tour_dismissed_v2'

export function GuidedCursor({
  onLook,
  onReleaseGaze,
  activeModal = null,
  isOverlayBlocking = false,
  onOpenProjectsModal,
  onOpenExperienceModal,
  onOpenStackModal,
  onOpenCertificatesModal,
  onOpenAchievementsModal,
  onOpenContactModal,
}: GuidedCursorProps) {
  const [activeSectionId, setActiveSectionId] = useState<TourSectionId>(() => {
    if (typeof window !== 'undefined') {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
      if (rawHash && HASH_TO_TOUR_SECTION[rawHash]) {
        return HASH_TO_TOUR_SECTION[rawHash]
      }
    }
    return 'hero'
  })

  const [isMinimized, setIsMinimized] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && sessionStorage.getItem(SESSION_MINIMIZED_KEY) === 'true'
    } catch {
      return false
    }
  })

  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && sessionStorage.getItem(SESSION_DISMISSED_KEY) === 'true'
    } catch {
      return false
    }
  })

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  )

  const [isNestedModalDomOpen, setIsNestedModalDomOpen] = useState<boolean>(false)
  const [bubbleText, setBubbleText] = useState<string>('')
  const [isTyping, setIsTyping] = useState<boolean>(false)
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -200, y: -200 })
  const [hasInitializedPos, setHasInitializedPos] = useState<boolean>(false)
  const [bubblePlacement, setBubblePlacement] = useState<'default' | 'up' | 'left' | 'up-left'>('default')

  const cursorPosRef = useRef<{ x: number; y: number }>({ x: -200, y: -200 })
  const typingRunIdRef = useRef<number>(0)
  const glideRunIdRef = useRef<number>(0)
  const hashLockUntilRef = useRef<number>(0)
  const activeSectionRef = useRef<TourSectionId>(activeSectionId)
  const sectionDebounceTimerRef = useRef<number | null>(null)

  useEffect(() => {
    activeSectionRef.current = activeSectionId
  }, [activeSectionId])

  // Detect nested detail modals or fullscreen image lightboxes rendered via createPortal
  useEffect(() => {
    if (typeof document === 'undefined') return

    const checkNestedModals = () => {
      const nested = document.querySelector(
        '[data-nested-modal="true"], [data-lightbox-modal="true"]',
      )
      setIsNestedModalDomOpen(Boolean(nested))
    }

    checkNestedModals()
    const observer = new MutationObserver(checkNestedModals)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])

  // Track responsive viewport breakpoint
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }

    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Resolve active tour context (Modal context overrides background section; closing modal restores section)
  const activeContextKey: TourContextKey = useMemo(() => {
    if (activeModal && TOUR_MODALS[activeModal]) {
      return `modal:${activeModal}` as TourContextKey
    }
    return activeSectionId
  }, [activeModal, activeSectionId])

  const currentSectionConfig = useMemo(
    () => TOUR_SECTIONS.find((s) => s.id === activeSectionId) ?? TOUR_SECTIONS[0],
    [activeSectionId],
  )

  const currentContextData = useMemo(() => {
    if (activeModal && TOUR_MODALS[activeModal]) {
      const modalCfg = TOUR_MODALS[activeModal]
      return {
        key: `modal:${activeModal}` as TourContextKey,
        header: modalCfg.header,
        badgeLabel: modalCfg.shortLabel,
        stepNumber: null as string | null,
        message: modalCfg.message,
        actionLabel: undefined as string | undefined,
        actionType: undefined as TourActionType | undefined,
      }
    }

    return {
      key: currentSectionConfig.id as TourContextKey,
      header: currentSectionConfig.header,
      badgeLabel: currentSectionConfig.shortLabel,
      stepNumber: currentSectionConfig.stepNumber,
      message: currentSectionConfig.message,
      actionLabel: currentSectionConfig.actionLabel,
      actionType: currentSectionConfig.actionType,
    }
  }, [activeModal, currentSectionConfig])

  // Compute viewport-safe target coordinates for the cursor + speech bubble
  const computeTargetPosition = useCallback(
    (sectionCfg: typeof currentSectionConfig, modalOpen: boolean) => {
      if (typeof window === 'undefined') {
        return { x: 900, y: 240, placement: 'default' as const }
      }

      const vw = window.innerWidth
      const vh = window.innerHeight
      const bubbleWidth = 304
      const bubbleHeight = 195

      // When a ContentDialogModal is open, tuck the cursor neatly in the bottom-right corner
      if (modalOpen) {
        const x = Math.max(280, vw - bubbleWidth - 24)
        const y = Math.max(120, vh - bubbleHeight - 24)
        return { x, y, placement: 'default' as const }
      }

      // Inspect main content column to stay outside the text/screenshots reading zone
      const mainContainer = document.querySelector('main > div')
      const containerRect = mainContainer?.getBoundingClientRect()
      const contentRight = containerRect ? containerRect.right : vw * 0.72
      const rightMarginSpace = vw - contentRight

      // If desktop screen has room in the right gutter beside the max-w-2xl column
      if (rightMarginSpace >= bubbleWidth + 28) {
        const extraSlack = Math.min(48, Math.max(0, rightMarginSpace - (bubbleWidth + 36)))
        const x = Math.min(
          vw - bubbleWidth - 20,
          Math.round(contentRight + 12 + extraSlack * sectionCfg.desktopOffsetFactor),
        )

        // Try to align near the active section's visible region while clamping inside safe vertical bounds
        const sectionEl = document.querySelector(sectionCfg.selector)
        let targetY = Math.round(vh * sectionCfg.viewportYRatio)

        if (sectionEl) {
          const rect = sectionEl.getBoundingClientRect()
          if (rect.top >= 72 && rect.top <= vh - bubbleHeight - 36) {
            targetY = Math.round(rect.top + 18)
          }
        }

        const clampedY = Math.max(76, Math.min(vh - bubbleHeight - 28, targetY))
        return { x, y: clampedY, placement: 'default' as const }
      }

      // Standard laptop width (1024px - 1340px): glide smoothly along the lower-right safe corridor
      const xOffset = Math.round(sectionCfg.desktopOffsetFactor * 18)
      const x = Math.max(276, vw - bubbleWidth - 20 - xOffset)
      const minCorridorY = Math.max(140, vh - bubbleHeight - 85)
      const maxCorridorY = Math.max(160, vh - bubbleHeight - 22)
      const y = Math.round(
        minCorridorY + (maxCorridorY - minCorridorY) * sectionCfg.viewportYRatio,
      )

      return { x, y, placement: 'default' as const }
    },
    [],
  )

  // Smooth cubic-eased cursor glide animation
  const glideTo = useCallback(
    (targetX: number, targetY: number, duration = 560) => {
      if (typeof window === 'undefined') return

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const runId = ++glideRunIdRef.current

      const startX =
        cursorPosRef.current.x < 0 ? window.innerWidth - 260 : cursorPosRef.current.x
      const startY =
        cursorPosRef.current.y < 0 ? window.innerHeight * 0.28 : cursorPosRef.current.y

      if (reducedMotion || duration <= 0) {
        requestAnimationFrame(() => {
          if (glideRunIdRef.current !== runId) return
          cursorPosRef.current = { x: targetX, y: targetY }
          setCursorPos({ x: targetX, y: targetY })
          setHasInitializedPos(true)
          onLook?.(targetX, targetY)
        })
        return
      }

      const startTime = performance.now()

      const animate = (now: number) => {
        if (glideRunIdRef.current !== runId) return
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const ease = 1 - Math.pow(1 - progress, 3)

        const currentX = startX + (targetX - startX) * ease
        const currentY = startY + (targetY - startY) * ease

        cursorPosRef.current = { x: currentX, y: currentY }
        setCursorPos({ x: currentX, y: currentY })
        setHasInitializedPos(true)
        onLook?.(currentX, currentY)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)
    },
    [onLook],
  )

  // Cancellation-safe progressive typewriter effect
  const startTypewriter = useCallback((fullText: string) => {
    const runId = ++typingRunIdRef.current
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let index = 0
    let timeoutId: number | null = null

    const step = () => {
      if (typingRunIdRef.current !== runId) return

      if (reducedMotion) {
        setBubbleText(fullText)
        setIsTyping(false)
        return
      }

      if (index === 0) {
        setIsTyping(true)
      }

      index += 1
      setBubbleText(fullText.slice(0, index))

      if (index >= fullText.length) {
        setIsTyping(false)
        return
      }

      const char = fullText[index - 1]
      // Natural, brisk typewriter rhythm so longer section explanations feel snappy
      let delay = 11 + Math.random() * 11
      if (/[.!?]/.test(char)) delay = 65
      else if (/[,:]/.test(char)) delay = 36

      timeoutId = window.setTimeout(step, delay)
    }

    timeoutId = window.setTimeout(() => {
      if (typingRunIdRef.current !== runId) return
      if (!reducedMotion) {
        setBubbleText('')
        setIsTyping(true)
      }
      step()
    }, 10)

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [])

  // Whenever the active context (section or modal) changes, glide cursor and type new message
  useEffect(() => {
    if (isDismissed || isMinimized) {
      typingRunIdRef.current += 1
      onReleaseGaze?.()
      return
    }

    const { x, y } = computeTargetPosition(
      currentSectionConfig,
      Boolean(activeModal),
    )
    glideTo(x, y, hasInitializedPos ? 540 : 620)

    const cleanupTyping = startTypewriter(currentContextData.message)
    return () => {
      cleanupTyping()
    }
    // We intentionally trigger only when the resolved context key or visibility state changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeContextKey, isDismissed, isMinimized])

  // Re-clamp cursor position cleanly when window resizes
  useEffect(() => {
    if (typeof window === 'undefined' || isDismissed || isMinimized) return

    const handleResizePosition = () => {
      const { x, y, placement } = computeTargetPosition(
        currentSectionConfig,
        Boolean(activeModal),
      )
      setBubblePlacement(placement)
      glideTo(x, y, 220)
    }

    window.addEventListener('resize', handleResizePosition, { passive: true })
    return () => window.removeEventListener('resize', handleResizePosition)
  }, [activeModal, computeTargetPosition, currentSectionConfig, glideTo, isDismissed, isMinimized])

  // Intelligent Section Detection using IntersectionObserver + Viewport Focal Scoring
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const commitSection = (nextId: TourSectionId, immediate = false) => {
      if (sectionDebounceTimerRef.current !== null) {
        window.clearTimeout(sectionDebounceTimerRef.current)
        sectionDebounceTimerRef.current = null
      }

      if (immediate) {
        if (activeSectionRef.current !== nextId) {
          activeSectionRef.current = nextId
          setActiveSectionId(nextId)
        }
        return
      }

      sectionDebounceTimerRef.current = window.setTimeout(() => {
        if (activeSectionRef.current !== nextId) {
          activeSectionRef.current = nextId
          setActiveSectionId(nextId)
        }
      }, 110)
    }

    const evaluateBestVisibleSection = () => {
      if (Date.now() < hashLockUntilRef.current) return

      const scrollY = window.scrollY
      const vh = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      // Top of page -> Hero
      if (scrollY < 80) {
        commitSection('hero')
        return
      }

      // Very bottom of page -> Contact
      if (vh + scrollY >= docHeight - 44) {
        commitSection('contact')
        return
      }

      // Score each section based on overlap with the primary reading zone (15%..68% of viewport height)
      const focalY = vh * 0.34
      const zoneTop = vh * 0.12
      const zoneBottom = vh * 0.72

      let bestSection: TourSectionId = activeSectionRef.current
      let bestScore = -Infinity

      for (const cfg of TOUR_SECTIONS) {
        const el = document.querySelector(cfg.selector)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.height <= 0) continue

        const visibleTop = Math.max(rect.top, zoneTop)
        const visibleBottom = Math.min(rect.bottom, zoneBottom)
        const overlapHeight = Math.max(0, visibleBottom - visibleTop)

        if (overlapHeight <= 0 && (rect.bottom < 40 || rect.top > vh - 60)) {
          continue
        }

        const sectionCenter = rect.top + Math.min(rect.height * 0.4, 160)
        const distanceToFocal = Math.abs(sectionCenter - focalY)
        const containsFocalBonus = rect.top <= focalY && rect.bottom >= focalY ? 180 : 0
        const overlapRatio = overlapHeight / Math.max(120, Math.min(rect.height, zoneBottom - zoneTop))

        const score = containsFocalBonus + overlapRatio * 240 - distanceToFocal * 0.45

        if (score > bestScore) {
          bestScore = score
          bestSection = cfg.id
        }
      }

      if (bestScore > -Infinity) {
        commitSection(bestSection)
      }
    }

    const observer = new IntersectionObserver(
      () => {
        evaluateBestVisibleSection()
      },
      {
        root: null,
        rootMargin: '-10% 0px -20% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.9, 1],
      },
    )

    for (const cfg of TOUR_SECTIONS) {
      const el = document.querySelector(cfg.selector)
      if (el) observer.observe(el)
    }

    let scrollRafId: number | null = null
    const handleScroll = () => {
      if (scrollRafId !== null) return
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = null
        evaluateBestVisibleSection()
      })
    }

    const handleHashOrPopState = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
      if (rawHash && HASH_TO_TOUR_SECTION[rawHash]) {
        const mapped = HASH_TO_TOUR_SECTION[rawHash]
        hashLockUntilRef.current = Date.now() + 750
        commitSection(mapped, true)
      } else if (!rawHash && window.scrollY < 100) {
        commitSection('hero', true)
      }
    }

    evaluateBestVisibleSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('hashchange', handleHashOrPopState)
    window.addEventListener('popstate', handleHashOrPopState)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('hashchange', handleHashOrPopState)
      window.removeEventListener('popstate', handleHashOrPopState)
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId)
      if (sectionDebounceTimerRef.current !== null) {
        window.clearTimeout(sectionDebounceTimerRef.current)
      }
    }
  }, [])

  const handleTriggerAction = useCallback(
    (actionType?: TourActionType) => {
      if (!actionType) return
      soundManager.play('pop')
      switch (actionType) {
        case 'open-projects-modal':
          onOpenProjectsModal?.()
          break
        case 'open-experience-modal':
          onOpenExperienceModal?.()
          break
        case 'open-stack-modal':
          onOpenStackModal?.()
          break
        case 'open-certificates-modal':
          onOpenCertificatesModal?.()
          break
        case 'open-achievements-modal':
          onOpenAchievementsModal?.()
          break
        case 'open-contact-modal':
          onOpenContactModal?.()
          break
      }
    },
    [
      onOpenAchievementsModal,
      onOpenCertificatesModal,
      onOpenContactModal,
      onOpenExperienceModal,
      onOpenProjectsModal,
      onOpenStackModal,
    ],
  )

  const handleMinimize = useCallback(() => {
    soundManager.play('click')
    typingRunIdRef.current += 1
    setIsTyping(false)
    setIsMinimized(true)
    try {
      sessionStorage.setItem(SESSION_MINIMIZED_KEY, 'true')
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleRestore = useCallback(() => {
    soundManager.play('pop')
    setIsMinimized(false)
    setIsDismissed(false)
    try {
      sessionStorage.removeItem(SESSION_MINIMIZED_KEY)
      sessionStorage.removeItem(SESSION_DISMISSED_KEY)
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleDismiss = useCallback(() => {
    soundManager.play('click')
    typingRunIdRef.current += 1
    setIsTyping(false)
    setIsDismissed(true)
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, 'true')
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleReplayMessage = useCallback(() => {
    soundManager.play('click')
    startTypewriter(currentContextData.message)
  }, [currentContextData.message, startTypewriter])

  // Hide speech bubble when a nested project/certificate preview or blocking overlay (e.g. AI Ask) is open
  const isSuppressedByPreview = isNestedModalDomOpen || isOverlayBlocking

  if (isSuppressedByPreview) {
    return null
  }

  // Minimized or Dismissed state: small recognizable cursor + JHON MICHAEL guide pill at bottom-right
  if (isMinimized || isDismissed) {
    return (
      <div
        role="region"
        aria-label="Portfolio Guide Restore Trigger"
        className="fixed bottom-4 right-4 z-90 flex items-center"
      >
        <button
          type="button"
          onClick={handleRestore}
          title="Restore Jhon Michael Portfolio Guide"
          aria-label={`Restore Jhon Michael portfolio guide (${currentContextData.badgeLabel})`}
          className="group inline-flex items-center gap-2 rounded-full border border-gray-800/20 bg-black px-3.5 py-2 text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 dark:border-white/20 dark:bg-white dark:text-black cursor-pointer"
        >
          {/* Mini Pointer Arrow Icon */}
          <svg
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="fill-current stroke-current"
              strokeWidth="2.2"
              strokeLinejoin="round"
              d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
            />
          </svg>
          <span className="font-sans text-[10.5px] font-semibold uppercase tracking-wider">
            Jhon Michael
          </span>
          {!isDismissed && (
            <span className="rounded-full bg-white/15 px-1.5 py-0.5 font-mono text-[9.5px] dark:bg-black/10">
              {currentContextData.stepNumber
                ? `${currentContextData.stepNumber} · ${currentContextData.badgeLabel}`
                : currentContextData.badgeLabel}
            </span>
          )}
        </button>
      </div>
    )
  }

  // Shared Speech Bubble inner content (used on both Desktop floating cursor and Mobile/Tablet docked cursor)
  const renderBubbleContent = () => (
    <>
      {/* Header Row: JHON MICHAEL + Section Indicator + Replay/Minimize/Dismiss Controls */}
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="whitespace-nowrap font-sans text-[11px] font-semibold tracking-wider uppercase opacity-70">
            {currentContextData.header}
          </span>
          <span className="truncate rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9.5px] tracking-tight opacity-85 dark:bg-black/12">
            {currentContextData.stepNumber
              ? `${currentContextData.stepNumber}/${TOUR_SECTIONS.length.toString().padStart(2, '0')} · ${currentContextData.badgeLabel}`
              : currentContextData.badgeLabel}
          </span>
        </div>

        {/* Unobtrusive Controls */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-0.5 -mr-1">
          <button
            type="button"
            onClick={handleReplayMessage}
            title="Replay message"
            aria-label="Replay current guide message"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full opacity-55 transition-opacity hover:bg-white/15 hover:opacity-100 dark:hover:bg-black/10 cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
              <path
                d="M13 8a5 5 0 11-1.6-3.7M13 2.5v2.6h-2.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleMinimize}
            title="Minimize guide"
            aria-label="Minimize portfolio guide"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full opacity-55 transition-opacity hover:bg-white/15 hover:opacity-100 dark:hover:bg-black/10 cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
              <path
                d="M3.5 8h9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            title="Close guide for this session"
            aria-label="Close portfolio guide"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full opacity-55 transition-opacity hover:bg-white/15 hover:opacity-100 dark:hover:bg-black/10 cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Typewriter Message + Blinking Cursor */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-1.5 w-full font-mono text-[12px] sm:text-[12.5px] leading-relaxed whitespace-normal wrap-break-word"
      >
        <span>{bubbleText}</span>
        <span
          aria-hidden="true"
          className={`inline-block h-3.5 w-1 bg-current ml-1 align-middle ${
            isTyping ? 'animate-pulse opacity-100' : 'animate-pulse opacity-75'
          }`}
        />
      </div>

      {/* Contextual Action Button (when available for active section) */}
      {currentContextData.actionLabel && currentContextData.actionType && !activeModal && (
        <div className="pointer-events-auto mt-2.5 flex w-full items-center justify-between border-t border-white/15 pt-2 dark:border-black/12">
          <button
            type="button"
            onClick={() => handleTriggerAction(currentContextData.actionType)}
            className="group/btn inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[10.5px] font-semibold text-black transition-all hover:opacity-90 dark:bg-black dark:text-white cursor-pointer"
          >
            <span>{currentContextData.actionLabel}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover/btn:translate-x-0.5"
            >
              →
            </span>
          </button>

          {/* Subtle Section Dots Progress */}
          <div className="flex items-center gap-1" aria-hidden="true">
            {TOUR_SECTIONS.map((sec) => (
              <span
                key={sec.id}
                className={`h-1 rounded-full transition-all duration-200 ${
                  sec.id === activeSectionId
                    ? 'w-3 bg-white dark:bg-black'
                    : 'w-1 bg-white/30 dark:bg-black/25'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )

  return (
    <>
      {/* ── Desktop Adaptive Cursor & Speech-Bubble Guide (lg+) ── */}
      {isDesktop && hasInitializedPos && (
        <div
          role="region"
          aria-label="Jhon Michael interactive portfolio guide"
          style={{
            transform: `translate3d(${cursorPos.x.toFixed(1)}px, ${cursorPos.y.toFixed(1)}px, 0)`,
          }}
          className="pointer-events-none fixed left-0 top-0 z-95 hidden lg:block transition-opacity duration-300 will-change-transform"
        >
          {/* Mouse Arrow SVG */}
          <svg
            aria-hidden="true"
            className="absolute -left-1 -top-1 h-6 w-6 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              className="stroke-white dark:stroke-[#0c0c0f]"
              strokeWidth="6"
              strokeLinejoin="round"
              d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
            />
            <path
              className="fill-black stroke-black dark:fill-white dark:stroke-white"
              strokeWidth="3.5"
              strokeLinejoin="round"
              d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
            />
          </svg>

          {/* Speech Bubble connected to the Cursor Pointer */}
          <div
            className={`absolute left-0 top-0 w-72 flex flex-col items-start px-3.5 py-2.5 bg-black text-white dark:bg-white dark:text-black shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 ${
              bubblePlacement === 'up'
                ? 'translate-x-4 -translate-y-[calc(100%+8px)] rounded-[16px_16px_16px_6px]'
                : bubblePlacement === 'left'
                  ? '-translate-x-[calc(100%+8px)] translate-y-5 rounded-[16px_6px_16px_16px]'
                  : bubblePlacement === 'up-left'
                    ? '-translate-x-[calc(100%+8px)] -translate-y-[calc(100%+8px)] rounded-[16px_16px_6px_16px]'
                    : 'translate-x-4 translate-y-5 rounded-[6px_16px_16px_16px]'
            }`}
          >
            {renderBubbleContent()}
          </div>
        </div>
      )}

      {/* ── Mobile & Tablet Adaptive Cursor & Speech-Bubble Guide (< lg) ── */}
      {!isDesktop && (
        <div
          role="region"
          aria-label="Jhon Michael interactive portfolio guide"
          className="pointer-events-none fixed bottom-3.5 right-3.5 z-95 flex flex-col items-start lg:hidden"
        >
          <div className="relative ml-4 mt-4 w-[min(19.5rem,calc(100vw-2.25rem))] flex flex-col items-start rounded-[6px_16px_16px_16px] bg-black px-3.5 py-2.5 text-white shadow-[0_14px_32px_-10px_rgba(0,0,0,0.5)] dark:bg-white dark:text-black">
            {/* Attached Cursor Pointer at top-left corner of the speech bubble */}
            <svg
              aria-hidden="true"
              className="absolute -left-5 -top-5 h-6 w-6 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                className="stroke-white dark:stroke-[#0c0c0f]"
                strokeWidth="6"
                strokeLinejoin="round"
                d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
              />
              <path
                className="fill-black stroke-black dark:fill-white dark:stroke-white"
                strokeWidth="3.5"
                strokeLinejoin="round"
                d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
              />
            </svg>

            {renderBubbleContent()}
          </div>
        </div>
      )}
    </>
  )
}
