import { motion } from 'framer-motion'

function Footer() {
  return (
    <footer className="mt-24 px-6 pb-16 sm:px-12 md:px-24">
      <div className="rounded-[32px] border border-white/5 bg-black/30 p-8 backdrop-blur-xl">
        <div className="flex flex-col gap-8 text-sm text-mist/60 md:flex-row md:items-center md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.4 }}
          >
            © {new Date().getFullYear()} Zyad Gad. All rights reserved.
          </motion.div>
          <motion.div
            className="flex items-center gap-6 uppercase tracking-[0.3em]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <a href="#about" className="text-white/60 transition hover:text-white">
              About
            </a>
            <a href="#case-studies" className="text-white/60 transition hover:text-white">
              Work
            </a>
            <a href="#contact" className="text-white/60 transition hover:text-white">
              Contact
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer