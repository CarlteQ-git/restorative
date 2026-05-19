'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    accent: 'bg-primary/10 text-primary',
    items: [
      { label: 'NJ Main', value: '848-309-9360', href: 'tel:8483099360' },
      { label: 'AZ Main', value: '480-853-9709', href: 'tel:4808539709' },
      { label: 'Admin', value: '908-627-0377', href: 'tel:9086270377' },
    ],
  },
  {
    icon: Mail,
    title: 'Email',
    accent: 'bg-accent/10 text-accent',
    items: [
      { label: 'General', value: 'info@restorative-psych.com', href: 'mailto:info@restorative-psych.com' },
      { label: 'Dr. Ndungu', value: 'drmndungurestorativepsych@gmail.com', href: 'mailto:drmndungurestorativepsych@gmail.com' },
    ],
  },
  {
    icon: MapPin,
    title: 'Locations',
    accent: 'bg-primary/10 text-primary',
    items: [
      { label: 'New Jersey', value: '1145 Bordentown Ave, Suite 18, Parlin, NJ 08859', href: '#' },
      { label: 'Arizona', value: '1017 S Gilbert Rd, Mesa, AZ 85204', href: '#' },
    ],
  },
  {
    icon: Clock,
    title: 'Hours',
    accent: 'bg-accent/10 text-accent',
    items: [
      { label: 'Emergencies', value: 'Available 24/7', href: '#' },
      { label: 'Regular Hours', value: 'Call for scheduling', href: '#' },
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: 'easeOut' },
  }),
}

export function ContactContent() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all placeholder:text-foreground/30'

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
          Reach Out
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground leading-tight mb-4"
        >
          Get in <span className="text-primary">Touch</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm text-foreground/60 max-w-xl mx-auto leading-relaxed"
        >
          We&apos;re here to help. Reach out through any channel below or submit the form — we respond promptly.
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 mx-auto w-16 h-0.5 bg-primary origin-left"
        />
      </section>

      {/* ── Contact Info Cards ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info, i) => {
            const Icon = info.icon
            return (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="p-5 bg-white dark:bg-card rounded-xl border border-border hover:border-primary/35 hover:shadow-md transition-all"
              >
                <div className={`w-9 h-9 ${info.accent} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-3">{info.title}</h3>
                <div className="space-y-2.5">
                  {info.items.map((item, idx) => (
                    <div key={idx}>
                      <p className="text-xs text-foreground/40 mb-0.5">{item.label}</p>
                      <a
                        href={item.href}
                        className="text-xs text-primary hover:text-primary/80 transition-colors leading-snug block"
                      >
                        {item.value}
                      </a>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Left — intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Send a Message
            </p>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground leading-tight">
              We&apos;d love to hear from you
            </h2>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Fill out the form and our team will get back to you as soon as possible. For emergencies, please call directly.
            </p>

            {/* Trust badges */}
            <div className="space-y-2 pt-2">
              {[
                '24/7 emergency support',
                'Multiple convenient locations',
                'Accepting most insurance plans',
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={12} className="text-primary" />
                  </div>
                  <span className="text-xs text-foreground/60">{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-6 bg-white dark:bg-card rounded-2xl border border-border shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-medium text-foreground/70">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-medium text-foreground/70">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="phone" className="block text-xs font-medium text-foreground/70">
                  Phone Number <span className="text-foreground/30">(optional)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="(123) 456-7890"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-medium text-foreground/70">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us how we can help..."
                />
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-xs"
                >
                  <CheckCircle2 size={15} />
                  Thank you! We&apos;ll get back to you soon.
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
              >
                <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                Send Message
              </motion.button>
            </form>

            <p className="text-center text-xs text-foreground/40 mt-4">
              For immediate assistance, call us directly. Available 24/7 for emergencies.
            </p>
          </motion.div>

        </div>
      </section>

    </div>
  )
}