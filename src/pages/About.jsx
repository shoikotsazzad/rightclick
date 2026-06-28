import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: '20+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' },
  { value: '5★', label: 'Average Rating' },
  { value: '3 yrs', label: 'Industry Experience' },
]

const industries = [
  { icon: '🛍', name: 'E-Commerce' },
  { icon: '🍽', name: 'Restaurant' },
  { icon: '🏥', name: 'Healthcare' },
  { icon: '💆', name: 'Beauty & Wellness' },
  { icon: '📸', name: 'Photography' },
  { icon: '🎨', name: 'Interior Design' },
  { icon: '🎊', name: 'Events & Wedding' },
  { icon: '🚀', name: 'Startup' },
  { icon: '🏠', name: 'Real Estate' },
  { icon: '📣', name: 'Agency' },
  { icon: '🤖', name: 'AI Automation' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

function TeamCard({ name, role, initials, photo, bio, delay }) {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#18181b] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/15 transition-colors duration-300 max-w-sm w-full"
    >
      {/* Photo */}
      <div className="aspect-[3/4] w-full overflow-hidden bg-[#0e0e10]">
        {!imgError ? (
          <img
            src={photo}
            alt={name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl font-bold text-white/20 tracking-tight">{initials}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-7">
        <h3 className="text-[#f0f0f2] font-bold text-xl mb-1 tracking-tight">{name}</h3>
        <p className="text-white/40 text-xs uppercase tracking-widest mb-4">{role}</p>
        <div className="h-px bg-white/[0.08] mb-4" />
        <p className="text-white/40 text-sm leading-relaxed mb-5">{bio}</p>
        <span className="inline-flex px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] text-white/35 text-xs">
          Software Engineering · UIU
        </span>
      </div>
    </motion.div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-14 text-center"
          >
            <p className="text-sm text-white/40 mb-6">About</p>
            <h1 className="text-5xl md:text-6xl font-bold text-[#f0f0f2] leading-[1.05] tracking-tight mb-5">
              We're RightClick.
            </h1>
            <p className="text-white/40 text-base max-w-xl mx-auto leading-relaxed">
              A boutique web & AI agency based in Dhaka. We build digital products that actually move the needle — from launch-ready websites to fully automated AI workflows.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 border border-white/[0.07] rounded-2xl overflow-hidden">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-2 px-6 py-8 ${
                    i < stats.length - 1 ? 'border-r border-white/[0.07]' : ''
                  } ${i === 1 ? 'border-r-0 md:border-r border-white/[0.07]' : ''} ${
                    i >= 2 ? 'border-t border-white/[0.07] md:border-t-0' : ''
                  }`}
                >
                  <span className="text-4xl md:text-5xl font-bold text-[#f0f0f2] tracking-tight leading-none">
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/35">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 px-6 border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <SectionLabel text="The People" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f2] tracking-tight mb-3">
              The people behind the work.
            </h2>
            <p className="text-white/35 text-sm max-w-xs mx-auto leading-relaxed">
              A small team. A sharp focus. Every project, handled personally.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center sm:items-start">
            <TeamCard
              name="Shoikot Sazzad"
              role="Owner & CEO"
              initials="SS"
              photo="/Shoikot.jpg"
              bio="Leads product vision, design direction, and development. Every project goes through him before it goes to a client."
              delay={0}
            />
            <TeamCard
              name="Zihad Aurko"
              role="COO"
              initials="ZA"
              photo="/zihad..jpg"
              bio="Runs operations, client communication, and delivery. If a project ships on time and the client is happy, that's usually Aurko."
              delay={0.15}
            />
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="py-20 px-6 border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <SectionLabel text="Our Work Spans" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f2] tracking-tight">
              Industries we've worked in.
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-[#18181b] border border-white/[0.07] rounded-xl px-4 py-5 flex flex-col items-center gap-2.5 text-center hover:border-white/15 transition-colors duration-300"
              >
                <span className="text-xl">{ind.icon}</span>
                <span className="text-white/50 text-xs leading-snug">{ind.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 px-6 border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#f0f0f2] tracking-tight mb-5">
              Want to work with us?
            </h2>
            <p className="text-white/40 text-base leading-relaxed max-w-md mx-auto mb-10">
              We take on a limited number of projects at a time. If you have something in mind, let's talk before the slot fills.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Start a Conversation →
            </Link>
            <p className="text-white/20 text-xs mt-5">Usually reply within 24 hours.</p>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
