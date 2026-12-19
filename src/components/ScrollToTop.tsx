import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      // Pages load lazily, so the target may not exist yet: keep looking for up to three seconds.
      const giveUpAt = performance.now() + 3000
      let frame = 0
      const scroll = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        else if (performance.now() < giveUpAt) frame = requestAnimationFrame(scroll)
      }
      frame = requestAnimationFrame(scroll)
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
