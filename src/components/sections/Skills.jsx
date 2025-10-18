import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const skills = [
  {
    title: 'Technical SEO',
    percent: 94,
    description: 'Crawling, indexation, architecture, Core Web Vitals, structured data & log file insights.',
  },
  {
    title: 'Content Intelligence',
    percent: 91,
    description: 'Topic clusters, semantic search signals, SERP opportunity mapping, content gap modelling.',
  },
  {
    title: 'Authority & Backlinks',
    percent: 88,
    description: 'Digital PR frameworks, link velocity planning, entity-based outreach & relationship funnels.',
  },
  {
    title: 'Analytics & Experimentation',
    percent: 93,
    description: 'Measurement architecture, GA4, Looker dashboards, experimentation loops & reporting cadences.',
  },
]

const tools = [
  'GA4',
  'Search Console',
  'Semrush',
  'Ahrefs',
  'Screaming Frog',
  'Oncrawl',
  'Looker Studio',
  'ContentKing',
]

function CircularMeter({ percent }) {
  const radius = 68
  const stroke = 10
  const normalizedRadius = radius - stroke * 1.6
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (percent / 100) * circumference

  return (
    <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
      <circle
        stroke="rgba(255, 255, 255, 0.08)"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset: 0 }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke="url(#gradient)"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset, transition: 'stroke-dashoffset 1.6s ease' }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6A00" />
          <stop offset="100%" stopColor="#FF9A3C" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function Skills() {
  return (
    <section id="skills" className="relative px-6 sm:px-12 md:px-24">
      <div className="rounded-[40px] border border-white/5 bg-gradient-to-br from-white/4 via-white/1 to-white/2 p-12 backdrop-blur-2xl">
        <SectionHeading
          eyebrow="Expertise"
          title="Precision across the full SEO spectrum"
          description="Every lever — from technical signals to authority mechanics — is orchestrated to elevate search performance and business KPIs."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                className="gradient-border card-blur flex flex-col justify-between rounded-3xl p-8"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.45 }}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <CircularMeter percent={skill.percent} />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-semibold text-white">
                          {skill.percent}%
                        </div>
                      </div>
                    </div>
                    <h3 className="font-display text-lg text-white leading-tight">{skill.title}</h3>
                  </div>
                  <p className="text-sm text-mist/75 leading-relaxed break-words">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="gradient-border card-blur flex h-full flex-col justify-between rounded-3xl p-10"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <div>
              <span className="text-xs uppercase tracking-[0.35em] text-ember/60">Toolkit</span>
              <h4 className="mt-4 font-display text-2xl text-white">Systems-based SEO execution</h4>
              <p className="mt-4 text-sm text-mist/70">
                Deploying proprietary frameworks and integrated workflows to align growth, product, and marketing teams toward unified SEO momentum.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <motion.span
                  key={tool}
                  className="rounded-full border border-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-mist/70"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills