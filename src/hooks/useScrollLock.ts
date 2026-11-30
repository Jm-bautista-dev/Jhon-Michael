import { useEffect } from 'react'

let activeLockCount = 0
let savedScrollY = 0
let savedOverflow = ''
let savedPosition = ''
let savedTop = ''
let savedWidth = ''

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    if (activeLockCount === 0) {
      savedScrollY = window.scrollY
      const { style } = document.body
      savedOverflow = style.overflow
      savedPosition = style.position
      savedTop = style.top
      savedWidth = style.width

      style.overflow = 'hidden'
      style.position = 'fixed'
      style.top = `-${savedScrollY}px`
      style.width = '100%'
    }

    activeLockCount += 1

    return () => {
      activeLockCount = Math.max(0, activeLockCount - 1)
      if (activeLockCount === 0) {
        const { style } = document.body
        style.overflow = savedOverflow
        style.position = savedPosition
        style.top = savedTop
        style.width = savedWidth
        window.scrollTo(0, savedScrollY)
      }
    }
  }, [locked])
}
