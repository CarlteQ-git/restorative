'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'

const team = [
  {
    name: 'Dr. Joseph Kimani',
    title: 'DNP, PMHNP-BC, Founder & CEO',
    image: '/images/kimani.png',
    specialties: ['Family Psychiatry', 'Addiction Treatment', 'Psychiatric Nurse Practitioner'],
    description:
      'With extensive experience across all age groups and expertise in opioid addiction treatment, Dr. Kimani brings compassionate, evidence-based care to every patient.',
    location: 'NJ Main Office',
  },
  {
    name: 'Dr. Mary Ndungu',
    title: 'MSN, APRN, PMHNP-BC, DNP · CEO AZ Office',
    image: '/images/mary.png',
    specialties: ['Psychiatric Mental Health', 'Patient-Focused Care', 'Psychotherapy'],
    description:
      'With 10+ years of inpatient and outpatient experience, Dr. Ndungu is dedicated to combating mental health stigma and providing holistic wellness.',
    location: 'AZ Main Office',
  },
]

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
    transition: { duration: 0.5 },
  },
}

export function TeamSection() {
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
            Our Experts
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-3">
            Meet Our Expert Team
          </h2>
          <p className="text-sm text-foreground/60 max-w-md mx-auto leading-relaxed">
            Experienced healthcare professionals dedicated to your recovery
          </p>
        </motion.div>

        {/* Team Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group p-6 bg-background dark:bg-card rounded-xl border border-border hover:border-primary/40 transition-all hover:shadow-md hover:shadow-primary/8"
            >
              {/* Photo */}
              <div className="w-24 h-24 relative rounded-full overflow-hidden mb-4 mx-auto">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name & Title */}
              <h3 className="text-base font-bold font-heading text-foreground mb-1 text-center">
                {member.name}
              </h3>
              <p className="text-xs text-primary font-medium mb-3 text-center">
                {member.title}
              </p>

              {/* Description */}
              <p className="text-xs text-foreground/60 leading-relaxed mb-4 text-center">
                {member.description}
              </p>

              {/* Specialties */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-foreground mb-2">Specialties</p>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {member.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-foreground/50 text-xs justify-center">
                <MapPin size={13} className="text-primary" />
                {member.location}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Phone */}
          <div className="p-6 bg-background dark:bg-card rounded-xl border border-border">
            <h3 className="text-sm font-semibold font-heading text-foreground mb-3 flex items-center gap-2">
              <Phone className="text-primary" size={16} />
              Contact Us
            </h3>
            <div className="space-y-2 text-xs text-foreground/60">
              <p><span className="font-medium text-foreground">NJ Main:</span> 848-309-9360</p>
              <p><span className="font-medium text-foreground">AZ Main:</span> 480-853-9709</p>
              <p><span className="font-medium text-foreground">Admin:</span> 908-627-0377</p>
            </div>
          </div>

          {/* Email */}
          <div className="p-6 bg-background dark:bg-card rounded-xl border border-border">
            <h3 className="text-sm font-semibold font-heading text-foreground mb-3 flex items-center gap-2">
              <Mail className="text-accent" size={16} />
              Email
            </h3>
            <div className="space-y-2 text-xs text-foreground/60">
              <p><span className="font-medium text-foreground">General:</span> info@restorative-psych.com</p>
              <p><span className="font-medium text-foreground">Dr. Ndungu:</span> drmndungurestorativepsych@gmail.com</p>
              <p className="text-foreground/40">Available 24/7 for emergencies</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}