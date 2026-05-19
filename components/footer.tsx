'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ]

  const services = [
    'Psychiatric Evaluation',
    'Psychotherapy',
    'Addiction Services',
    'Medication Management',
    'Family Therapy',
    'Crisis Support',
  ]

  const locations = [
    {
      name: 'New Jersey',
      address: '1145 Bordentown Ave, Suite 18, Parlin, NJ 08859',
      phone: '848-309-9360',
    },
    {
      name: 'Arizona',
      address: '1017 S Gilbert Rd, Mesa, AZ 85204',
      phone: '480-853-9709',
    },
  ]

  return (
    <footer className="bg-[#0f1a14] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-01.png"
                alt="Restorative Psych"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <span className="font-heading font-bold text-sm text-white">
                Restorative Psych
              </span>
            </Link>
            <p className="text-white/55 text-xs leading-relaxed mb-5">
              Compassionate psychiatric care and addiction recovery services dedicated to restoring wellness and hope.
            </p>
            <div className="flex gap-3">
              {[Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/8 text-white/50 hover:bg-primary/30 hover:text-white transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Contact
            </h3>
            <div className="space-y-3">
              <div className="flex gap-2.5 items-start">
                <Phone size={15} className="text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-white/60 text-xs">NJ: 848-309-9360</p>
                  <p className="text-white/60 text-xs">AZ: 480-853-9709</p>
                </div>
              </div>
              <a
                href="mailto:info@restorative-psych.com"
                className="flex gap-2.5 items-start text-white/60 hover:text-white transition-colors group"
              >
                <Mail size={15} className="text-accent shrink-0 mt-0.5" />
                <span className="text-xs">info@restorative-psych.com</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Locations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 pb-10 border-b border-white/10"
        >
          {locations.map((location, index) => (
            <div key={index} className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={14} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">{location.name}</h4>
                <p className="text-white/50 text-xs mb-1.5 leading-relaxed">{location.address}</p>
                <a
                  href={`tel:${location.phone.replace(/[^\d]/g, '')}`}
                  className="text-primary hover:text-primary/80 transition-colors text-xs font-medium"
                >
                  {location.phone}
                </a>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-3"
        >
          <p className="text-xs text-white/35">
            © {currentYear} Restorative Psych Wellness Center. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="#" className="text-xs text-white/35 hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-white/35 hover:text-white/70 transition-colors">
              Terms of Service
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  )
}