'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'

const stats = [
  { label: 'RANK', value: 'IMMORTAL' },
  { label: 'HOURS', value: '5,000+' },
  { label: 'K/D/A', value: '1.85' },
  { label: 'WIN RATE', value: '58%' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.65], ['0%', '-8%'])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden scanlines"
    >
      {/* ── Parallax background layer ── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `radial-gradient(circle, #FF4655 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Top-right angular slash */}
        <svg
          className="absolute top-0 right-0 w-[55vw] h-[65vh] opacity-[0.055]"
          viewBox="0 0 700 700"
          preserveAspectRatio="xMaxYMin meet"
          aria-hidden
        >
          <polygon points="700,0 700,550 120,0" fill="#FF4655" />
          <polygon points="700,0 700,220 420,0" fill="#FF4655" opacity="0.55" />
          <polygon points="700,0 700,80 620,0" fill="#FF4655" opacity="0.3" />
        </svg>

        {/* Bottom-left angular slash */}
        <svg
          className="absolute bottom-0 left-0 w-[35vw] h-[45vh] opacity-[0.045]"
          viewBox="0 0 450 450"
          preserveAspectRatio="xMinYMax meet"
          aria-hidden
        >
          <polygon points="0,450 400,450 0,80" fill="#FF4655" />
          <polygon points="0,450 180,450 0,250" fill="#FF4655" opacity="0.5" />
        </svg>

        {/* Centre radial bloom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 52%, rgba(255,70,85,0.055) 0%, transparent 72%)',
          }}
        />

        {/* Thin diagonal lines (Valorant HUD style) */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -55deg,
              transparent,
              transparent 80px,
              rgba(255,70,85,0.8) 80px,
              rgba(255,70,85,0.8) 81px
            )`,
          }}
        />
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-10 bg-val-red" />
          <span className="section-label">Valorant Setup Tour</span>
          <div className="h-px w-10 bg-val-red" />
        </motion.div>

        {/* Player name — slide up from clip */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading leading-[0.88] tracking-[-0.02em] select-none"
            style={{ fontSize: 'clamp(5.5rem, 17vw, 16rem)' }}
          >
            <span className="text-val-white">SO</span>
            <span className="text-val-red neon-text">U</span>
            <span className="text-val-white">LY</span>
          </motion.h1>
        </div>

        {/* Sub-label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62 }}
          className="text-val-muted font-body text-xs md:text-sm tracking-[0.35em] uppercase mb-14 md:mb-16"
        >
          Setup Tour &nbsp;·&nbsp; Season 2025
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-14"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.88 + i * 0.07, duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <span className="font-heading text-2xl md:text-[2rem] text-val-white leading-none">
                {stat.value}
              </span>
              <span className="text-val-muted text-[9px] tracking-[0.3em] uppercase mt-1.5">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Decorative corner brackets ── */}
      <div className="absolute top-24 left-5 w-6 h-6 border-t-2 border-l-2 border-val-red/25" />
      <div className="absolute top-24 right-5 w-6 h-6 border-t-2 border-r-2 border-val-red/25" />
      <div className="absolute bottom-16 left-5 w-6 h-6 border-b-2 border-l-2 border-val-red/25" />
      <div className="absolute bottom-16 right-5 w-6 h-6 border-b-2 border-r-2 border-val-red/25" />

      {/* ── Scroll cue ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 0.7 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-val-muted text-[9px] tracking-[0.4em] uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-val-red" size={15} />
        </motion.div>
      </motion.div>

      {/* ── Bottom separator gradient ── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-val-bg to-transparent z-10 pointer-events-none" />
    </section>
  )
}
