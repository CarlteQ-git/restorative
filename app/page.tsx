import { HeroSection } from '@/components/sections/hero'
import { FeaturesSection } from '@/components/sections/features'
import { ServicesSection } from '@/components/sections/services'
import { TeamSection } from '@/components/sections/team'
import { CTASection } from '@/components/sections/cta'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <TeamSection />
      <CTASection />
      <Footer />
    </main>
  )
}
