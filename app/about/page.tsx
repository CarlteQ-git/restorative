import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { AboutContent } from '@/components/about-content'

export const metadata = {
  title: 'About Us | Restorative Psych',
  description: 'Learn about Restorative Psych Wellness Center and our mission to provide compassionate mental health care',
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutContent />
      <Footer />
    </main>
  )
}
