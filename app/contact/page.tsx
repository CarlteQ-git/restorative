import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ContactContent } from '@/components/contact-content'

export const metadata = {
  title: 'Contact Us | Restorative Psych',
  description: 'Get in touch with Restorative Psych Wellness Center for psychiatric care and addiction recovery services',
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <ContactContent />
      <Footer />
    </main>
  )
}
