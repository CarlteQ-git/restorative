'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Honesty',
    description: 'We provide transparent support and build trust through genuine communication.',
  },
  {
    icon: Target,
    title: 'Responsibility',
    description: 'We follow ethical standards diligently in all our practices.',
  },
  {
    icon: CheckCircle2,
    title: 'Collaboration',
    description: 'We work closely with clients and healthcare professionals for comprehensive care.',
  },
  {
    icon: Eye,
    title: 'Respect',
    description: "We honor each client's unique experiences in a safe, inclusive environment.",
  },
]

const whyUs = [
  'Experienced professionals including DNPs, Psychologists, Counselors, and Social Workers',
  'Personalized treatment plans tailored to your unique needs and goals',
  'Holistic approach addressing psychiatric, substance abuse, and physical health',
  'Evidence-based practices proven effective for mental health conditions',
  'Electronic prescribing and lab services for secure, efficient care',
  'Comprehensive integrated clinic offering multiple services in one place',
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export function AboutContent() {
  return (
    <div className="pt-28 pb-20 bg-background">

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-widest text-primary mb-4"
        >
          Who We Are
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground leading-tight mb-5"
        >
          About{' '}
          <span className="text-primary">Restorative Psych</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm text-foreground/60 max-w-2xl mx-auto leading-relaxed"
        >
          A comprehensive integrated clinic dedicated to providing compassionate psychiatric care and addiction recovery services to every individual seeking wellness and recovery.
        </motion.p>

        {/* Decorative rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 mx-auto w-16 h-0.5 bg-primary origin-left"
        />
      </section>

      {/* ── Mission & Vision ── */}
      <section className="relative mb-24 overflow-hidden">
        {/* Background panel */}
        <div className="absolute inset-0 bg-primary/4 skew-y-1 origin-left" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative p-7 bg-white dark:bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <span className="absolute -top-3 left-6 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                Mission
              </span>
              <h2 className="text-xl font-bold font-heading text-foreground mt-3 mb-3">Our Mission</h2>
              <p className="text-sm text-foreground/60 leading-relaxed">
                To provide compassionate and comprehensive care to individuals struggling with mental health challenges and substance abuse within an integrated clinic environment. Through a collaborative and personalized approach, we aim to restore well-being, hope, and promote holistic health for every individual we serve.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative p-7 bg-white dark:bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <span className="absolute -top-3 left-6 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                Vision
              </span>
              <h2 className="text-xl font-bold font-heading text-foreground mt-3 mb-3">Our Vision</h2>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Envisioning a future where Restorative Psych Wellness Center stands as a beacon of hope and a cornerstone of integrated care — a community where stigma is replaced with understanding, and every individual receives personalized, compassionate care leading to restored wellness and lifelong resilience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            What Drives Us
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
            Our Core Values
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((value, i) => {
            const Icon = value.icon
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
                {/* Icon with animated ring on hover */}
                <div className="relative w-10 h-10 mb-4">
                  <div className="absolute inset-0 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform duration-300" />
                  <div className="relative w-10 h-10 flex items-center justify-center">
                    <Icon className="text-primary" size={20} />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-xs text-foreground/60 leading-relaxed">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            The Difference
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
            Why Choose Restorative Psych
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {whyUs.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex gap-3 items-start p-5 bg-white dark:bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className="w-6 h-6 mt-0.5 shrink-0 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle2 size={13} className="text-primary" />
              </div>
              <p className="text-xs text-foreground/70 leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  )
}