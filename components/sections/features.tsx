'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Users, Brain, Pill, MessageSquare, Shield } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Psychiatric Evaluation',
    description: 'Comprehensive assessments to diagnose and understand your mental health needs.',
  },
  {
    icon: MessageSquare,
    title: 'Personalized Therapy',
    description: 'Individual, family, couples, and group therapy tailored to your journey.',
  },
  {
    icon: Pill,
    title: 'Medication Management',
    description: 'Expert pharmaceutical care managed by our certified practitioners.',
  },
  {
    icon: Shield,
    title: 'Addiction Services',
    description: 'Comprehensive treatment including MAT and evidence-based recovery support.',
  },
  {
    icon: Users,
    title: 'Family Support',
    description: 'Involve loved ones in your recovery with family therapy and counseling.',
  },
  {
    icon: CheckCircle2,
    title: 'Holistic Care',
    description: 'We address physical, mental, and social wellness for complete recovery.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function FeaturesSection() {
  return (
    <section className="py-16 bg-white dark:bg-background border-t border-border">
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
            What We Offer
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-3">
            Our Core Services
          </h2>
          <p className="text-sm text-foreground/60 max-w-md mx-auto leading-relaxed">
            Comprehensive, integrated care designed to address all aspects of your mental health and wellness
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group p-6 bg-background dark:bg-card rounded-xl border border-border hover:border-primary/40 transition-all hover:shadow-md hover:shadow-primary/8"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon className="text-primary" size={20} />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}