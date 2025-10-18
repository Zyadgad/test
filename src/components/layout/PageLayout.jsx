import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import FloatingCursor from '../ui/FloatingCursor'
import NavigationBar from '../ui/NavigationBar'

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'skills', label: 'Expertise' },
  { id: 'experience', label: 'Trajectory' },
  { id: 'contact', label: 'Contact' },
]

function PageLayout({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    // Ensure page starts at Hero section (top)
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }, 50)
    
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: true,
      lerp: 0.1,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-night text-white">
      <NavigationBar sections={sections} />
      <FloatingCursor />
      <main className="relative z-10 flex flex-col gap-32 pb-32">{children}</main>
      <div className="pointer-events-none fixed inset-0 z-0 mask-gradient opacity-90">
        <div className="absolute inset-0 bg-grid" />
      </div>
    </div>
  )
}

export default PageLayout