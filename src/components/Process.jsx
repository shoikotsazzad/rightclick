import { motion } from 'framer-motion'

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

const steps = [
  { number: '01', title: 'Funnel Audit', desc: 'We analyse your current web presence, conversion funnels, and automation gaps to identify the highest-impact opportunities.' },
  { number: '02', title: 'Proposal', desc: 'You receive a clear, fixed-price proposal with a defined scope, timeline, and deliverables — no hourly billing surprises.' },
  { number: '03', title: 'Project', desc: 'Our team builds with weekly check-ins and milestone reviews. You see real progress, not just promises.' },
  { number: '04', title: 'Onboarding', desc: 'We hand over everything with documentation, training, and a live walkthrough so your team is confident from day one.' },
  { number: '05', title: 'Ongoing Management', desc: "Post-launch retainers for updates, optimisation, and new features. We're a long-term partner, not a one-off vendor." },
]

function StepCard({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4"
    >
      {/* Number + connector */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center text-white/40 text-xs font-semibold shrink-0">
          {step.number}
        </div>
        {index < steps.length - 1 && (
          <div className="hidden lg:block flex-1 h-px bg-white/[0.07]" />
        )}
      </div>
      <div>
        <h3 className="text-[#f0f0f2] font-semibold text-base mb-2">{step.title}</h3>
        <p className="text-white/38 text-sm leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16"
        >
          <SectionLabel text="How we work" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            From first call to launch.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
