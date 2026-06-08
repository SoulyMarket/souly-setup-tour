import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import GearShowcase from '@/components/GearShowcase'
import SetupGallery from '@/components/SetupGallery'
import SpecsTable from '@/components/SpecsTable'
import CTA from '@/components/CTA'

export default function Page() {
  return (
    <main className="relative bg-val-bg text-val-white font-body overflow-hidden">
      <Navbar />
      <Hero />
      <GearShowcase />
      <SetupGallery />
      <SpecsTable />
      <CTA />
    </main>
  )
}
