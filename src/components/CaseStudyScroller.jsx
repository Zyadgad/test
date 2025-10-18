import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'

const caseStudyData = [
  {
    id: 'atlas-surge',
    client: 'Atlas Commerce',
    sector: 'Global Retail',
    image: '/textures/case-atlas.jpg',
    headline: 'Scaled multi-region domination with entity-first architecture.',
    strategy: [
      'Rebuilt site architecture around regional entity graph with hreflang automation.',
      'Launched 48 precision content clusters tuned to buying intent and seasonality.',
      'Orchestrated Core Web Vitals sprints with engineering to unlock crawl budget.',
    ],
    results: ['+346% organic revenue in 9 months', '4.5x lift in top 3 rankings', 'Bounce rate reduced by 28%'],
  },
  {
    id: 'spectrum-fuel',
    client: 'Spectrum Data Cloud',
    sector: 'B2B SaaS',
    image: '/textures/case-spectrum.jpg',
    headline: 'Repositioned trial funnel with experience-driven SEO ops.',
    strategy: [
      'Operationalized intent-led knowledge hubs mapped to buyer journeys.',
      'Activated programmatic schema and internal link sculpting to boost authority.',
      'Embedded experimentation cadence with product marketing to accelerate learnings.',
    ],
    results: ['+288% trial conversions QoQ', 'Priority keywords in Top 3 grew from 6 to 18', 'Lead velocity up by 2.7x'],
  },
  {
    id: 'velocity-shift',
    client: 'Fintech Velocity',
    sector: 'FinTech',
    image: '/textures/case-velocity.jpg',
    headline: 'Shifted acquisition mix from paid reliance to search-first growth.',
    strategy: [
      'Resolved technical debt and launchpad migrations without index volatility.',
      'Built revenue-backed content pillars tied to product feature adoption.',
      'Instrumented analytics + attribution to connect SEO inputs with pipeline.',
    ],
    results: ['-42% cost per acquired lead', 'Search surpassed paid conversions in 5 months', 'NPS improved from 21 → 47'],
  },
]

function CaseStudyScroller() {
  const containerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useMotionValueEvent(smoothProgress, 'change', (value) => {
    const section = Math.min(caseStudyData.length - 1, Math.floor(value * caseStudyData.length + 0.0001))
    setActiveIndex(section)
  })

  const gradientStyles = useMemo(
    () => [
      'bg-gradient-to-br from-[#FF6A00]/40 via-transparent to-[#FF9A3C]/30',
      'bg-gradient-to-br from-[#3B82F6]/35 via-transparent to-[#8B5CF6]/30',
      'bg-gradient-to-br from-[#22D3EE]/35 via-transparent to-[#34D399]/30',
    ],
    [],
  )

  useEffect(() => {
    if (!containerRef.current) return
    const scrollToTop = () => {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    window.setTimeout(scrollToTop, 100)
  }, [])

  return (
    <section
      id="case-study-saga"
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32 sm:px-12 md:px-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-ember/20 blur-[140px]" />
        <div className="absolute right-0 top-1/2 h-[320px] w-[320px] rounded-full bg-cyan-500/10 blur-[160px]" />
      </div>

      <div className="sticky top-0 flex min-h-screen w-full max-w-6xl flex-col justify-center gap-16 py-24">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-ember/70">Immersive SEO Journeys</span>
          <h2 className="font-display text-4xl text-white sm:text-5xl">Case Study Showreel</h2>
          <p className="mx-auto max-w-2xl text-sm text-mist/80 sm:text-base">
            Scroll to move through Zyad’s signature SEO transformations. Every panel spotlights the operating model, orchestrated plays, and measurable outcomes.
          </p>
        </div>

        <div className="relative flex h-[540px] w-full items-center justify-center overflow-hidden rounded-[36px] border border-white/5 bg-black/30 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
          {caseStudyData.map((study, index) => {
            const isActive = index === activeIndex

            return (
              <motion.article
                key={study.id}
                className={`absolute inset-0 flex h-full w-full flex-col gap-8 rounded-[36px] p-12 transition-all duration-700 ${gradientStyles[index]} ${index === 0 ? 'origin-left' : index === caseStudyData.length - 1 ? 'origin-right' : 'origin-center'}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid flex-1 gap-10 lg:grid-cols-2">
                  <motion.div
                    className="relative h-full overflow-hidden rounded-[26px] border border-white/10 bg-white/5"
                    initial={{ clipPath: 'inset(20% 40% 20% 40%)' }}
                    animate={{ clipPath: isActive ? 'inset(0% 0% 0% 0%)' : 'inset(20% 40% 20% 40%)' }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `linear-gradient(140deg, rgba(5,5,5,0.45), rgba(5,5,5,0.1)), url(${study.image})` }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between p-6 text-xs uppercase tracking-[0.32em] text-white/70">
                      <span>{study.client}</span>
                      <span>{study.sector}</span>
                    </div>
                  </motion.div>

                  <div className="flex flex-col justify-center">
                    <h3 className="font-display text-2xl text-white sm:text-3xl">{study.headline}</h3>
                    <div className="mt-6 space-y-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.32em] text-ember/70">Key Plays</p>
                        <ul className="mt-3 space-y-2 text-sm text-mist/80">
                          {study.strategy.map((line) => (
                            <li key={line} className="flex gap-2">
                              <span className="text-ember/70">▸</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.32em] text-ember/70">Impact</p>
                        <ul className="mt-3 space-y-2 text-sm text-white/85">
                          {study.results.map((line) => (
                            <li key={line} className="flex gap-2">
                              <span className="text-ember/70">▸</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="flex items-center justify-center gap-3">
          {caseStudyData.map((study, index) => {
            const isActive = index === activeIndex
            return (
              <span
                key={study.id}
                className={`h-2 w-2 rounded-full transition ${isActive ? 'bg-ember shadow-[0_0_20px_rgba(255,106,0,0.7)]' : 'bg-white/20'}`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CaseStudyScroller