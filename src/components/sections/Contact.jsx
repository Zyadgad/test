import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const contactLinks = [
  {
    label: 'Email',
    value: 'hello@zyadgad.com',
    href: 'mailto:hello@zyadgad.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/zyadgad',
    href: 'https://www.linkedin.com/in/zyadgad',
  },
  {
    label: 'Calendly',
    value: 'Book a strategy call',
    href: '#',
  },
]

function Contact() {
  return (
    <section id="contact" className="relative px-6 sm:px-12 md:px-24">
      <div className="overflow-hidden rounded-[40px] border border-white/5 bg-black/35 p-12 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -top-40 right-[-20%] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-ember/25 via-emberAlt/20 to-transparent blur-3xl" />

        <SectionHeading
          eyebrow="Let’s work"
          title="Ready to engineer your next wave of organic growth?"
          description="Let’s architect a roadmap tailored to your revenue goals, search landscape, and operational capacity."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            className="gradient-border card-blur rounded-[32px] p-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-lg text-white/85">
              Share a snapshot of your current SEO challenges and the growth outcomes you’re chasing. I’ll respond within 24 hours with a tailored next step.
            </p>
            <form className="mt-8 space-y-6">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-mist/60">Name</label>
                <input
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-ember/60 focus:outline-none"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-mist/60">Email</label>
                <input
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-ember/60 focus:outline-none"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-mist/60">Project Vision</label>
                <textarea
                  className="mt-2 h-32 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-ember/60 focus:outline-none"
                  placeholder="Where do you need SEO to take you?"
                />
              </div>
              <motion.button
                type="submit"
                className="magnetic w-full rounded-full bg-gradient-to-r from-ember to-emberAlt px-6 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-night shadow-glow"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            className="gradient-border card-blur rounded-[32px] p-10"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-mist/60">Direct channels</p>
            <div className="mt-6 space-y-6">
              {contactLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-6 py-4 text-white/80 transition hover:border-white/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-ember/70">{link.label}</p>
                    <p className="mt-2 text-sm">{link.value}</p>
                  </div>
                  <span className="text-xl transition group-hover:translate-x-1">→</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-6 text-sm text-mist/70">
              Currently collaborating with brands across Europe, GCC, and North America. Remote-first, with on-site strategy sprints available.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact