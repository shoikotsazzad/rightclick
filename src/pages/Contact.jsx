import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Clock, Shield } from 'lucide-react'

const WEB3FORMS_KEY = '3439bb2d-9c94-4d46-a2c0-006b7fce4db5'

const serviceLabels = {
  web: 'Web Development',
  ecommerce: 'E-Commerce Store',
  realestate: 'Real Estate & Local',
  'ai-automation': 'AI Automation',
  backend: 'Backend & Integrations',
  'ai-strategy': 'AI Strategy & Training',
  other: 'Other / Not Sure',
}

const trust = [
  { icon: Clock, label: 'Reply within 24 hours' },
  { icon: Mail, label: 'No spam, ever' },
  { icon: Shield, label: 'Fixed-price, no surprises' },
]

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f0f0f2] placeholder-white/20 text-sm focus:outline-none focus:border-white/20 transition-colors'

export default function ContactPage() {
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
      if (data.success) setSubmitted(true)
      else setError('Something went wrong. Please try again or email directly.')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* ── Page header — unchanged ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <p className="text-sm text-white/40 mb-6">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f0f0f2] leading-tight tracking-tight">
            Ready to grow your business?
          </h1>
        </motion.div>

        {/* ── Body ── */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 md:gap-16 items-start">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-8 text-center lg:text-left items-center lg:items-start"
          >
            <p className="text-white/45 text-base leading-relaxed">
              Tell us about your project. We'll review it and come back with a clear plan — no obligations, no fluff.
            </p>

            {/* Email */}
            <a
              href="mailto:mdshoikot251@gmail.com"
              className="group inline-flex items-center gap-3 w-fit"
            >
              <div className="w-10 h-10 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:border-white/20 transition-colors">
                <Mail size={15} className="text-white/40 group-hover:text-white/60 transition-colors" />
              </div>
              <span className="text-white/50 text-sm group-hover:text-white/80 transition-colors underline underline-offset-4 decoration-white/15 group-hover:decoration-white/30">
                mdshoikot251@gmail.com
              </span>
            </a>

            {/* Trust signals */}
            <div className="flex flex-col gap-0 border border-white/[0.07] rounded-2xl overflow-hidden">
              {trust.map(({ icon: Icon, label }, i) => (
                <div
                  key={label}
                  className={`flex items-center justify-center lg:justify-start gap-4 px-5 py-4 ${i !== trust.length - 1 ? 'border-b border-white/[0.07]' : ''} hover:bg-white/[0.02] transition-colors`}
                >
                  <div className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-white/35" />
                  </div>
                  <span className="text-white/45 text-sm">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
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
                      className={inputClass}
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
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-white/40 text-xs font-medium">Service</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" disabled>Select a service…</option>
                    <optgroup label="── Web Development">
                      <option value="web-general">Web Development (General)</option>
                      <option value="ecommerce">E-Commerce Store</option>
                      <option value="realestate">Real Estate Website</option>
                      <option value="restaurant">Restaurant Website</option>
                      <option value="photography">Photography Portfolio</option>
                      <option value="healthcare">Healthcare / Medical Website</option>
                      <option value="beauty">Beauty & Wellness Website</option>
                      <option value="corporate">Corporate / Business Website</option>
                      <option value="portfolio">Creative Portfolio</option>
                      <option value="trades">Plumber / Trades Website</option>
                      <option value="events">Events & Wedding Website</option>
                      <option value="startup">Startup Website</option>
                    </optgroup>
                    <optgroup label="── AI Automation">
                      <option value="ai-chatbot">AI Chatbot</option>
                      <option value="ai-workflow">Workflow Automation</option>
                      <option value="ai-outreach">Cold Outreach System</option>
                      <option value="ai-lead">Lead Scoring & CRM</option>
                      <option value="ai-reporting">Data & Reporting Automation</option>
                      <option value="ai-custom">Custom AI System</option>
                    </optgroup>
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
                    className={`${inputClass} resize-none`}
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
                  {sending ? 'Sending…' : <><Send size={14} /> Send message</>}
                </button>

                <p className="text-white/20 text-xs text-center">
                  No spam. We'll only reach out about your project.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
