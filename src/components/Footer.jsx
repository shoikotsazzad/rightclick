import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center">
            <span className="text-[#111113] font-bold text-[10px] leading-none">RC</span>
          </div>
          <span className="font-semibold text-[#f0f0f2]/70 text-sm tracking-tight">RightClick</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 flex-wrap justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-white/25 text-xs hover:text-white/50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-white/25 text-xs">
          © {new Date().getFullYear()} RightClick. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
