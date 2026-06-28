import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects, CATEGORIES } from '../data/projects'

// ─── Project Card ────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false)

  const imgSrc = project.image
    ? project.image
    : `https://api.microlink.io/?url=${encodeURIComponent(project.liveUrl)}&screenshot=true&meta=false&embed=screenshot.url`

  return (
    <motion.a
      href={project.liveUrl || '#'}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#18181b] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/15 transition-colors duration-300 flex flex-col cursor-pointer"
    >
      {/* Image / Placeholder */}
      <div className="overflow-hidden relative aspect-video bg-[#0e0e10]">
        {!imgError ? (
          <img
            src={imgSrc}
            alt={project.title}
            className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
            <span className="text-white/20 text-xl font-bold tracking-tight text-center">
              {project.title}
            </span>
            <span className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/40 text-xs">
              {project.category}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50 text-xs">
            {project.category}
          </span>
        </div>
        <h3 className="text-[#f0f0f2] font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed flex-1">{project.description}</p>
        {project.liveUrl && (
          <span className="inline-flex items-center gap-1.5 text-white/40 text-xs group-hover:text-white/75 transition-colors mt-4">
            View Live →
            <ExternalLink size={11} />
          </span>
        )}
      </div>
    </motion.a>
  )
}

// ─── Work Page ───────────────────────────────────────────────────────────────
export default function Work() {
  // Read filter from URL on mount
  const getInitialFilter = () => {
    const params = new URLSearchParams(window.location.search)
    const f = params.get('filter')
    if (f && CATEGORIES.includes(f)) return f
    return 'All'
  }

  const [activeFilter, setActiveFilter] = useState(getInitialFilter)

  // Sync URL when filter changes
  const handleFilter = (cat) => {
    setActiveFilter(cat)
    const url = cat === 'All' ? '/work' : `/work?filter=${encodeURIComponent(cat)}`
    window.history.pushState({}, '', url)
  }

  // Sync filter if user uses browser back/forward
  useEffect(() => {
    const onPop = () => setActiveFilter(getInitialFilter())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <p className="text-sm text-white/40 mb-6">Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight mb-4">
            Our work.
          </h1>
          <p className="text-white/40 text-base max-w-xl mx-auto leading-relaxed">
            A selection of websites and digital products we've built across industries.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-white text-[#111113]'
                  : 'bg-white/[0.05] border border-white/[0.1] text-white/55 hover:bg-white/[0.09] hover:text-white/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              key={activeFilter}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center"
            >
              <p className="text-white/30 text-sm">No projects in this category yet.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
