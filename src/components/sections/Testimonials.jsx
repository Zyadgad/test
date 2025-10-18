import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const highlights = [
  { value: '+300%', label: 'Average organic traffic lift in 6 months' },
  { value: '3.2x', label: 'Increase in search-driven revenue' },
  { value: '92%', label: 'Client retention over 3 years' },
]

const testimonials = [
  {
    quote:
      'Zyad re-engineered our search presence from the inside out. The level of insight and precision across technical fixes, content strategy, and analytics was unmatched.',
    name: 'Layla Al-Mansour',
    role: 'CMO, Atlas Commerce',
  },
  {
    quote:
      'Within 90 days we saw a 4x increase in qualified leads purely from organic search. Zyad turned our SEO roadmap into a revenue-generating engine.',
    name: 'Patrick Gomez',
    role: 'Growth Lead, Spectrum Data Cloud',
  },
  {
    quote:
      'The clarity Zyad brought to our intent mapping and experience scoring frameworks transformed how we prioritize marketing initiatives.',
    name: 'Maya Hassan',
    role: 'Head of Marketing, Fintech Velocity',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="relative px-6 sm:px-12 md:px-24">
      <div className="rounded-[40px] border border-white/5 bg-gradient-to-br from-white/4 via-white/1 to-white/2 p-12 backdrop-blur-2xl">
        <SectionHeading
          eyebrow="Results"
          title="Growth stories fueled by data and obsession with performance"
          description="The metrics below are the outcome of deep partnerships that combine measurement architecture, cross-functional alignment, and relentless iteration."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-6 sm:grid-cols-3">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.label}
                className="gradient-border card-blur rounded-3xl p-6"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <p className="text-4xl font-semibold text-white">{highlight.value}</p>
                <p className="mt-4 text-sm text-mist/70">{highlight.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="relative space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.blockquote
                key={testimonial.name}
                className="gradient-border card-blur rounded-3xl p-8 text-base text-mist/80"
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 80 }}
                transition={{ duration: 1.1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.35 }}
              >
                “{testimonial.quote}”
                <footer className="mt-6 text-sm text-white/80">
                  <span className="font-semibold">{testimonial.name}</span> — {testimonial.role}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials