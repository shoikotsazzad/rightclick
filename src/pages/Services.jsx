import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ShoppingBag, Utensils, Heart, Sparkles, Camera,
  Palette, Star, Rocket, Megaphone, Bot,
} from 'lucide-react'

const services = [
  {
    icon: ShoppingBag,
    name: 'E-Commerce & Fashion',
    desc: 'Shopify and custom stores built to maximise conversions and drive repeat purchases — product pages, checkout flows, collections.',
    filter: 'E-Commerce',
  },
  {
    icon: Utensils,
    name: 'Restaurant & Hospitality',
    desc: 'Menu showcases, reservation systems, and brand-forward design that drives foot traffic, orders, and reviews.',
    filter: 'Restaurant',
  },
  {
    icon: Heart,
    name: 'Healthcare & Medical',
    desc: 'Credibility-first websites for doctors and clinics — appointment forms, trust signals, and clean layouts that convert patients.',
    filter: 'Healthcare',
  },
  {
    icon: Sparkles,
    name: 'Beauty & Wellness',
    desc: 'Luxury salon and spa sites with booking integrations, service menus, and visuals that attract high-intent clients.',
    filter: 'Beauty',
  },
  {
    icon: Camera,
    name: 'Photography & Portfolio',
    desc: 'Minimal, image-first portfolio sites with full-screen galleries, category filtering, and inquiry forms for creatives.',
    filter: 'Photography',
  },
  {
    icon: Palette,
    name: 'Interior Design',
    desc: 'Dark, editorial studio websites for designers and architects — portfolio-heavy, project-gallery driven, client inquiry at the front.',
    filter: 'Interior Design',
  },
  {
    icon: Star,
    name: 'Events & Wedding',
    desc: 'Elegant event planner websites with gallery showcases, package breakdowns, and inquiry forms that capture every lead.',
    filter: 'Events',
  },
  {
    icon: Rocket,
    name: 'Startup & Real Estate',
    desc: 'Launch-ready startup pages and property platforms with lead capture, investor pitch design, and interactive search.',
    filter: 'Startup',
  },
  {
    icon: Megaphone,
    name: 'Agency & Corporate',
    desc: 'Bold agency sites with case studies, team pages, and service breakdowns that establish authority and convert B2B leads.',
    filter: 'Agency',
  },
  {
    icon: Bot,
    name: 'AI Automation',
    desc: 'Chatbots, workflow automation, lead qualification agents, and CRM integrations that scale your operations 24/7.',
    filter: null,
  },
]

function ServiceCard({ service, index, isLast }) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col items-center text-center px-6 py-10 rounded-2xl border border-white/[0.07] hover:border-white/[0.14] hover:bg-white/[0.025] transition-all duration-300 ${
        isLast ? 'md:col-start-2' : ''
      }`}
    >
      {/* Icon container */}
      <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-6 group-hover:bg-white/[0.09] group-hover:border-white/[0.14] transition-all duration-300">
        <Icon size={26} className="text-white/65 group-hover:text-white/85 transition-colors duration-300" />
      </div>

      {/* Title */}
      <h3 className="text-[#f0f0f2] font-bold text-base mb-3 tracking-tight leading-snug">
        {service.name}
      </h3>

      {/* Accent line */}
      <div className="w-8 h-px bg-white/[0.18] mb-4" />

      {/* Description */}
      <p className="text-white/40 text-sm leading-relaxed flex-1">{service.desc}</p>

      {/* Footer link / badge */}
      <div className="mt-6">
        {service.filter ? (
          <Link
            to={`/work?filter=${encodeURIComponent(service.filter)}`}
            className="text-white/28 text-xs hover:text-white/60 transition-colors duration-200"
          >
            See examples →
          </Link>
        ) : (
          <span className="inline-flex px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/30 text-xs">
            Coming Soon
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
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
          <p className="text-sm text-white/40 mb-6">
            Our Services
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-[#f0f0f2] leading-[1.05] tracking-tight mb-5">
            What we build.
          </h1>
          <p className="text-white/40 text-base max-w-lg mx-auto leading-relaxed">
            Industry-specific digital products — tailored, fixed-price, and results-first.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((svc, i) => (
            <ServiceCard
              key={svc.name}
              service={svc}
              index={i}
              isLast={i === services.length - 1}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-20 text-center border-t border-white/[0.06] pt-16"
        >
          <p className="text-white/40 text-base mb-6">
            Not sure what you need? We'll figure it out together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Get a Free Audit →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
