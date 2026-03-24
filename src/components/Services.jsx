import { motion } from 'framer-motion'

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

const services = [
  {
    name: 'Web Development',
    description: 'Pixel-perfect, performance-first websites that convert visitors into customers across every device.',
    tags: ['E-Commerce', 'Landing Pages', 'Custom Builds'],
  },
  {
    name: 'AI Automation',
    description: 'Deploy intelligent systems that automate repetitive tasks, qualify leads, and operate 24/7.',
    tags: ['Chatbots', 'Workflow Automation', 'AI Agents'],
  },
  {
    name: 'Real Estate & Local',
    description: 'Purpose-built digital solutions for property professionals and local service businesses.',
    tags: ['Property Listings', 'Lead Capture', 'Booking'],
  },
  {
    name: 'E-Commerce Stores',
    description: 'End-to-end store builds and optimisations that drive revenue and repeat purchases.',
    tags: ['Shopify', 'WooCommerce', 'Custom Stores'],
  },
  {
    name: 'Backend & Integrations',
    description: 'Seamless connectivity between your tools, CRMs, and data sources — built to scale.',
    tags: ['API Connections', 'CRM Automation', 'Data Pipelines'],
  },
  {
    name: 'AI Strategy & Training',
    description: 'Hands-on roadmapping and workshops that help your team adopt AI tools confidently.',
    tags: ['Roadmapping', 'Tool Selection', 'Team Workshops'],
  },
]

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#18181b] border border-white/[0.07] rounded-2xl p-6 hover:border-white/15 transition-colors duration-300 flex flex-col gap-4"
    >
      <h3 className="text-[#f0f0f2] font-semibold text-lg">{service.name}</h3>
      <p className="text-white/40 text-sm leading-relaxed flex-1">{service.description}</p>
      <div className="flex flex-wrap gap-2 pt-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <SectionLabel text="Our Services" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            What we specialize in.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.name} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
