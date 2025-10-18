import React, { useState } from "react";
import { ContainerScroll } from "../ui/ContainerScroll";
import CaseStudyCarousel from "../ui/CaseStudyCarousel";
import CaseStudyModal from "../ui/CaseStudyModal";
import { motion } from "framer-motion";

const caseStudies = [
  {
    id: 1,
    title: "Atlas Commerce",
    headline: "Scaled multi-region domination with entity-first architecture.",
    industry: "Global Retail",
    year: "2023",
    image: "/textures/case-atlas.jpg",
    description:
      "Atlas Commerce, a global retail powerhouse, needed to establish search dominance across multiple regions while managing complex product catalogs and seasonality. We implemented a sophisticated entity-first architecture combined with regional content clusters.",
    before: "4.8k/mo organic visits",
    after: "21.4k/mo organic visits",
    growth: "+346% organic revenue",
    highlight: "+346% Organic Revenue Growth",
    duration: "9 months",
    results: [
      "+346% organic revenue in 9 months",
      "4.5x lift in top 3 rankings",
      "Bounce rate reduced by 28%",
      "Average session duration increased by 156%",
    ],
    strategy: [
      "Rebuilt site architecture around regional entity graph with hreflang automation.",
      "Launched 48 precision content clusters tuned to buying intent and seasonality.",
      "Orchestrated Core Web Vitals sprints with engineering to unlock crawl budget.",
      "Implemented dynamic schema markup for 10,000+ product variations.",
    ],
    stack: ["Technical SEO", "Entity Schema", "Content Clusters", "CRO", "Core Web Vitals"],
  },
  {
    id: 2,
    title: "Spectrum Data Cloud",
    headline: "Repositioned trial funnel with experience-driven SEO ops.",
    industry: "B2B SaaS",
    year: "2023",
    image: "/textures/case-spectrum.jpg",
    description:
      "Spectrum needed to accelerate their B2B trial conversions while competing in an oversaturated SaaS market. We developed an intent-led SEO strategy that aligned perfectly with their sales funnel.",
    before: "31 priority keywords ranked below position 35",
    after: "18 priority keywords ranked Top 3",
    growth: "+288% trial conversions",
    highlight: "+288% Trial Conversions QoQ",
    duration: "6 months",
    results: [
      "+288% trial conversions QoQ",
      "Priority keywords in Top 3 grew from 6 to 18",
      "Lead velocity up by 2.7x",
      "Demo request volume increased 340%",
      "CPC reduced by 62% through organic substitution",
    ],
    strategy: [
      "Operationalized intent-led knowledge hubs mapped to buyer journeys.",
      "Activated programmatic schema and internal link sculpting to boost authority.",
      "Embedded experimentation cadence with product marketing to accelerate learnings.",
      "Built custom dashboards for real-time keyword tracking and win rate analysis.",
    ],
    stack: ["Keyword Intelligence", "Topic Authority", "Workflow Automation", "Analytics"],
  },
  {
    id: 3,
    title: "Fintech Velocity",
    headline: "Shifted acquisition mix from paid reliance to search-first growth.",
    industry: "FinTech",
    year: "2023",
    image: "/textures/case-velocity.jpg",
    description:
      "Fintech Velocity was spending heavily on PPC to drive conversions. We repositioned their SEO strategy to become the primary acquisition channel, reducing marketing overhead while improving conversion quality.",
    before: "High acquisition cost from paid ads",
    after: "Search > Paid conversions",
    growth: "-42% cost per acquired lead",
    highlight: "-42% Cost Per Acquired Lead",
    duration: "5 months",
    results: [
      "-42% cost per acquired lead",
      "Search surpassed paid conversions in 5 months",
      "NPS improved from 21 → 47",
      "Revenue per visitor increased by 124%",
      "PPC spend reduced by $340k annually",
    ],
    strategy: [
      "Resolved technical debt and launchpad migrations without index volatility.",
      "Built revenue-backed content pillars tied to product feature adoption.",
      "Instrumented analytics + attribution to connect SEO inputs with pipeline.",
      "Implemented conversion rate optimization on landing pages.",
    ],
    stack: ["Site Architecture", "Core Web Vitals", "Content Strategy", "Analytics"],
  },
  {
    id: 4,
    title: "Market Innovations",
    headline: "Built authority from zero to market leader in 18 months.",
    industry: "Enterprise Software",
    year: "2022",
    image: "/textures/case-atlas.jpg",
    description:
      "A new market entrant needed to establish credibility and authority in a competitive SaaS space. We developed a comprehensive content strategy that positioned them as thought leaders.",
    before: "Zero organic visibility",
    after: "Top 10 for 120+ keywords",
    growth: "+1,250% organic traffic",
    highlight: "+1,250% Organic Traffic",
    duration: "18 months",
    results: [
      "+1,250% organic traffic YoY",
      "Top 10 for 120+ competitive keywords",
      "Organic leads became primary sales channel",
      "Brand authority score increased 8x",
    ],
    strategy: [
      "Created 200+ high-quality cornerstone content pieces.",
      "Built proprietary research and original data studies.",
      "Established thought leadership through expert content.",
    ],
    stack: ["Content Marketing", "Link Building", "PR", "Thought Leadership"],
  },
  {
    id: 5,
    title: "E-Commerce Growth Co",
    headline: "Scaled operations to 40+ international markets.",
    industry: "E-Commerce",
    year: "2022",
    image: "/textures/case-spectrum.jpg",
    description:
      "An e-commerce platform needed SEO strategies adapted for 40+ international markets with different languages, currencies, and cultural nuances.",
    before: "5 markets, limited international reach",
    after: "40+ markets, coordinated SEO ops",
    growth: "+2,840% international revenue",
    highlight: "+2,840% International Revenue",
    duration: "14 months",
    results: [
      "+2,840% international revenue",
      "Expanded from 5 to 40+ international markets",
      "20+ languages optimized",
      "Market-specific SEO leadership established",
    ],
    strategy: [
      "Implemented geo-targeted content architecture.",
      "Built market-specific keyword research frameworks.",
      "Established local link building partnerships.",
    ],
    stack: ["International SEO", "Hreflang Optimization", "Multi-language Content"],
  },
];

function CaseStudyShowreel() {
  const [selectedCase, setSelectedCase] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCase = (caseStudy) => {
    setSelectedCase(caseStudy);
    setIsModalOpen(true);
  };

  return (
    <section
      id="case-study-saga"
      className="relative overflow-hidden px-6 sm:px-12 md:px-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-ember/20 blur-[140px]" />
        <div className="absolute right-0 top-1/2 h-[320px] w-[320px] rounded-full bg-cyan-500/10 blur-[160px]" />
      </div>

      <ContainerScroll
        titleComponent={
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <span className="text-xs uppercase tracking-[0.35em] text-ember/70">
              Immersive SEO Journeys
            </span>
            <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Case Study Showreel
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-mist/80 sm:text-base">
              Scroll & drag through signature SEO transformations featuring technical precision, content architecture, and measurable outcomes.
            </p>
          </motion.div>
        }
      >
        <CaseStudyCarousel cases={caseStudies} onSelectCase={handleSelectCase} />
      </ContainerScroll>

      {/* Modal for Full Details */}
      <CaseStudyModal
        isOpen={isModalOpen}
        case={selectedCase}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

export default CaseStudyShowreel;