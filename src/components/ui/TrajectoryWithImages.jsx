import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * TrajectoryWithImages Component
 * Displays career journey with parallax scrolling images
 * @param {Array} data - Array of trajectory items with title, subtitle, content, images
 * @param {string} title - Section title
 * @param {string} description - Section description
 * @param {string} eyebrow - Label above title
 */
export const TrajectoryWithImages = ({ data, title, description, eyebrow }) => {
  const containerRef = useRef(null)
  const [itemHeights, setItemHeights] = useState({})

  // Calculate scroll progress for each item
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  return (
    <section
      ref={containerRef}
      className="relative px-6 sm:px-12 md:px-24 py-20"
    >
      {/* Header */}
      <div className="max-w-4xl mb-20">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.3em] text-ember/70 mb-4">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {title}
          </h2>
        )}
        {description && (
          <p className="text-lg text-mist/80">
            {description}
          </p>
        )}
      </div>

      {/* Timeline Items */}
      <div className="space-y-40 md:space-y-64">
        {data.map((item, index) => (
          <TrajectoryItemWithImages
            key={`${item.title}-${index}`}
            item={item}
            index={index}
            totalItems={data.length}
          />
        ))}
      </div>
    </section>
  )
}

/**
 * Individual Trajectory Item with Parallax Images
 */
function TrajectoryItemWithImages({ item, index, totalItems }) {
  const itemRef = useRef(null)
  const imagesRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start 50%', 'end 50%'],
  })

  // Parallax effect for images - they move slower than scroll
  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.div
      ref={itemRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Left: Content */}
      <div className="order-2 md:order-1">
        <div className="sticky top-32">
          <div className="mb-8">
            <h3 className="text-6xl md:text-7xl font-bold text-ember mb-2">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-xl md:text-2xl font-semibold text-white">
                {item.subtitle}
              </p>
            )}
          </div>

          <div className="space-y-6">
            {typeof item.content === 'string' ? (
              <p className="text-base md:text-lg text-mist/80 leading-relaxed max-w-md">
                {item.content}
              </p>
            ) : (
              item.content
            )}

            {item.company && (
              <div className="pt-6 border-t border-white/10">
                <p className="text-sm uppercase tracking-[0.2em] text-mist/60 mb-2">
                  Company
                </p>
                <p className="text-lg font-semibold text-white">
                  {item.company}
                </p>
              </div>
            )}

            {item.tags && (
              <div className="pt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-ember/20 text-ember/80 rounded-full text-xs uppercase tracking-[0.15em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right: Images with Parallax and Connecting Lines */}
      <motion.div
        ref={imagesRef}
        className="order-1 md:order-2 relative"
        style={{ opacity: imageOpacity }}
      >
        {/* 2 IMAGES - NO LINES (2025) */}
        {item.images?.length === 2 && (
          <div className="relative h-96 md:h-[600px]">
            {/* Image 1 - Top/Left */}
            {item.images?.[0] && (
              <motion.div
                className="absolute top-0 left-0 w-48 md:w-72 h-56 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                style={{
                  y: useTransform(imageY, (value) => value * 0.6),
                }}
              >
                <img
                  src={item.images[0]}
                  alt={`${item.title} project 1`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            )}

            {/* Image 2 - Bottom/Right */}
            {item.images?.[1] && (
              <motion.div
                className="absolute bottom-0 right-0 w-48 md:w-72 h-56 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                style={{
                  y: useTransform(imageY, (value) => value * 1.2),
                }}
              >
                <img
                  src={item.images[1]}
                  alt={`${item.title} project 2`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            )}

            {/* Decorative glow */}
            {index < 2 && (
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-ember/20 rounded-full blur-3xl -z-10 pointer-events-none" />
            )}
          </div>
        )}

        {/* 3 IMAGES - ONE CONNECTING LINE (2024) */}
        {item.images?.length === 3 && (
          <div className="relative w-full h-80 md:h-96">
            {/* SVG Connecting Line */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 400 320"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b5b" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ff6b5b" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ff6b5b" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              {/* Horizontal line connecting all 3 images */}
              <line
                x1="60"
                y1="160"
                x2="340"
                y2="160"
                stroke="url(#lineGradient3)"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            </svg>

            {/* Image 1 - Left */}
            {item.images?.[0] && (
              <motion.div
                className="absolute top-1/2 left-0 -translate-y-1/2 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.5) }}
              >
                <motion.img
                  src={item.images[0]}
                  alt={`${item.title} project 1`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Image 2 - Center */}
            {item.images?.[1] && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.7) }}
              >
                <motion.img
                  src={item.images[1]}
                  alt={`${item.title} project 2`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Image 3 - Right */}
            {item.images?.[2] && (
              <motion.div
                className="absolute top-1/2 right-0 -translate-y-1/2 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.9) }}
              >
                <motion.img
                  src={item.images[2]}
                  alt={`${item.title} project 3`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}
          </div>
        )}

        {/* 4 IMAGES - FOUR CONNECTING LINES (2023) */}
        {item.images?.length === 4 && (
          <div className="relative w-full h-64 md:h-80">
            {/* SVG Connecting Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 400 320"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="lineGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b5b" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ff6b5b" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ff6b5b" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* Top-left to Top-right */}
              <line
                x1="60"
                y1="50"
                x2="340"
                y2="50"
                stroke="url(#lineGradient4)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
              />

              {/* Top-left to Bottom-left */}
              <line
                x1="60"
                y1="50"
                x2="60"
                y2="270"
                stroke="url(#lineGradient4)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
              />

              {/* Top-right to Bottom-right */}
              <line
                x1="340"
                y1="50"
                x2="340"
                y2="270"
                stroke="url(#lineGradient4)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
              />

              {/* Bottom-left to Bottom-right */}
              <line
                x1="60"
                y1="270"
                x2="340"
                y2="270"
                stroke="url(#lineGradient4)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
              />
            </svg>

            {/* Image 1 - Top Left */}
            {item.images?.[0] && (
              <motion.div
                className="absolute top-0 left-0 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.5) }}
              >
                <motion.img
                  src={item.images[0]}
                  alt={`${item.title} project 1`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Image 2 - Top Right */}
            {item.images?.[1] && (
              <motion.div
                className="absolute top-0 right-0 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.7) }}
              >
                <motion.img
                  src={item.images[1]}
                  alt={`${item.title} project 2`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Image 3 - Bottom Left */}
            {item.images?.[2] && (
              <motion.div
                className="absolute bottom-0 left-0 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 0.9) }}
              >
                <motion.img
                  src={item.images[2]}
                  alt={`${item.title} project 3`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Image 4 - Bottom Right */}
            {item.images?.[3] && (
              <motion.div
                className="absolute bottom-0 right-0 w-28 md:w-32 h-32 md:h-36 rounded-lg overflow-hidden border border-ember/30 shadow-lg hover:border-ember/60 transition-all duration-300"
                style={{ y: useTransform(imageY, (value) => value * 1.1) }}
              >
                <motion.img
                  src={item.images[3]}
                  alt={`${item.title} project 4`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            )}

            {/* Decorative glow effect */}
            {index < 2 && (
              <>
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-ember/15 rounded-full blur-3xl -z-10 pointer-events-none" />
                <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
              </>
            )}
          </div>
        )}
      </motion.div>

      {/* Divider - only show between items */}
      {index < 2 && (
        <div className="md:col-span-2 mt-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      )}
    </motion.div>
  )
}

export default TrajectoryWithImages