import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { easeOut } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { getAssetUrl } from '../../lib/assets'
import { ImageLightboxModal, type LightboxState } from './ImageLightboxModal'
import { soundManager } from '../../lib/sounds'

interface ProjectMediaCarouselProps {
  images: string[]
  alt: string
  category?: string
  autoPlay?: boolean
}

export function ProjectMediaCarousel({ images, alt, category, autoPlay = false }: ProjectMediaCarouselProps) {
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState<Record<number, boolean>>({})
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const go = useCallback(
    (dir: -1 | 1) => {
      soundManager.play('click')
      setIndex((i) => (i + dir + images.length) % images.length)
    },
    [images.length],
  )

  useEffect(() => {
    if (!autoPlay || images.length <= 1 || lightbox !== null) return

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [autoPlay, images.length, index, lightbox])

  const current = images[index]

  const getImageUrl = (path: string) => getAssetUrl(path)

  const openLightbox = (targetIndex: number) => {
    soundManager.play('pop')
    setLightbox({
      images,
      initialIndex: targetIndex,
      title: alt,
      category,
    })
  }

  return (
    <>
      <div className="group/carousel relative aspect-16/10 w-full overflow-hidden bg-[#0c0c10] sm:aspect-video">
        {/* Subtle blurred background backdrop so portrait mobile screenshots look framed and never distort */}
        <img
          src={getImageUrl(current)}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
        />

        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={getImageUrl(current)}
            alt={`${alt} screenshot ${index + 1}`}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: loaded[index] ? 1 : 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            onLoad={() => setLoaded((prev) => ({ ...prev, [index]: true }))}
            onClick={() => openLightbox(index)}
            className="relative z-1 h-full w-full object-contain cursor-zoom-in"
          />
        </AnimatePresence>

        {!loaded[index] && (
          <div className="absolute inset-0 animate-pulse bg-gray-800" aria-hidden />
        )}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-black/15" />

        {/* Inspect Image Hint Button */}
        <button
          type="button"
          onClick={() => openLightbox(index)}
          aria-label={`Inspect ${alt} screenshot ${index + 1} in full resolution`}
          className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-black/70 hover:border-white/50 cursor-pointer"
        >
          <ZoomIn className="h-3.5 w-3.5" />
          <span>Inspect ({index + 1}/{images.length})</span>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur transition-colors hover:bg-black/65 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur transition-colors hover:bg-black/65 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to screenshot ${i + 1}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                    i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80',
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <ImageLightboxModal lightbox={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}
