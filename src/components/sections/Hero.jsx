import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../animations/Reveal'
import HeroBackground from '../ui/HeroBackground'

const heroTextVariants = {
  hidden: { opacity: 0, y: 80, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
}

const ctaVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1 },
  },
}

const heroStats = [
  {
    label: 'Brands Elevated',
    value: '+45',
    caption: 'from startups to global enterprises',
  },
  {
    label: 'Average Traffic Growth',
    value: '+320%',
    caption: 'driven by strategic roadmaps',
  },
  {
    label: 'Keywords Ranked Top 3',
    value: '280+',
    caption: 'across competitive industries',
  },
]



function Hero() {
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return

    const handlePointer = (clientX, clientY) => {
      const heroRect = hero.getBoundingClientRect()
      const centerX = heroRect.left + heroRect.width / 2
      const centerY = heroRect.top + heroRect.height / 2
      const percentageX = (clientX - centerX) / heroRect.width
      const percentageY = (clientY - centerY) / heroRect.height
      hero.style.setProperty('--rotateX', `${percentageY * 4}deg`)
      hero.style.setProperty('--rotateY', `${percentageX * 8}deg`)
      hero.style.setProperty('--translateX', `${percentageX * 22}px`)
      hero.style.setProperty('--translateY', `${percentageY * 14}px`)
    }

    const handleMouseMove = (event) => {
      handlePointer(event.clientX, event.clientY)
    }

    const handleTouchMove = (event) => {
      if (event.touches.length === 0) return
      const { clientX, clientY } = event.touches[0]
      handlePointer(clientX, clientY)
    }

    const resetTransform = () => {
      hero.style.setProperty('--rotateX', '0deg')
      hero.style.setProperty('--rotateY', '0deg')
      hero.style.setProperty('--translateX', '0px')
      hero.style.setProperty('--translateY', '0px')
    }

    hero.addEventListener('mousemove', handleMouseMove)
    hero.addEventListener('mouseleave', resetTransform)
    hero.addEventListener('touchmove', handleTouchMove, { passive: true })
    hero.addEventListener('touchend', resetTransform)
    hero.addEventListener('touchcancel', resetTransform)

    return () => {
      hero.removeEventListener('mousemove', handleMouseMove)
      hero.removeEventListener('mouseleave', resetTransform)
      hero.removeEventListener('touchmove', handleTouchMove)
      hero.removeEventListener('touchend', resetTransform)
      hero.removeEventListener('touchcancel', resetTransform)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 sm:px-12 md:px-24"
    >
      <HeroBackground />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroTextVariants}
        className="relative z-10 flex flex-col gap-10 items-center justify-center"
      >
        <div className="space-y-6 text-center max-w-4xl">
          <div className="flex items-center justify-center gap-4 text-sm uppercase tracking-[0.35em] text-ember/80">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent via-ember to-transparent" />
            Zyad Gad — SEO Expert
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent via-ember to-transparent" />
          </div>

          <motion.h1 className="font-display text-5xl leading-[1.1] text-white drop-shadow-[0_20px_50px_rgba(255,106,0,0.12)] sm:text-6xl md:text-7xl mx-auto">
            Hi, I’m Zyad Gad — SEO Expert.
          </motion.h1>

          <p className="max-w-2xl text-base text-mist/85 sm:text-lg mx-auto">
            I craft high-performance SEO strategies that fuse technical precision, content architecture, and behavioral
            analytics to position ambitious brands ahead of the curve.
          </p>

          <motion.div variants={ctaVariants} className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <motion.a
              href="#case-studies"
              className="magnetic inline-flex items-center rounded-full bg-gradient-to-r from-ember to-emberAlt px-8 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-night shadow-glow transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              View My Work
            </motion.a>

            <motion.a
              href="#contact"
              className="magnetic inline-flex items-center rounded-full border border-white/10 px-8 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-white/80 backdrop-blur-xl transition hover:border-white/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Let’s Talk
            </motion.a>
          </motion.div>

          <div className="grid gap-4 pt-8 text-sm sm:grid-cols-3 mx-auto max-w-3xl">
            {heroStats.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.15} className="gradient-border card-blur rounded-3xl p-6 w-full">
                <p className="text-ember/80">{item.label}</p>
                <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-mist/65">{item.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

