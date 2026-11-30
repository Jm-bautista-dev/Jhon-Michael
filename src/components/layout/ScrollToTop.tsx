import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#\/?/, '')
    if (rawHash && document.getElementById(rawHash)) {
      return
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
