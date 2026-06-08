'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#gear', label: 'GEAR' },
  { href: '#setup', label: 'SETUP' },
  { href: '#specs', label: 'SPECS' },
  { href: '#contact', label: 'FOLLOW' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 60)
  })

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-val-bg/85 backdrop-blur-2xl border-b border-val-red/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-heading text-xl md:text-2xl text-val-white hover:text-val-red transition-colors duration-200 tracking-widest"
          >
            SO<span className="text-val-red neon-text">U</span>LY
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative group font-heading text-[11px] tracking-[0.25em] text-val-muted hover:text-val-white transition-colors duration-200"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-val-red group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* Rank badge + mobile toggle */}
          <div className="flex items-center gap-4">
            <div
              className="val-clip-sm px-3 py-1.5 hidden sm:flex items-center gap-2"
              style={{
                background: 'rgba(255,70,85,0.08)',
                border: '1px solid rgba(255,70,85,0.25)',
              }}
            >
              <div className="w-1.5 h-1.5 bg-val-red rounded-full animate-pulse" />
              <span className="font-heading text-val-red text-[10px] tracking-[0.3em]">IMMORTAL</span>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-val-muted hover:text-val-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: mobileOpen ? 'auto' : 0, opacity: mobileOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-16 left-0 right-0 z-40 overflow-hidden md:hidden"
        style={{ background: 'rgba(13,13,13,0.96)', backdropFilter: 'blur(20px)' }}
      >
        <div className="flex flex-col py-4 border-b border-val-red/10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-heading text-xs tracking-[0.25em] text-val-muted hover:text-val-white hover:bg-val-red/5 transition-all duration-200 px-6 py-4"
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </>
  )
}
