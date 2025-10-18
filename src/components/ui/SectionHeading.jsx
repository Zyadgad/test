import { motion } from 'framer-motion'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-6">
      <motion.span
        className="inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-ember/80"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        viewport={{ once: true, amount: 0.6 }}
      >
        <span className="h-[1px] w-8 bg-gradient-to-r from-ember to-transparent" />
        {eyebrow}
      </motion.span>
      <motion.span
        className="block h-[1px] w-24 bg-gradient-to-r from-white/40 via-ember/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.6 }}
      />
      <motion.h2
        className="font-display text-4xl text-white sm:text-5xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="max-w-2xl text-base text-mist/80"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

export default SectionHeading