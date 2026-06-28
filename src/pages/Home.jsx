import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Contact from '../components/Contact'
import { projects } from '../data/projects'

// ─── Shared SectionLabel ────────────────────────────────────────────────────
function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

// ─── Project Card ────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const imgSrc = project.image
    ? project.image
    : `https://api.microlink.io/?url=${encodeURIComponent(project.liveUrl)}&screenshot=true&meta=false&embed=screenshot.url`

  return (
    <motion.a
      href={project.liveUrl || '#'}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#18181b] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/15 transition-colors duration-300 flex flex-col cursor-pointer"
    >
      <div className="overflow-hidden relative aspect-video bg-[#0e0e10]">
        <img
          src={imgSrc}
          alt={project.title}
          className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div
          className="absolute inset-0 items-center justify-center flex-col gap-2 hidden"
          style={{ display: 'none' }}
        >
          <span className="text-white/20 text-2xl font-bold tracking-tight text-center px-4">
            {project.title}
          </span>
          <span className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/40 text-xs">
            {project.category}
          </span>
        </div>
      </div>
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
            View Live
            <ExternalLink size={11} />
          </span>
        )}
      </div>
    </motion.a>
  )
}

// ─── Services teaser data ────────────────────────────────────────────────────
const serviceCategories = [
  { icon: '🛍', name: 'E-Commerce & Fashion' },
  { icon: '🍽', name: 'Restaurant & Hospitality' },
  { icon: '🏥', name: 'Healthcare & Medical' },
  { icon: '💆', name: 'Beauty & Wellness' },
  { icon: '📸', name: 'Photography' },
  { icon: '🏠', name: 'Real Estate & Startup' },
  { icon: '🎨', name: 'Interior Design' },
  { icon: '🎊', name: 'Events & Wedding' },
  { icon: '📣', name: 'Agency & Corporate' },
  { icon: '🤖', name: 'AI Automation' },
]

// ─── What You Actually Get ───────────────────────────────────────────────────
const valueCards = [
  { icon: '📈', title: 'More Customers', desc: 'A site built to convert — not just look good. Visitors become leads, leads become paying customers.' },
  { icon: '🔍', title: 'Higher Visibility', desc: 'Built with SEO fundamentals from day one so your business gets found by people actively searching for you.' },
  { icon: '💼', title: 'Stronger Brand', desc: 'A professional online presence that puts you in a different league from competitors still running outdated sites.' },
  { icon: '⚡', title: 'Faster Growth', desc: 'Less time fighting your website, more time running your business. The right digital foundation accelerates everything.' },
  { icon: '🤝', title: 'More Trust', desc: 'First impressions are digital. A polished, fast, modern site makes customers trust you before you say a word.' },
  { icon: '🌍', title: 'Wider Reach', desc: 'Your business open 24/7 to anyone, anywhere. Your website works while you sleep, eat, and take weekends off.' },
]

