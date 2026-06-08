'use client'

import { motion } from 'framer-motion'
import { Tv2, MessageCircle, Play, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Social {
  Icon: LucideIcon
  platform: string
  handle: string
  href: string
}

const socials: Social[] = [
  { Icon: Tv2, platform: 'TWITCH', handle: '/souly', href: '#' },
  { Icon: MessageCircle, platform: 'TWITTER / X', handle: '@soulyval', href: '#' },
  { Icon: Play, platform: 'YOUTUBE', handle: '@souly', href: '#' },
  { Icon: Users, platform: 'DISCORD', handle: 'JOIN SERVER', href: '#' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function CTA() {
  return (
    <section id="contact" className="relative py-32 md:py-48 px-4 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-val-red/25 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #FF4655 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 105%, rgba(255,70,85,0.08) 0%, transparent 68%)',
          }}
        />
        {/* Large faint text watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden
        >
          <span
            className="font-heading text-val-red/[0.025] leading-none"
            style={{ fontSize: 'clamp(8rem, 28vw, 28rem)' }}
          >
            SOULY
          </span>
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-10 bg-val-red" />
          <span className="section-label">Stay Connected</span>
          <div className="h-px w-10 bg-val-red" />
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl text-val-white leading-[1.05] tracking-tight"
          >
            FOLLOW THE
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h2
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl text-val-red neon-text leading-[1.05] tracking-tight"
          >
            GRIND
          </motion.h2>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="text-val-muted text-sm md:text-base mb-14 max-w-md mx-auto leading-relaxed"
        >
          Ranked sessions, clips, and gaming content from an Immortal who plays purely for the love of the game.
        </motion.p>

        {/* Social cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 mb-14"
        >
          {socials.map(({ Icon, platform, handle, href }) => (
            <motion.a
              key={platform}
              href={href}
              variants={cardVariants}
              whileHover={{ scale: 1.035, y: -3, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-4 glass-card val-clip px-5 py-4 min-w-[200px] hover:border-val-red/35 transition-colors duration-300 cursor-pointer"
            >
              <div
                className="w-10 h-10 flex-shrink-0 flex items-center justify-center val-clip-sm transition-all duration-300"
                style={{
                  background: 'rgba(255,70,85,0.08)',
                  border: '1px solid rgba(255,70,85,0.2)',
                }}
              >
                <Icon size={17} className="text-val-red" />
              </div>
              <div className="text-left">
                <p className="font-heading text-val-white text-sm leading-tight group-hover:text-val-red transition-colors duration-200">
                  {platform}
                </p>
                <p className="text-val-muted text-xs mt-0.5">{handle}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Primary CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.45 }}
        >
          <motion.button
            whileHover={{ scale: 1.035 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="relative group val-clip-btn bg-val-red text-val-bg font-heading text-[13px] tracking-[0.22em] px-12 py-4 overflow-hidden cursor-pointer animate-pulse-glow"
          >
            <span className="relative z-10">WATCH LIVE NOW</span>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/12 transition-colors duration-300" />
          </motion.button>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 text-center mt-24"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-16 bg-val-red/15" />
          <span className="font-heading text-val-white/30 text-[9px] tracking-[0.4em] uppercase">SOULY</span>
          <div className="h-px w-16 bg-val-red/15" />
        </div>
        <p className="text-val-muted/30 text-[10px] tracking-widest uppercase">
          © 2025 SOULY · All rights reserved · Not affiliated with Riot Games
        </p>
      </motion.div>
    </section>
  )
}
