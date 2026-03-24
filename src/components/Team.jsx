import { motion } from 'framer-motion'

function SectionLabel({ text }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/40 mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
      {text}
    </p>
  )
}

const members = [
  {
    name: 'Jordan Clarke',
    title: 'Founder & Creative Director',
    bio: 'Jordan brings 8+ years of product design and full-stack development experience. He leads creative strategy and ensures every project meets the highest visual and conversion standards.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Mia Santos',
    title: 'Head of AI & Automation',
    bio: 'Mia specialises in building AI-powered workflows, chatbots, and data pipelines. She has deployed automation systems across healthcare, e-commerce, and real estate verticals.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Ethan Park',
    title: 'Lead Engineer',
    bio: 'Ethan architects scalable web applications and backend integrations. His experience spans Next.js, React, Node, and a wide range of CRM and API ecosystems.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  },
]

function MemberCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#18181b] border border-white/[0.07] rounded-2xl p-6 hover:border-white/15 transition-colors duration-300"
    >
      <div className="mb-5 overflow-hidden rounded-xl border border-white/[0.07]">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-52 object-cover block"
          loading="lazy"
        />
      </div>
      <h3 className="text-[#f0f0f2] font-semibold text-base mb-1">{member.name}</h3>
      <p className="text-white/40 text-sm mb-4">{member.title}</p>
      <p className="text-white/35 text-sm leading-relaxed">{member.bio}</p>
    </motion.div>
  )
}

export default function Team() {
  return (
    <section id="team" className="py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <SectionLabel text="About us" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            Web &amp; AI experts, built to deliver.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {members.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
