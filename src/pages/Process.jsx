import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const steps = [
  {
    number: '01',
    title: 'Discovery Call',
    desc: 'We get on a call to understand your business, goals, target audience, and what you need from your website. No forms, no fluff — just a real conversation.',
    delivers: ['Business & goal alignment', 'Target audience mapping', 'Competitor snapshot', 'Project brief summary'],
  },
  {
    number: '02',
    title: 'Proposal & Scope',
    desc: 'You receive a clear, fixed-price proposal. Scope, timeline, deliverables — everything written down. No hourly billing, no surprise invoices.',
    delivers: ['Fixed-price quote', 'Full project scope', 'Timeline with milestones', 'Q&A walkthrough call'],
  },
  {
    number: '03',
    title: 'Design Concept',
    desc: 'We create the visual direction — layout, colors, typography, and feel. You see exactly how your site will look before a single line of code is written.',
    delivers: ['Full visual mockup', 'Color & type system', 'Layout structure', 'Design approval sign-off'],
  },
  {
    number: '04',
    title: 'Build & Develop',
    desc: 'Once design is approved, we build. Clean code, fast load times, mobile-first. You get progress updates — no radio silence for weeks.',
    delivers: ['Responsive build', 'Mobile-first code', 'Weekly progress updates', 'Staging environment access'],
  },
  {
    number: '05',
    title: 'Review & Revisions',
    desc: 'You review the live preview and give feedback. We refine until everything feels right. Revisions are part of the process, not an extra charge.',
    delivers: ['Live preview link', 'Unlimited revision rounds', 'Feedback implementation', 'Final approval sign-off'],
  },
  {
    number: '06',
    title: 'Testing & QA',
    desc: 'We test across devices, browsers, and screen sizes. Forms, links, speed, SEO basics — everything checked before anything goes live.',
    delivers: ['Cross-device testing', 'Browser compatibility', 'Form & link checks', 'Speed & SEO basics'],
  },
  {
    number: '07',
    title: 'Launch & Handover',
    desc: 'Your site goes live. We hand over everything — source files, credentials, documentation. Plus a walkthrough so you know how to manage it yourself.',
    delivers: ['Live deployment', 'Full source handover', 'Documentation package', 'Walkthrough call'],
  },
]

function TimelineStep({ step, index }) {
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid grid-cols-[1fr_56px_1fr] items-center gap-0"
    >
      {/* Left slot */}
      {isLeft ? (
        <div className="pr-8 flex justify-end">
          <StepCard step={step} align="right" />
        </div>
      ) : (
        <div />
      )}

      {/* Center dot */}
      <div className="flex flex-col items-center relative z-10">
        <div className="w-12 h-12 rounded-full bg-[#111113] border border-white/[0.15] flex items-center justify-center shrink-0">
          <span className="text-white/60 text-xs font-bold tracking-wider">{step.number}</span>
        </div>
      </div>

      {/* Right slot */}
      {!isLeft ? (
        <div className="pl-8">
          <StepCard step={step} align="left" />
        </div>
      ) : (
        <div />
      )}
    </motion.div>
  )
}

function StepCard({ step, align }) {
  return (
    <div
      className={`bg-[#18181b] border border-white/[0.07] rounded-2xl p-6 hover:border-white/15 transition-colors duration-300 max-w-sm w-full ${
        align === 'right' ? 'text-left' : 'text-left'
      }`}
    >
      <h3 className="text-[#f0f0f2] font-bold text-lg mb-3 tracking-tight">{step.title}</h3>
      <p className="text-white/45 text-sm leading-relaxed mb-5">{step.desc}</p>
      <ul className="flex flex-col gap-2">
        {step.delivers.map((d) => (
          <li key={d} className="flex items-start gap-2.5 text-xs text-white/35">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-white/30 shrink-0" />
            {d}
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobileStep({ step }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-5"
    >
      {/* Line + dot */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-9 h-9 rounded-full bg-[#111113] border border-white/[0.15] flex items-center justify-center z-10">
          <span className="text-white/55 text-[10px] font-bold">{step.number}</span>
        </div>
      </div>

      {/* Content */}
      <div className="pb-10 flex-1">
        <h3 className="text-[#f0f0f2] font-bold text-base mb-2 tracking-tight">{step.title}</h3>
        <p className="text-white/45 text-sm leading-relaxed mb-4">{step.desc}</p>
        <ul className="flex flex-col gap-1.5">
          {step.delivers.map((d) => (
            <li key={d} className="flex items-start gap-2 text-xs text-white/35">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-white/25 shrink-0" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function ProcessPage() {
  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-20 text-center"
        >
          <p className="text-sm text-white/40 mb-6">How we work</p>
          <h1 className="text-5xl md:text-6xl font-bold text-[#f0f0f2] leading-[1.05] tracking-tight mb-5">
            From first call to launch.
          </h1>
          <p className="text-white/40 text-base leading-relaxed max-w-xl mx-auto">
            A structured, transparent process with no hidden steps and no guesswork. Here's exactly how we work from the moment you reach out.
          </p>
        </motion.div>

        {/* ── Desktop Timeline (md+) ── */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Center vertical line */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-px"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)',
              }}
            />

            <div className="flex flex-col gap-10">
              {steps.map((step, i) => (
                <TimelineStep key={step.number} step={step} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Mobile Timeline ── */}
        <div className="md:hidden relative">
          {/* Left vertical line */}
          <div
            className="absolute left-[18px] top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 100%)',
            }}
          />
          <div className="flex flex-col">
            {steps.map((step) => (
              <MobileStep key={step.number} step={step} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-20 border-t border-white/[0.06] pt-16 flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f2] tracking-tight mb-2">
              Ready to get started?
            </h2>
            <p className="text-white/40 text-base leading-relaxed max-w-md">
              Tell us about your project. We'll come back with a free audit and a clear plan — no obligations.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Get a Free Audit →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
