import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Clock, Shield } from 'lucide-react'

// ─── Web3Forms setup ───────────────────────────────────────────────────────────
// 1. Go to https://web3forms.com
// 2. Enter your email: mdshoikot251@gmail.com
// 3. You'll get an access key by email — paste it below
const WEB3FORMS_KEY = '3439bb2d-9c94-4d46-a2c0-006b7fce4db5'
// ──────────────────────────────────────────────────────────────────────────────

const perks = [
  { icon: Clock, label: 'Reply within 24 hours' },
  { icon: Mail, label: 'No spam, ever' },
  { icon: Shield, label: 'Fixed-price, no surprises' },
]

const serviceLabels = {
  web: 'Web Development',
  ecommerce: 'E-Commerce Store',
  realestate: 'Real Estate & Local',
  'ai-automation': 'AI Automation',
  backend: 'Backend & Integrations',
  'ai-strategy': 'AI Strategy & Training',
  other: 'Other / Not Sure',
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')

    const payload = {
      access_key: WEB3FORMS_KEY,
      subject: `New enquiry from ${form.name} — ${serviceLabels[form.service] || form.service || 'Website'}`,
      from_name: 'RightClick Website',
      name: form.name,
      email: form.email,
      service: serviceLabels[form.service] || form.service,
      message: form.message,
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again or email directly.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-16 md:py-28 px-6 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-start">

        {/* Left — headline + trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="md:pt-4 text-center md:text-left"
        >
          <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-white/40 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-[1.1] tracking-tight mb-6">
            Ready to grow<br />your business?
          </h2>
          <p className="text-white/45 text-base leading-relaxed mb-12 max-w-sm mx-auto md:mx-0">
            Tell us about your project. We'll review it and come back with a clear plan — no obligations, no fluff.
          </p>

          <div className="flex flex-col gap-5 items-center md:items-start">
            {perks.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-white/40" />
                </div>
                <span className="text-white/40 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-center bg-[#18181b] border border-white/[0.07] rounded-2xl">
              <div className="w-14 h-14 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center">
                <Send size={22} className="text-white/50" />
              </div>
              <h3 className="text-[#f0f0f2] font-semibold text-xl">Message sent!</h3>
              <p className="text-white/40 text-sm max-w-xs">
                Thanks for reaching out. We'll review your project and be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#18181b] border border-white/[0.07] rounded-2xl p-8 flex flex-col gap-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/40 text-xs font-medium">Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f0f0f2] placeholder-white/20 text-sm focus:outline-none focus:border-white/20 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/40 text-xs font-medium">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f0f0f2] placeholder-white/20 text-sm focus:outline-none focus:border-white/20 transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/40 text-xs font-medium">Service</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/50 text-sm focus:outline-none focus:border-white/20 transition-colors"
                  style={{ colorScheme: 'dark' }}
                >
                  <option value="" disabled>Select a service…</option>
                  <option value="web">Web Development</option>
                  <option value="ecommerce">E-Commerce Store</option>
                  <option value="realestate">Real Estate & Local</option>
                  <option value="ai-automation">AI Automation</option>
                  <option value="backend">Backend & Integrations</option>
                  <option value="ai-strategy">AI Strategy & Training</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/40 text-xs font-medium">Message</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project and goals…"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f0f0f2] placeholder-white/20 text-sm focus:outline-none focus:border-white/20 transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-red-400/70 text-xs text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="mt-1 w-full py-3.5 rounded-xl bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending…' : 'Send message'}
                {!sending && <Send size={15} />}
              </button>

              <p className="text-white/20 text-xs text-center">
                No spam. We'll only reach out about your project.
              </p>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  )
}
