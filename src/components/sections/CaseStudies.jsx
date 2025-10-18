import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const studies = [
  {
    id: 'atlas-commerce',
    title: 'Atlas Commerce',
    industry: 'Global Retail',
    before: '4.8k/mo organic visits',
    after: '21.4k/mo organic visits',
    highlight: '+346% organic revenue',
    description:
      'Full technical overhaul, structured data architecture, and growth-focused content pipeline increasing multi-region performance.',
    stack: ['Technical SEO', 'Entity Schema', 'Content Clusters', 'CRO'],
    color: 'from-amber-500/70 to-amber-700/30',
  },
  {
    id: 'spectrum-data',
    title: 'Spectrum Data Cloud',
    industry: 'B2B SaaS',
    before: '31 priority keywords ranked >35',
    after: '18 priority keywords ranked Top 3',
    highlight: '+288% trial conversions',
    description:
      'Intent segmentation, knowledge graph optimization, and multi-touch lead funnels generating high-value inbound demand.',
    stack: ['Keyword Intelligence', 'Topic Authority', 'Workflow Automation', 'Analytics'],
    color: 'from-blue-500/70 to-purple-700/30',
  },
  {
    id: 'fintech-velocity',
    title: 'Fintech Velocity',
    industry: 'FinTech',
    before: 'High acquisition cost from paid ads',
    after: 'Search > Paid conversions',
    highlight: '-42% cost per acquired lead',
    description:
      'Growth playbook combining technical cleanup, experience metrics, and data-backed content sprints resulting in brand-first search visibility.',
    stack: ['Site Architecture', 'Core Web Vitals', 'Content Strategy', 'Analytics'],
    color: 'from-emerald-500/70 to-cyan-700/30',
  },
]

const cardVariants = {
  initial: { opacity: 0, y: 60, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}

function CaseStudies() {
  return (
    <section id="case-studies" className="relative px-6 sm:px-12 md:px-24">
      <div className="rounded-[40px] border border-white/5 bg-gradient-to-br from-white/4 via-white/1 to-white/2 p-12 backdrop-blur-2xl">
        <SectionHeading
          eyebrow="Case Studies"
          title="Handcrafted SEO growth engines for ambitious brands"
          description="Every engagement is built on a precise blueprint — from site diagnostics and search intent matrices to authority sculpting and experience refinement."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {studies.map((study, index) => (
            <motion.article
              key={study.id}
              className="gradient-border relative rounded-[28px] border border-white/5 bg-black/20 p-[1px]"
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="card-blur relative rounded-[28px] p-8">
                <div
                  className={`pointer-events-none absolute inset-0 -z-[1] rounded-[28px] bg-gradient-to-br ${study.color} opacity-40 blur-3xl`}
                />
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-mist/60">
                  <span>{study.industry}</span>
                  <span>{study.highlight}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl text-white">{study.title}</h3>
                <p className="mt-4 text-sm text-mist/80">{study.description}</p>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ember/70">
                    <div className="h-[1px] w-6 bg-gradient-to-r from-ember to-transparent" />
                    Before vs After
                  </div>
                  <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
                    <div className="flex justify-between text-mist/70">
                      <span>Before</span>
                      <span>{study.before}</span>
                    </div>
                    <div className="flex justify-between text-white">
                      <span>After</span>
                      <span>{study.after}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {study.stack.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 px-4 py-1 text-[11px] uppercase tracking-[0.3em] text-mist/70"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <motion.div
                  className="mt-6 inline-flex items-center gap-2 text-sm text-ember/80"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-xs uppercase tracking-[0.3em]">View full journey</span>
                  <span className="text-lg">→</span>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CaseStudies