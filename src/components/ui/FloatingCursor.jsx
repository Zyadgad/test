import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useSpring } from 'framer-motion'

function FloatingCursor() {
  const ringTargetX = useMotionValue(-120)
  const ringTargetY = useMotionValue(-120)
  const ringX = useSpring(ringTargetX, { stiffness: 160, damping: 28, mass: 0.6 })
  const ringY = useSpring(ringTargetY, { stiffness: 160, damping: 28, mass: 0.6 })

  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const dotAnimations = useRef({ x: null, y: null })

  useEffect(() => {
    const updatePosition = (clientX, clientY) => {
      ringTargetX.set(clientX - 40)
      ringTargetY.set(clientY - 40)

      const dotTargetX = clientX - 5
      const dotTargetY = clientY - 5

      dotAnimations.current.x?.stop()
      dotAnimations.current.y?.stop()

      dotAnimations.current.x = animate(dotX, dotTargetX, {
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
      })

      dotAnimations.current.y = animate(dotY, dotTargetY, {
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
      })
    }

    const handleMouseMove = (event) => updatePosition(event.clientX, event.clientY)

    const handleTouchMove = (event) => {
      if (event.touches.length === 0) return
      const { clientX, clientY } = event.touches[0]
      updatePosition(clientX, clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
      dotAnimations.current.x?.stop()
      dotAnimations.current.y?.stop()
    }
  }, [dotX, dotY, ringTargetX, ringTargetY])

  return (
    <>
      <motion.div
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[999] hidden md:block"
        style={{ translateX: ringX, translateY: ringY }}
      />
      <motion.div
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[999] hidden md:block"
        style={{ translateX: dotX, translateY: dotY }}
      />
    </>
  )
}

export default FloatingCursor