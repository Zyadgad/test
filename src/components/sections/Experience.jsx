import TrajectoryWithImages from '../ui/TrajectoryWithImages'

function Experience() {
  const trajectoryData = [
    {
      title: '2025',
      subtitle: 'Lead SEO Architect',
      company: 'Atlas Commerce',
      content: 'Scaled global eCommerce brand into new markets, engineered search experience and data-driven content operations spanning 6 languages. Implemented entity-first architecture across 6 regions with hreflang automation.',
      tags: ['Technical SEO', 'Entity Schema', 'Content Clusters'],
      images: ['/textures/case-atlas.jpg', '/textures/case-spectrum.jpg'],
    },
    {
      title: '2024',
      subtitle: 'Senior SEO Strategist',
      company: 'Spectrum Data Cloud',
      content: 'Built intent-driven growth loops combining technical optimization, product-led storytelling, and performance dashboards. Drove +288% trial conversions through keyword strategy and funnel optimization.',
      tags: ['Keyword Intelligence', 'Topic Authority', 'Workflow Automation'],
      images: ['/textures/case-spectrum.jpg', '/textures/case-velocity.jpg'],
    },
    {
      title: '2023',
      subtitle: 'SEO Specialist',
      company: 'Fintech Velocity',
      content: 'Executed full-stack SEO program: architecture refactors, experience metrics, and revenue-aligned measurement frameworks. Shifted acquisition mix from paid to search-first, reducing CAC by 42%.',
      tags: ['Site Architecture', 'Core Web Vitals', 'Content Strategy'],
      images: ['/textures/case-velocity.jpg', '/textures/case-atlas.jpg'],
    },
  ]

  return (
    <section id="experience" className="relative">
      <TrajectoryWithImages
        data={trajectoryData}
        eyebrow="Trajectory"
        title="A growth-centered journey through high-impact SEO transformations"
        description="Each role sharpened my ability to diagnose complex ecosystems, align stakeholders, and deliver measurable outcomes."
      />
    </section>
  )
}

export default Experience