function WhatYouGet() {
  return (
    <section className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <p className="flex items-center justify-center gap-2 text-xs text-white/35 mb-5 uppercase tracking-widest font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-white/35 inline-block" />
            The Value
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight mb-4">
            What You Actually Get
          </h2>
          <p className="text-white/40 text-base max-w-lg mx-auto leading-relaxed">
            Every website we build is designed to do one thing — make your business perform better.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {valueCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#18181b] border border-white/[0.07] rounded-2xl p-6 hover:border-white/15 transition-colors duration-300 flex flex-col gap-4"
            >
              <span className="text-4xl leading-none">{card.icon}</span>
              <h3 className="text-[#f0f0f2] font-semibold text-lg">{card.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: 'How long does a website project take?',
    a: 'Most websites are completed in 2–4 weeks. Timelines depend on scope, content readiness, and revision rounds. You\'ll receive a clear milestone-based timeline in your proposal before any work begins.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Every project is fixed-price — no hourly billing, no surprise invoices. Pricing depends on the type of site, features, and complexity. Request a free audit and we\'ll send a tailored quote within 24 hours.',
  },
  {
    q: 'What\'s included in a website project?',
    a: 'Design mockups, full development, mobile responsiveness, basic SEO setup, speed optimization, contact forms, and a launch walkthrough. Everything you need to go live — nothing hidden, nothing extra.',
  },
  {
    q: 'How many revisions do I get?',
    a: 'We don\'t cap revisions. Once we\'re in the review stage, we refine until you\'re fully satisfied. Revisions are part of the process, not an upsell or an extra charge.',
  },
  {
    q: 'Do you offer support after the website launches?',
    a: 'Yes. We provide a handover call and full documentation so you can manage your own site. We also offer ongoing support and maintenance packages for clients who want continued help after launch.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Absolutely. Whether you have an outdated WordPress site, a slow Shopify store, or something built years ago — we can redesign it, or rebuild it from scratch on a faster, modern stack.',
  },
  {
    q: 'Do you work with businesses outside Bangladesh?',
    a: 'Yes. We work with clients across South Asia, the Middle East, and internationally. All communication is handled remotely via video calls, email, and shared project tools — seamlessly.',
  },
  {
    q: 'What is AI Automation and do I need it?',
    a: 'AI Automation means using AI-powered systems to handle repetitive tasks — chatbots, lead qualification, follow-up emails, data reporting, and more. It\'s ideal for businesses that are growing and want to scale operations without scaling headcount.',
  },
]

function FAQItem({ faq, index, open, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: 'easeOut' }}
      className="border-b border-white/[0.07]"
    >
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between gap-6 text-left group"
      >
        <span className={`text-sm md:text-base font-medium leading-snug transition-colors duration-200 ${open ? 'text-[#f0f0f2]' : 'text-white/60 group-hover:text-white/85'}`}>
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22, ease: 'easeInOut' }}
          className="text-white/35 text-2xl leading-none shrink-0 font-light"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/45 text-sm leading-relaxed max-w-2xl">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <p className="flex items-center justify-center gap-2 text-xs text-white/35 mb-5 uppercase tracking-widest font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-white/35 inline-block" />
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            Common questions.
          </h2>
        </motion.div>

        <div className="border-t border-white/[0.07]">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              open={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Home Page ───────────────────────────────────────────────────────────────
export default function Home() {
  const featuredProjects = projects.slice(0, 6)

  return (
    <>
      <Hero />
      <Marquee />

      {/* ── Case Studies Teaser ── */}
      <section id="case-studies" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-14 flex items-end justify-between gap-4"
          >
            <div>
              <SectionLabel text="Case Studies" />
              <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
                Some of our work.
              </h2>
            </div>
            <Link
              to="/work"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/70 text-sm font-medium hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-200 shrink-0"
            >
              View All Work →
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>

          <div className="mt-10 flex md:hidden justify-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/70 text-sm font-medium hover:bg-white/[0.08] transition-all"
            >
              View All Work →
            </Link>
          </div>
        </div>
      </section>

      {/* ── What You Actually Get ── */}
      <WhatYouGet />

      {/* ── Stats ── */}
      <section className="px-6 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 border border-white/[0.07] rounded-2xl overflow-hidden my-16 md:my-20">
              {[
                { value: '20+', label: 'Projects Delivered' },
                { value: '15+', label: 'Happy Clients' },
                { value: '5★', label: 'Average Rating' },
                { value: '3 yrs', label: 'Industry Experience' },
              ].map((stat, i, arr) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-2 px-6 py-8 ${
                    i < arr.length - 1 ? 'border-r border-white/[0.07]' : ''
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

      {/* ── Services Teaser ── */}
      <section id="services" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-14 flex items-end justify-between gap-4"
          >
            <div>
              <SectionLabel text="Our Services" />
              <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
                What we specialize in.
              </h2>
            </div>
            <Link
              to="/services"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/70 text-sm font-medium hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-200 shrink-0"
            >
              See All Services →
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {serviceCategories.map((svc, i) => (
              <motion.div
                key={svc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: 'easeOut' }}
                className="bg-[#18181b] border border-white/[0.07] rounded-2xl p-5 flex flex-col items-center gap-3 text-center hover:border-white/15 transition-colors duration-300"
              >
                <span className="text-2xl">{svc.icon}</span>
                <span className="text-[#f0f0f2] text-sm font-medium leading-snug">{svc.name}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex md:hidden justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/70 text-sm font-medium hover:bg-white/[0.08] transition-all"
            >
              See All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FAQ />

      <Contact />
    </>
  )
}
