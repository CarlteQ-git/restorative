'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    title: 'Psychiatric Evaluation & Management',
    description:
      'Our expert team conducts thorough evaluations and provides ongoing medication management for all psychiatric conditions.',
    image: '/images/community-care.jpg',
    highlight: 'Comprehensive Assessments',
  },
  {
    title: 'Evidence-Based Therapy',
    description:
      'From individual counseling to family therapy, our licensed therapists provide personalized treatment in supportive settings.',
    image: '/images/therapy-session.jpg',
    highlight: 'Multiple Therapy Modalities',
  },
  {
    title: 'Addiction Recovery Services',
    description:
      'Including Medication-Assisted Treatment (MAT), Suboxone prescriptions, and intensive recovery support programs.',
    image: '/images/recovery-journey.jpg',
    highlight: 'Holistic Recovery',
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            How We Help
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-3">
            Services Tailored to Your Needs
          </h2>
          <p className="text-sm text-foreground/60 max-w-md mx-auto leading-relaxed">
            Each service is designed with your recovery journey in mind
          </p>
        </motion.div>

        {/* Service Rows */}
        <div className="space-y-14">
          {services.map((service, index) => {
            const swap = index % 2 === 1
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {swap ? (
                  <>
                    {/* Content */}
                    <ServiceContent service={service} />
                    {/* Image */}
                    <ServiceImage service={service} />
                  </>
                ) : (
                  <>
                    {/* Image */}
                    <ServiceImage service={service} />
                    {/* Content */}
                    <ServiceContent service={service} />
                  </>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ServiceImage({ service }: { service: (typeof services)[0] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3 }}
      className="relative h-[300px] rounded-2xl overflow-hidden group border border-border"
    >
      <Image
        src={service.image}
        alt={service.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </motion.div>
  )
}

function ServiceContent({ service }: { service: (typeof services)[0] }) {
  return (
    <div className="space-y-4">
      <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
        {service.highlight}
      </span>
      <h3 className="text-xl md:text-2xl font-bold font-heading text-foreground">
        {service.title}
      </h3>
      <p className="text-sm text-foreground/60 leading-relaxed">
        {service.description}
      </p>
      <motion.button
        whileHover={{ x: 4 }}
        className="inline-flex items-center gap-2 text-primary text-sm font-medium transition-all group"
      >
        Learn More
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </div>
  )
}