import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, Clock, DollarSign, Shield, Headphones, TrendingUp } from 'lucide-react'

const reasons = [
  {
    icon: DollarSign,
    title: 'Fixed Pricing, No Surprises',
    desc: "You agree on the price before we start. No hourly billing, no scope creep invoices. What we quote is what you pay.",
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    desc: "Most projects launch in 1–3 weeks. We move fast without cutting corners because we know your time is money.",
  },
  {
    icon: CheckCircle2,
    title: 'Built for Results',
    desc: "We don't just make things look good — we build for conversions, speed, and SEO from day one.",
  },
  {
    icon: Shield,
    title: 'Industry-Specific Expertise',
    desc: "We've built for restaurants, clinics, trades, e-commerce, and more. We know what works in your industry.",
  },
  {
    icon: Headphones,
    title: 'Ongoing Partnership',
    desc: "We're available after launch — updates, fixes, new features. You're never left figuring it out alone.",
  },
  {
    icon: TrendingUp,
    title: 'AI-Powered Growth',
    desc: "Beyond the website, we help you automate and scale with AI systems tailored to your workflow.",
  },
]

function ReasonCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      className="group flex gap-5 p-6 rounded-2xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.05] hover:border-purple-500/25 transition-all duration-300"
    >
      <div className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <item.icon size={20} className="text-purple-400" />
      </div>
      <div>
        <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
        <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <>
      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      <section id="why-us" className="py-32 px-6 relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-5">
              Why RightClick
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              The agency that{' '}
              <span className="gradient-text">actually delivers.</span>
            </h2>
            <p className="text-white/45 max-w-xl text-lg leading-relaxed">
              We're not a template shop or a freelancer. We're a dedicated team focused entirely on your growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map((item, i) => (
              <ReasonCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
