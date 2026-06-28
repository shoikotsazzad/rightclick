import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

// Deterministic beams — golden-angle distribution, no Math.random
function generateBeams(count) {
  const beams = []
  for (let i = 0; i < count; i++) {
    const phi = i * 137.508
    const x = ((phi * 7.3) % 94) + 3           // 3% – 97% across width
    const widthPx = [1, 1, 2, 1, 2, 3, 1, 2][i % 8]
    const heightPct = 38 + ((i * 11) % 55)     // 38% – 93%
    // Much higher opacity so beams are clearly visible
    const opacity = 0.12 + ((i * 7) % 10) * 0.035  // 0.12 – 0.47
    beams.push({ x, widthPx, heightPct, opacity })
  }
  return beams
}

const BEAMS = generateBeams(65)

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] md:min-h-[85vh] flex flex-col justify-end overflow-hidden pb-24 pt-20">
      {/* ─── Beam background ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {BEAMS.map((beam, i) => (
          <div
            key={i}
            className="absolute top-0"
            style={{
              left: `${beam.x}%`,
              width: `${beam.widthPx}px`,
              height: `${beam.heightPct}%`,
              opacity: beam.opacity,
              background:
                'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 60%, rgba(255,255,255,0) 100%)',
              borderRadius: '0 0 2px 2px',
            }}
          />
        ))}

        {/* Top radial glow — brightens center cluster */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)',
          }}
        />

        {/* Bottom fade — smooth transition to content */}
        <div
          className="absolute bottom-0 left-0 right-0 h-56"
          style={{
            background: 'linear-gradient(to top, #111113 0%, rgba(17,17,19,0.6) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── Content pinned to bottom ─── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center md:text-left">
        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-7 flex justify-center md:justify-start"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] text-white/55 text-sm hover:border-white/25 hover:text-white/80 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/50 inline-block" />
            Get a Free Audit
          </Link>
        </motion.div>

        {/* Headline — max 2 lines at desktop */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[2.8rem] sm:text-[3.5rem] md:text-[4.2rem] lg:text-[5rem] xl:text-[5.5rem] font-bold text-[#f0f0f2] leading-[1.05] tracking-tight max-w-5xl mx-auto md:mx-0"
        >
          The definitive web &amp; AI growth partner for fast-moving businesses.
        </motion.h1>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: 'easeOut' }}
          className="mt-10 flex items-center justify-center md:justify-start gap-6"
        >
          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-full bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Let's talk →
          </Link>
          <Link
            to="/work"
            className="text-sm text-white/40 hover:text-white/70 transition-colors"
          >
            View our work ↓
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
