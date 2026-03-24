import { motion } from 'framer-motion'

const stats = [
  { value: '20+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' },
  { value: '5★', label: 'Average Rating' },
  { value: '3 yrs', label: 'Industry Experience' },
]

export default function Stats() {
  return (
    <section className="py-20 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              className={`flex flex-col gap-2 px-4 md:px-8 py-6 ${
                i % 2 === 0 ? 'border-r border-white/[0.06]' : ''
              } ${i >= 2 ? 'border-t border-white/[0.06] md:border-t-0' : ''} ${
                i === 2 ? 'md:border-r md:border-white/[0.06]' : ''
              }`}
            >
              <span className="text-4xl md:text-5xl font-bold text-[#f0f0f2] tracking-tight leading-none">
                {stat.value}
              </span>
              <span className="text-sm text-white/40">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
