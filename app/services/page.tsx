import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ServicesContent } from '@/components/services-content'

export const metadata = {
  title: 'Services | Restorative Psych',
  description: 'Comprehensive psychiatric and addiction recovery services including therapy, medication management, and holistic wellness care',
}

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <ServicesContent />
      <Footer />
    </main>
  )
}
