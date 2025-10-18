import { motion } from 'framer-motion'
import Reveal from '../animations/Reveal'
import SectionHeading from '../ui/SectionHeading'

const achievements = [
  {
    title: 'Ranked #1 for 48 high-intent keywords',
    description:
      'Scaled a fintech brand across 3 continents by merging technical SEO deep-dives with hyper-localized content architecture.',
    badge: 'Case Study: Fintech Velocity',
  },
  {
    title: 'Lifted organic traffic by 320% in 7 months',
    description:
      'Rebuilt a B2B SaaS funnel with data-led content matrices, intent clustering, and surfacing high-value UX signals.',
    badge: 'Case Study: SaaS Resonance',
  },
  {
    title: 'Achieved +68% conversion from organic channels',
    description:
      'Crafted an ecommerce growth engine grounded in structured data, CRO alignment, and experience analytics.',
    badge: 'Case Study: Atlas Commerce',
  },
]

const certificates = [
  {
    issuer: 'Google Analytics',
    title: 'GA4 Advanced Analytics',
    year: '2024',
  },
  {
    issuer: 'Semrush Academy',
    title: 'Technical SEO Mastery',
    year: '2023',
  },
  {
    issuer: 'HubSpot',
    title: 'Inbound & Advanced SEO Strategy',
    year: '2022',
  },
]

function About() {
  return (
    <section id="about" className="relative px-6 sm:px-12 md:px-24">
      <div className="rounded-[40px] border border-white/5 bg-gradient-to-br from-white/4 via-white/1 to-white/2 p-12 backdrop-blur-2xl">
        <SectionHeading
          eyebrow="About"
          title="Shaping search ecosystems that unlock exponential business value"
          description="For 3 years, I've helped brands decode search intent, align teams around growth funnels, and build SEO operations that scale with precision."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.title} delay={0.1 * index}>
                <motion.div
                  className="gradient-border card-blur rounded-3xl p-8"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-xs uppercase tracking-[0.35em] text-ember/60">{achievement.badge}</span>
                  <h3 className="mt-4 font-display text-2xl text-white">{achievement.title}</h3>
                  <p className="mt-4 text-sm text-mist/80">{achievement.description}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-8">
            <Reveal delay={0.2}>
              <div className="gradient-border card-blur rounded-3xl p-6">
                <span className="text-xs uppercase tracking-[0.35em] text-ember/60">Mindset</span>
                <p className="mt-4 text-lg text-white/90">
                  I architect SEO frameworks that act as revenue accelerators — optimizing structure, authority, and experience to build sustainable visibility.
                </p>
                <p className="mt-4 text-sm text-mist/70">
                  From enterprise migrations to local domination plays, every engagement begins with understanding the brand's audience and data signatures.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="gradient-border card-blur rounded-3xl p-6">
                <span className="text-xs uppercase tracking-[0.35em] text-ember/60">Certifications</span>
                <div className="mt-6 space-y-5">
                  {certificates.map((certificate) => (
                    <div key={certificate.title} className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white/90">{certificate.title}</p>
                        <p className="text-xs uppercase tracking-[0.3em] text-mist/60">{certificate.issuer}</p>
                      </div>
                      <span className="rounded-full border border-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-mist/60">
                        {certificate.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About