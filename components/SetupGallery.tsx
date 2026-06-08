'use client'

import { motion } from 'framer-motion'

interface GalleryPhoto {
  id: number
  label: string
  sublabel: string
  imageUrl: string
  spanClass: string
  heightClass: string
}

const photos: GalleryPhoto[] = [
  {
    id: 1,
    label: 'Main Battle Station',
    sublabel: 'RGB · Triple monitor · Dual PC',
    imageUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EpT4nhyu5XUPQeLXPOSdvnwJhq/hf_20260608_000638_cf0becca-b093-4604-9b6a-e6218790512f.png',
    spanClass: 'lg:col-span-2 lg:row-span-2',
    heightClass: 'h-64 lg:h-full',
  },
  {
    id: 2,
    label: 'Peripheral Close-Up',
    sublabel: 'G Pro X Superlight 2',
    imageUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EpT4nhyu5XUPQeLXPOSdvnwJhq/hf_20260608_000641_f5217387-d771-4f3a-9a85-c5eeece5760d.png',
    spanClass: '',
    heightClass: 'h-48',
  },
  {
    id: 3,
    label: 'RGB Night Mode',
    sublabel: 'Midnight session vibes',
    imageUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EpT4nhyu5XUPQeLXPOSdvnwJhq/hf_20260608_000645_92ebdc2a-1e43-46a4-b37e-3374d062a5b2.png',
    spanClass: '',
    heightClass: 'h-48',
  },
  {
    id: 4,
    label: 'Cable Management',
    sublabel: 'Every wire has a purpose',
    imageUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EpT4nhyu5XUPQeLXPOSdvnwJhq/hf_20260608_000646_3d3cd1d5-375c-4e5b-9525-c726d48c71ef.png',
    spanClass: '',
    heightClass: 'h-48',
  },
  {
    id: 5,
    label: 'Battlestation Overview',
    sublabel: '360Hz monitor · custom waterloop',
    imageUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EpT4nhyu5XUPQeLXPOSdvnwJhq/hf_20260608_000648_99ac2d9f-e925-47f1-a1a8-a9f611421cfe.png',
    spanClass: '',
    heightClass: 'h-48',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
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

function PhotoCard({ label, sublabel, imageUrl, spanClass, heightClass }: GalleryPhoto) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.012, transition: { duration: 0.24, ease: 'easeOut' } }}
      className={`group relative overflow-hidden val-clip cursor-pointer ${spanClass} ${heightClass}`}
    >
      {/* Real photo — zooms on hover */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />

      {/* Dark overlay to ensure text legibility */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500" />

      {/* Horizontal scan beam */}
      <div
        className="scan-beam absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-val-red/35 to-transparent opacity-0 group-hover:opacity-100"
        style={{ top: 0 }}
      />

      {/* Red tint wash on hover */}
      <div className="absolute inset-0 bg-val-red/0 group-hover:bg-val-red/[0.06] transition-colors duration-500" />

      {/* Corner accents */}
      <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-val-red/25 group-hover:border-val-red/70 transition-colors duration-300" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-val-red/25 group-hover:border-val-red/70 transition-colors duration-300" />

      {/* Bottom label */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <p className="font-heading text-val-white text-sm leading-tight">{label}</p>
        <p className="text-val-muted text-[11px] mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
          {sublabel}
        </p>
      </div>

      {/* Top-left ID tag */}
      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="val-clip-sm px-2 py-0.5"
          style={{ background: 'rgba(255,70,85,0.15)', border: '1px solid rgba(255,70,85,0.3)' }}
        >
          <span className="font-heading text-val-red text-[9px] tracking-widest">VIEW</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function SetupGallery() {
  return (
    <section id="setup" className="relative py-28 md:py-36 px-4">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-val-red/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <p className="section-label mb-3">Visual Tour</p>
        <h2 className="font-heading text-5xl md:text-7xl text-val-white tracking-tight">SETUP</h2>
        <SectionDivider />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto"
        style={{ gridAutoRows: '200px' }}
      >
        {photos.map((photo) => (
          <PhotoCard key={photo.id} {...photo} />
        ))}
      </motion.div>

    </section>
  )
}
