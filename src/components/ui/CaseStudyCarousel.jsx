import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CaseStudyCarousel = ({ cases, onSelectCase }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const dragX = useRef(0);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 5000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + cases.length) % cases.length);
  };

  const handleDragEnd = (e, info) => {
    const swipe = swipePower(info.offset.x, info.velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold) {
      paginate(-1);
    }
  };

  const nextCase = () => paginate(1);
  const prevCase = () => paginate(-1);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Carousel Container */}
      <div className="relative w-full max-w-4xl h-full overflow-hidden rounded-[28px] border border-white/10">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
            }}
            drag="x"
            dragElastic={0.2}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(5,5,5,0.5), rgba(5,5,5,0.3)), url(${cases[current].image})`,
              }}
              onClick={() => onSelectCase(cases[current])}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />

              {/* Case Study Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute inset-0 flex flex-col justify-between p-6 md:p-12 text-white cursor-pointer hover:bg-ember/5 transition-colors"
              >
                {/* Header */}
                <div>
                  <motion.span
                    className="text-xs uppercase tracking-[0.35em] text-ember/70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {cases[current].industry}
                  </motion.span>
                </div>

                {/* Content */}
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-3">
                      {cases[current].title}
                    </h2>
                    <p className="text-base md:text-lg text-mist/90 max-w-2xl">
                      {cases[current].headline}
                    </p>
                  </div>

                  {/* Quick Results Preview */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {cases[current].results.slice(0, 3).map((result, idx) => (
                      <motion.div
                        key={idx}
                        className="border border-white/10 rounded-xl p-3 backdrop-blur-sm bg-white/5"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + idx * 0.1 }}
                      >
                        <p className="text-xs text-mist/70 uppercase tracking-[0.2em]">
                          Result {idx + 1}
                        </p>
                        <p className="text-ember font-bold text-sm md:text-base mt-1">
                          {result.split(":")[0]}
                        </p>
                        <p className="text-white/80 text-xs mt-1">
                          {result.split(":")[1]}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ x: 6 }}
                    className="inline-flex items-center gap-2 text-ember/80 hover:text-ember font-semibold text-sm uppercase tracking-[0.3em]"
                  >
                    <span>View Full Details</span>
                    <span className="text-lg">→</span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons - Hidden on mobile, visible on tablet+ */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevCase}
          className="hidden md:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-ember/80 hover:bg-ember text-white items-center justify-center backdrop-blur-sm transition-all shadow-lg"
          aria-label="Previous case"
        >
          ←
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextCase}
          className="hidden md:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-ember/80 hover:bg-ember text-white items-center justify-center backdrop-blur-sm transition-all shadow-lg"
          aria-label="Next case"
        >
          →
        </motion.button>

        {/* Slide Counter - Adjusted for mobile */}
        <motion.div 
          className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 z-20 backdrop-blur-md bg-black/60 rounded-full px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-white/80"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-ember font-bold">{current + 1}</span> / {cases.length}
        </motion.div>
      </div>


    </div>
  );
};

export default CaseStudyCarousel;