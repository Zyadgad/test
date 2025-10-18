import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const navVariants = {
  initial: { y: -40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
}

const hiddenNavVariants = {
  initial: { y: -40, opacity: 0 },
  animate: { y: -100, opacity: 0, transition: { duration: 0.4 } },
}

function NavigationBar({ sections }) {
  const [hovered, setHovered] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hideNav, setHideNav] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', mobileOpen)
    return () => document.body.classList.remove('overflow-hidden')
  }, [mobileOpen])

  useEffect(() => {
    const showreelElement = document.getElementById('case-study-saga')
    if (!showreelElement) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideNav(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    observer.observe(showreelElement)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      variants={hideNav ? hiddenNavVariants : navVariants}
      initial="initial"
      animate={hideNav ? "animate" : "animate"}
      className="fixed left-0 right-0 top-0 z-40 flex justify-center px-4 pt-6 sm:px-8 sm:pt-8"
    >
      <div className="flex w-full max-w-5xl items-center justify-between">
        <div className="w-8" />

        <nav className="gradient-border card-blur hidden items-center gap-10 rounded-full px-8 py-4 text-sm uppercase tracking-[0.3em] text-mist/90 lg:flex">
          {sections.map((section) => (
            <motion.a
              key={section.id}
              href={`#${section.id}`}
              onMouseEnter={() => setHovered(section.id)}
              onMouseLeave={() => setHovered(null)}
              className="relative"
            >
              {section.label}
              {hovered === section.id && (
                <motion.span
                  layoutId="hover"
                  className="absolute -bottom-2 left-0 h-[1px] w-full bg-gradient-to-r from-ember to-emberAlt"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          className="gradient-border card-blur inline-flex h-12 w-12 items-center justify-center rounded-full text-xs uppercase tracking-[0.32em] text-mist/90 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 h-[2px] w-full bg-white transition-transform duration-300 ${mobileOpen ? 'translate-y-[6px] rotate-45' : '-translate-y-[4px]'}`}
            />
            <span className={`absolute left-0 h-[2px] w-full bg-white transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span
              className={`absolute left-0 h-[2px] w-full bg-white transition-transform duration-300 ${mobileOpen ? '-translate-y-[6px] -rotate-45' : 'translate-y-[4px]'}`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black/80 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-28 w-[min(90%,360px)] -translate-x-1/2 space-y-4 rounded-3xl border border-white/10 bg-black/70 p-6 text-sm uppercase tracking-[0.32em] text-white/80 shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-xs tracking-[0.3em] text-mist/80 transition hover:border-white/40 hover:text-white"
                >
                  <span>{section.label}</span>
                  <span className="text-ember">→</span>
                </button>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default NavigationBar