'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Lightbulb, Heart, Zap } from 'lucide-react'

export function CTASection() {
  const benefits = [
    { icon: Heart, text: 'Compassionate Care' },
    { icon: Lightbulb, text: 'Evidence-Based' },
    { icon: Zap, text: 'Personalized' },
  ]

  return (
    <section className="relative py-16 overflow-hidden border-t border-border">
      {/* Subtle background blobs */}
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/8 rounded-full filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/8 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Take the First Step
          </p>

          {/* Heading */}
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4 leading-tight">
            Ready to Begin Your
            <br />
            <span className="text-primary">Recovery Journey?</span>
          </h2>

          {/* Description */}
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mb-10 leading-relaxed">
            Take the first step towards restored wellness and hope. Our compassionate team is ready to support you every step of the way.
          </p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className="flex flex-col items-center gap-2.5 p-4 rounded-xl bg-white/70 dark:bg-card/60 backdrop-blur-sm border border-border hover:border-primary/30 transition-all"
                >
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="text-primary" size={18} />
                  </div>
                  <span className="text-xs font-medium text-foreground">{benefit.text}</span>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20 transition-all group"
            >
              Start Your Journey
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="tel:848-309-9360"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-all"
            >
              Call NJ: 848-309-9360
            </Link>
          </motion.div>

          {/* Footer note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 text-xs text-foreground/40"
          >
            Available 24/7 for support · Multiple convenient locations · Accepting most insurance plans
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}