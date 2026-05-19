'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="relative w-full pt-24 pb-14 overflow-hidden bg-background">
      {/* Subtle background blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/6 rounded-full filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-accent/6 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-secondary/6 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4">
              {/* Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full"
              >
                <Heart size={13} className="animate-pulse" />
                <span className="text-xs font-medium">Your Path to Wellness Starts Here</span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={itemVariants}
                className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading leading-tight text-pretty"
              >
                <span className="text-primary">Restorative Care</span>
                <br />
                <span className="text-foreground">for Your Mind</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-sm text-foreground/60 max-w-md leading-relaxed"
              >
                Compassionate, comprehensive psychiatric and addiction recovery services designed
                to restore hope, wellness, and empower your recovery journey.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20 transition-all group"
              >
                Start Your Journey
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-all"
              >
                Learn More
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <div className="text-xl font-bold text-primary">100%</div>
                <p className="text-xs text-foreground/50 mt-0.5">Personalized Care</p>
              </div>
              <div>
                <div className="text-xl font-bold text-accent">24/7</div>
                <p className="text-xs text-foreground/50 mt-0.5">Support Available</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={itemVariants}
            className="relative h-[440px] lg:h-[520px]"
          >
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-primary/15">
              <Image
                src="/images/hero-wellness.jpg"
                alt="Restorative Wellness Center"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-5 -left-5 bg-white dark:bg-card rounded-xl p-3.5 shadow-xl max-w-xs z-20 border border-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Heart className="text-primary" size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Compassionate Care</p>
                  <p className="text-xs text-foreground/50">Evidence-based treatment</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}