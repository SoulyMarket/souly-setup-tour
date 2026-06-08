'use client'

import { motion } from 'framer-motion'

interface SpecItem {
  name: string
  brand: string
  model: string
  spec: string
}

interface SpecCategory {
  category: string
  items: SpecItem[]
}

const categories: SpecCategory[] = [
  {
    category: 'Peripherals',
    items: [
      { name: 'Monitor', brand: 'Connect', model: '165Hz Gaming Monitor', spec: '165Hz / 1080p / 1ms' },
      { name: 'Keyboard', brand: 'Step One', model: 'Black & White Edition', spec: 'Wired / Full-Size / Tactile' },
      { name: 'Mouse', brand: 'Logitech', model: 'G Pro X Superlight 1 (Pink)', spec: '25,600 DPI / 61g / Wireless' },
      { name: 'Mousepad', brand: 'Razer', model: 'Gigantus V2', spec: 'Large / Micro-Weave / Non-Slip' },
      { name: 'Headset', brand: 'HyperX', model: 'Cloud 2', spec: '7.1 Virtual Surround / Wired' },
    ],
  },
  {
    category: 'System',
    items: [
      { name: 'CPU', brand: 'Intel', model: 'Core i5-10400F', spec: '6 Cores / 4.3GHz Boost / 65W TDP' },
      { name: 'GPU', brand: 'NVIDIA', model: 'RTX 3050', spec: '2,560 CUDA / 8GB GDDR6 / 130W' },
      { name: 'RAM', brand: '—', model: '16GB DDR4', spec: '16GB / DDR4 / Dual Channel' },
      { name: 'Cooling', brand: 'Intel', model: 'Stock Air Cooler', spec: 'LGA1200 / i5 10th Gen Boxed' },
    ],
  },
  {
    category: 'Furniture',
    items: [
      { name: 'Chair', brand: '—', model: 'Standard Desk Chair', spec: 'Fabric / Fixed Height' },
      { name: 'Desk', brand: '—', model: 'Standard Desk', spec: 'Fixed Height' },
    ],
  },
]

function SectionDivider() {
  return (
    <div className="val-divider">
      <div className="h-px w-20 bg-gradient-to-r from-transparent to-val-red" />
      <div className="w-2 h-2 bg-val-red rotate-45 flex-shrink-0" />
      <div className="h-px w-20 bg-gradient-to-l from-transparent to-val-red" />
    </div>
  )
}

export default function SpecsTable() {
  return (
    <section id="specs" className="relative py-28 md:py-36 px-4">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-val-red/20 to-transparent" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <p className="section-label mb-3">Complete List</p>
        <h2 className="font-heading text-5xl md:text-7xl text-val-white tracking-tight">SPECS</h2>
        <SectionDivider />
      </motion.div>

      {/* Categories */}
      <div className="max-w-5xl mx-auto space-y-12">
        {categories.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: catIdx * 0.12 }}
          >
            {/* Category label */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-0.5 h-5 bg-val-red flex-shrink-0" />
              <h3 className="section-label">{cat.category}</h3>
            </div>

            {/* Table wrapper */}
            <div
              className="val-clip overflow-hidden"
              style={{ border: '1px solid rgba(255,70,85,0.1)' }}
            >
              <table className="w-full border-collapse">
                <thead>
                  <tr style={{ background: 'rgba(255,70,85,0.055)' }}>
                    <th className="text-left py-3 px-4 font-heading text-[9px] tracking-[0.28em] text-val-muted uppercase w-[18%]">
                      Item
                    </th>
                    <th className="text-left py-3 px-4 font-heading text-[9px] tracking-[0.28em] text-val-muted uppercase w-[18%]">
                      Brand
                    </th>
                    <th className="text-left py-3 px-4 font-heading text-[9px] tracking-[0.28em] text-val-muted uppercase w-[30%]">
                      Model
                    </th>
                    <th className="text-left py-3 px-4 font-heading text-[9px] tracking-[0.28em] text-val-muted uppercase hidden md:table-cell">
                      Key Spec
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cat.items.map((item, rowIdx) => (
                    <motion.tr
                      key={item.name}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.38,
                        delay: catIdx * 0.08 + rowIdx * 0.045,
                        ease: 'easeOut',
                      }}
                      className="group border-t border-val-red/[0.06] hover:bg-val-red/[0.045] transition-colors duration-200 cursor-default"
                    >
                      <td className="py-3.5 px-4">
                        <span className="font-heading text-val-white text-sm">{item.name}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-val-muted text-sm">{item.brand}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-val-white/80 text-sm">{item.model}</span>
                      </td>
                      <td className="py-3.5 px-4 hidden md:table-cell">
                        <span className="text-val-muted/75 text-xs">{item.spec}</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
