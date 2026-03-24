import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

const projects = [
  {
    title: 'ZUQO',
    description: 'Modern e-commerce storefront for a shoe brand. Clean product pages, smooth checkout flow, and mobile-first design built to convert.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    tags: ['E-Commerce', 'Fashion'],
    liveUrl: 'https://zuqushoe.netlify.app/',
  },
  {
    title: 'The Hazel',
    description: "Lifestyle and fashion brand site with editorial feel. \"Raw Beauty & Everyday Elegance\" — crafted to match the brand's refined identity.",
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80',
    tags: ['E-Commerce', 'Lifestyle'],
    liveUrl: 'https://thehazle.netlify.app/',
  },
  {
    title: 'Cat Cafe',
    description: 'Warm, inviting website for a cat café & restaurant. Showcases the menu, ambiance, and booking experience for this unique concept.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80',
    tags: ['Restaurant', 'Hospitality'],
    liveUrl: 'https://catcaferestuarent.netlify.app/',
  },
  {
    title: 'Nuraniya',
    description: 'Elegant modest fashion retailer. "Light in Modesty, Grace in Every Layer" — a boutique shopping experience with thoughtful UX.',
    image: 'https://emaanbd.com/wp-content/uploads/2025/04/494206032_711028771274565_8136789613331643602_n.jpg',
    tags: ['E-Commerce', 'Fashion'],
    liveUrl: 'https://nuraniye.netlify.app/',
  },
  {
    title: 'Tanvir Rahman Photography',
    description: 'Professional photography portfolio showcasing work across multiple genres. Built to impress clients and drive enquiries.',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=700&q=80',
    tags: ['Portfolio', 'Photography'],
    liveUrl: 'https://tanvirrahmanphotography.netlify.app/',
  },
  {
    title: 'Kebaberie',
    description: 'Brand-forward restaurant site for a kebab eatery. Rich visuals, menu display, and location details that drive foot traffic.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    tags: ['Restaurant', 'Branding'],
    liveUrl: 'https://kebaberie.netlify.app/',
  },
]

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#18181b] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/15 transition-colors duration-300 flex flex-col"
    >
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-52 object-cover block group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-[#f0f0f2] font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed flex-1">{project.description}</p>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/40 text-xs hover:text-white/75 transition-colors mt-4"
          >
            View live
            <ExternalLink size={11} />
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <SectionLabel text="Case Studies" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            Some of our work.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
