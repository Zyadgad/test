import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const CaseStudyModal = ({ isOpen, case: caseStudy, onClose }) => {
  if (!caseStudy) return null;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 overflow-y-auto"
          >
            <div className="flex items-center justify-center min-h-screen p-3 sm:p-4 md:p-8">
              <motion.div className="relative w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto rounded-[20px] sm:rounded-[32px] border border-white/10 bg-gradient-to-br from-night/95 via-night to-night/95 backdrop-blur-xl shadow-2xl">
                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="absolute right-3 sm:right-4 md:right-6 top-3 sm:top-4 md:top-6 z-10 w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-white/10 hover:bg-ember/30 text-white flex items-center justify-center transition-colors"
                >
                  ✕
                </motion.button>

                {/* Content */}
                <div className="p-4 sm:p-6 md:p-12 space-y-6 sm:space-y-8">
                  {/* Header Image */}
                  <motion.div
                    className="relative h-48 sm:h-64 md:h-96 rounded-[16px] sm:rounded-[24px] overflow-hidden border border-white/10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <img
                      src={caseStudy.image}
                      alt={caseStudy.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
                  </motion.div>

                  {/* Title & Meta */}
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-ember/70 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-ember/30 bg-ember/10">
                        {caseStudy.industry}
                      </span>
                      <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-mist/60">
                        {caseStudy.year || "2024"}
                      </span>
                    </div>

                    <div>
                      <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        {caseStudy.title}
                      </h1>
                      <p className="mt-2 sm:mt-4 text-sm sm:text-base md:text-lg text-mist/80">
                        {caseStudy.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Main Results */}
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {caseStudy.highlight && (
                      <div className="border border-ember/30 rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-ember/10 to-transparent p-4 sm:p-6">
                        <p className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-ember/70 mb-2">
                          Primary Achievement
                        </p>
                        <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ember">
                          {caseStudy.highlight}
                        </p>
                      </div>
                    )}
                    {caseStudy.duration && (
                      <div className="border border-white/10 rounded-[16px] sm:rounded-[20px] bg-white/5 p-4 sm:p-6">
                        <p className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-mist/60 mb-2">
                          Project Duration
                        </p>
                        <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
                          {caseStudy.duration}
                        </p>
                      </div>
                    )}
                  </motion.div>

                  {/* Before & After */}
                  {(caseStudy.before || caseStudy.after) && (
                    <motion.div
                      className="border border-white/10 rounded-[16px] sm:rounded-[24px] bg-white/5 p-4 sm:p-6 md:p-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 }}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-ember/70 mb-4 sm:mb-6">
                        📊 Impact Summary
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                        {caseStudy.before && (
                          <div>
                            <p className="text-xs text-mist/60 uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-1 sm:mb-2">
                              Before
                            </p>
                            <p className="text-sm sm:text-base md:text-lg text-white/80">
                              {caseStudy.before}
                            </p>
                          </div>
                        )}
                        {caseStudy.after && (
                          <div>
                            <p className="text-xs text-mist/60 uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-1 sm:mb-2">
                              After
                            </p>
                            <p className="text-sm sm:text-base md:text-lg font-semibold text-white">
                              {caseStudy.after}
                            </p>
                          </div>
                        )}
                        {caseStudy.growth && (
                          <div>
                            <p className="text-xs text-mist/60 uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-1 sm:mb-2">
                              Growth
                            </p>
                            <p className="text-sm sm:text-base md:text-lg font-bold text-ember">
                              {caseStudy.growth}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Detailed Results */}
                  {caseStudy.results && caseStudy.results.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.35em] text-ember/70 mb-3 sm:mb-4">
                        🎯 Key Results
                      </h3>
                      <div className="space-y-2 sm:space-y-3">
                        {caseStudy.results.map((result, idx) => (
                          <motion.div
                            key={idx}
                            className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-[12px] sm:rounded-[16px] border border-white/10 hover:border-ember/30 hover:bg-ember/5 transition-all"
                            whileHover={{ x: 4 }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + idx * 0.05 }}
                          >
                            <span className="text-ember/80 font-bold text-base sm:text-lg flex-shrink-0">▸</span>
                            <span className="text-mist/80 text-sm sm:text-base">{result}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Strategy/Approach */}
                  {caseStudy.strategy && caseStudy.strategy.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.35 }}
                    >
                      <h3 className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.35em] text-ember/70 mb-3 sm:mb-4">
                        💡 Strategy & Approach
                      </h3>
                      <div className="space-y-2 sm:space-y-3">
                        {caseStudy.strategy.map((item, idx) => (
                          <motion.div
                            key={idx}
                            className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-[12px] sm:rounded-[16px] border border-white/10 bg-white/3 hover:bg-white/5 transition-all"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.35 + idx * 0.05 }}
                          >
                            <span className="text-mist/70 font-bold text-base sm:text-lg flex-shrink-0">▪</span>
                            <span className="text-mist/80 text-sm sm:text-base">{item}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Tech Stack */}
                  {caseStudy.stack && caseStudy.stack.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h3 className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.35em] text-ember/70 mb-3 sm:mb-4">
                        🛠️ Tech Stack & Tools
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {caseStudy.stack.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10 text-xs sm:text-sm text-white/80 hover:border-ember/50 hover:text-ember transition-all"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + idx * 0.05 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* CTA */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={onClose}
                      className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-ember to-emberAlt text-white font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm shadow-lg hover:shadow-ember/50 transition-shadow"
                    >
                      Close
                    </motion.button>
                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/20 text-white font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm hover:border-ember/50 hover:text-ember transition-colors text-center"
                    >
                      Work Together
                    </motion.a>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;