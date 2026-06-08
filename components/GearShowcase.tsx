'use client'

import { motion } from 'framer-motion'
import { Monitor, Keyboard, Mouse, Headphones, Cpu, type LucideIcon } from 'lucide-react'

interface GearItem {
  Icon: LucideIcon
  category: string
  brand: string
  model: string
  spec: string
  tagline: string
}

const gear: GearItem[] = [
  {
    Icon: Monitor,
    category: 'MONITOR',
    brand: 'CONNECT',
    model: '165Hz Gaming Monitor',
    spec: '165Hz · 1080p · 1ms',
    tagline: 'Smooth enough to catch every duel.',
  },
  {
    Icon: Keyboard,
    category: 'KEYBOARD',
    brand: 'STEP ONE',
    model: 'Black & White Edition',
    spec: 'Wired · Full-Size · Tactile',
    tagline: 'Clean look, clean plays.',
  },
  {
    Icon: Mouse,
    category: 'MOUSE',
    brand: 'LOGITECH',
    model: 'G Pro X Superlight (Pink)',
    spec: '25,600 DPI · 61g · Wireless',
    tagline: 'Featherlight aim, no excuses.',
  },
  {
    Icon: Headphones,
    category: 'HEADSET',
    brand: 'HYPERX',
    model: 'Cloud 2',
    spec: '7.1 Virtual Surround · Wired',
    tagline: 'Hear every footstep.',
  },
  {
    Icon: Cpu,
    category: 'PC BUILD',
    brand: 'CUSTOM',
    model: 'Solid Mid-Range Rig',
    spec: 'i5-10400F · RTX 3050 · 16GB DDR4',
    tagline: 'Built for consistency, not flexing.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
}

function SectionDivider() {
  return (
    <div className="val-divider">
      <div className="h-px w-20 bg-gradient-to-r from-transparent to-val-red" />
      <div className="w-2 h-2 bg-val-red rotate-45 flex-shrink-0" />
      <div className="h-px w-20 bg-gradient-to-l from-transparent to-val-red" />
    </div>
  )
}

function GearCard({ Icon, category, brand, model, spec, tagline }: GearItem) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.025, transition: { duration: 0.22, ease: 'easeOut' } }}
      className="group relative glass-card val-clip p-6 md:p-8 overflow-hidden cursor-default"
    >
      {/* Hover gradient wash */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'linear-gradient(140deg, rgba(255,70,85,0.08) 0%, transparent 55%)',
        }}
      />

      {/* Hover glow inset */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 50px rgba(255,70,85,0.05)' }}
      />

      {/* Top row — icon + category label */}
      <div className="relative z-10 flex items-start justify-between mb-7">
        <div
          className="w-11 h-11 flex items-center justify-center val-clip-sm transition-all duration-300"
          style={{
            background: 'rgba(255,70,85,0.08)',
            border: '1px solid rgba(255,70,85,0.2)',
          }}
        >
          <Icon size={19} className="text-val-red" />
        </div>
        <span className="font-heading text-[10px] tracking-[0.32em] text-val-muted group-hover:text-val-red/75 transition-colors duration-300">
          {category}
        </span>
      </div>

      {/* Text content */}
      <div className="relative z-10">
        <p className="text-val-muted/70 text-[10px] tracking-[0.2em] uppercase mb-1">{brand}</p>
        <h3 className="font-heading text-val-white text-xl md:text-2xl leading-tight mb-2.5 group-hover:text-val-red transition-colors duration-300">
          {model}
        </h3>
        <p className="text-val-muted text-sm mb-5 leading-relaxed">{spec}</p>
        <p className="text-val-white/40 text-xs italic pl-3 border-l-2 border-val-red/20 group-hover:border-val-red/70 group-hover:text-val-white/65 transition-all duration-300">
          {tagline}
        </p>
      </div>

      {/* Bottom-right corner accent */}
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-val-red/15 group-hover:border-val-red/50 transition-colors duration-300" />
    </motion.article>
  )
}

export default function GearShowcase() {
  return (
    <section id="gear" className="relative py-28 md:py-36 px-4">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-val-red/25 to-transparent" />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <p className="section-label mb-3">The Arsenal</p>
        <h2 className="font-heading text-5xl md:text-7xl text-val-white tracking-tight">GEAR</h2>
        <SectionDivider />
      </motion.div>

      {/* Cards grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto"
      >
        {gear.map((item) => (
          <GearCard key={item.category} {...item} />
        ))}
      </motion.div>
    </section>
  )
}
