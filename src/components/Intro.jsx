import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

export default function Intro() {
  return (
    <section id="intro" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="Introducing RightClick" />

          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-[1.1] tracking-tight mb-6">
            High-converting websites &amp; AI systems, built for real growth.
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-8 max-w-md">
            RightClick is a boutique web and AI agency that partners with ambitious businesses to design, build, and deploy digital products that actually move the needle — from launch-ready landing pages to fully automated AI workflows.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/80 text-sm font-medium hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-200"
          >
            Get a Free Audit →
          </Link>
        </motion.div>

        {/* Right — team/office photo */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="rounded-2xl overflow-hidden border border-white/[0.07] h-64 md:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="RightClick team"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
