'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle2, Users, Brain, Pill, MessageSquare, Shield, Zap } from 'lucide-react'

const serviceDetails = [
  {
    icon: Brain,
    title: 'Comprehensive Psychiatric Evaluation',
    description: 'Our expert staff conducts thorough psychiatric evaluations to ensure accurate diagnoses and enhance treatment outcomes.',
    features: [
      'Assessment of psychotic spectrum disorders',
      'Mood and anxiety disorder evaluation',
      'Personality disorder assessment',
      'Learning and cognitive impairment testing',
    ],
    image: '/images/community-care.jpg',
  },
  {
    icon: MessageSquare,
    title: 'Tailored Psychotherapy',
    description: 'Personalized therapy addressing mental health challenges through evidence-based approaches.',
    features: [
      'Individual therapy for all ages',
      'Family therapy and counseling',
      'Couples therapy',
      'Group therapy sessions',
    ],
    image: '/images/therapy-session.jpg',
  },
  {
    icon: Pill,
    title: 'Medication Management',
    description: 'Expert pharmaceutical care managed by our certified psychiatric nurse practitioners.',
    features: [
      'Medication evaluation and management',
      'Psychiatric medication optimization',
      'E-prescribing for security and efficiency',
      'Regular monitoring and adjustments',
    ],
    image: '/images/recovery-journey.jpg',
  },
  {
    icon: Shield,
    title: 'Addiction Recovery Services',
    description: 'Comprehensive treatment for substance use disorders including Medication-Assisted Treatment (MAT).',
    features: [
      'Suboxone prescriptions with DEA waiver',
      'Vivitrol injection therapy',
      'Intensive outpatient programs',
      'Relapse prevention strategies',
    ],
    image: '/images/hero-wellness.jpg',
  },
  {
    icon: Users,
    title: 'Family Support & Education',
    description: 'Involve your loved ones in the recovery journey with family-focused services.',
    features: [
      'Family therapy sessions',
      'Caregiver education and support',
      'Crisis family counseling',
      'Support group facilitation',
    ],
    image: '/images/community-care.jpg',
  },
  {
    icon: Zap,
    title: '24/7 Crisis Support',
    description: 'Always available when you need us most. Immediate support for mental health crises.',
    features: [
      'Emergency crisis intervention',
      'On-call psychiatric support',
      'De-escalation techniques',
      'Hospital and emergency coordination',
    ],
    image: '/images/therapy-session.jpg',
  },
]

const approaches = [
  {
    number: '01',
    title: 'Integrated Care Model',
    description: 'We seamlessly coordinate psychiatric care, therapy, and addiction services in one comprehensive clinic environment.',
    points: [
      'One-stop care coordination',
      'Unified medical records',
      'Collaborative treatment planning',
      'Consistent provider relationships',
    ],
  },
  {
    number: '02',
    title: 'Evidence-Based Treatment',
    description: 'All our services are grounded in research-proven therapeutic approaches and current clinical guidelines.',
    points: [
      'Latest treatment modalities',
      'Proven medication protocols',
      'Scientifically-backed therapy methods',
      'Continuous professional development',
    ],
  },
  {
    number: '03',
    title: 'Personalized Care Plans',
    description: 'We develop individualized treatment plans tailored to your specific needs, goals, and life circumstances.',
    points: [
      'Comprehensive assessments',
      'Customized treatment goals',
      'Regular progress monitoring',
      'Flexible, adaptive planning',
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: 'easeOut' },
  }),
}

export function ServicesContent() {
  return (
    <div className="pt-28 pb-20 bg-background">

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-widest text-primary mb-4"
        >
          Full-Spectrum Care
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground leading-tight mb-4"
        >
          Comprehensive{' '}
          <span className="text-primary">Mental Health Care</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm text-foreground/60 max-w-xl mx-auto leading-relaxed"
        >
          A full spectrum of psychiatric and addiction recovery services designed to meet your unique needs at every stage of your wellness journey.
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 mx-auto w-16 h-0.5 bg-primary origin-left"
        />
      </section>

      {/* ── Services Grid ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviceDetails.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group p-6 bg-white dark:bg-card rounded-xl border border-border hover:border-primary/40 hover:shadow-md transition-all"
              >
                {/* Icon */}
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon className="text-primary" size={20} />
                </div>

                <h3 className="text-sm font-bold text-foreground mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs text-foreground/55 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-1.5">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-foreground/60">
                      <CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── Our Approach ── */}
      <section className="relative overflow-hidden">
        {/* Subtle angled background */}
        <div className="absolute inset-0 bg-primary/4 -skew-y-1 origin-right" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              How We Work
            </p>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
              Our Approach
            </h2>
          </motion.div>

          <div className="space-y-5">
            {approaches.map((approach, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group p-6 bg-white dark:bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <div className="flex gap-5 items-start">
                  {/* Large number */}
                  <span className="text-4xl font-bold font-heading text-primary/15 group-hover:text-primary/25 transition-colors leading-none select-none shrink-0">
                    {approach.number}
                  </span>

                  <div className="flex-1">
                    <h3 className="text-base font-bold font-heading text-foreground mb-2">
                      {approach.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                      {approach.description}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {approach.points.map((point, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span className="text-xs text-foreground/60">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}