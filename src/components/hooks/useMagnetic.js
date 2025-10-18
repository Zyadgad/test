import { useEffect } from 'react'

function useMagnetic(ref, intensity = 0.2) {
  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (event) => {
      const rect = element.getBoundingClientRect()
      const relX = event.clientX - rect.left - rect.width / 2
      const relY = event.clientY - rect.top - rect.height / 2
      element.style.transform = `translate(${relX * intensity}px, ${relY * intensity}px)`
    }

    const resetTransform = () => {
      element.style.transform = 'translate(0, 0)'
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', resetTransform)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', resetTransform)
    }
  }, [ref, intensity])
}

export default useMagnetic