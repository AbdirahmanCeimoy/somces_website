import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { company } from '@/data/company'

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-14">
      <div className="absolute inset-0 -z-10">
        <img src="/images/team/meeting.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-white/[0.06] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 left-[15%] h-40 w-40 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
      </div>
      <div className="container-x relative text-center text-white">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip-cyan border-white/20 bg-white/10 text-brand-cyan"
          >
            About SOMCES
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Founded in {company.founded}.{' '}
            <span className="text-brand-cyan">Still building the future.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            {company.full} is a Mogadishu-based civil engineering and consultancy firm that
            brings together architects, structural, electrical, mechanical, geotechnical
            engineers, and quantity surveyors under one roof.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function AboutContent() {
  const highlights = [
    { label: 'Founded', value: String(company.founded) },
    { label: 'Headquarters', value: 'Mogadishu, Somalia' },
    { label: 'Disciplines', value: '13+ Engineering' },
    { label: 'Certifications', value: 'Public Works Certified' },
  ]
  return (
    <section className="relative bg-white py-10 sm:py-14">
      <div className="container-x">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="heading-lg text-ink">
              Who We <span className="text-gradient">Are</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-ink-muted">
              {company.full} is an integrated engineering consultancy and construction supervision
              firm headquartered in Mogadishu, Somalia. Since {company.founded}, we have delivered
              professional services spanning architectural design, structural analysis, civil
              infrastructure, electrical and mechanical engineering, environmental impact assessment,
              geotechnical investigations, quantity surveying, and full-cycle project management.
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-ink-muted">
              We work with international organizations, government agencies, and private developers
              to build resilient infrastructure that serves communities across Somalia.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group rounded-2xl border border-black/5 bg-surface-alt p-5 text-center transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-soft card-glow"
              >
                <div className="font-display text-2xl font-bold text-brand-indigo">{h.value}</div>
                <div className="mt-1 text-sm text-ink-muted">{h.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-10 overflow-hidden rounded-3xl bg-brand-indigo p-10 text-white sm:p-14"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
            <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-white/[0.04] blur-2xl" />
            <div className="relative grid gap-6 lg:grid-cols-5 lg:items-center">
              <div className="lg:col-span-3">
                <h3 className="heading-md">Quality Is Our Standard.</h3>
                <p className="mt-3 text-white/85">
                  Public Works certified by the Federal Government of Somalia. Fully tax-compliant.
                  Over 10 years of professional experience with verified project completions.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-2 lg:justify-end">
                <Link
                  to="/projects"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-transform duration-300 hover:scale-105"
                >
                  See Projects <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-ghost border-white/30 transition-transform duration-300 hover:scale-105">
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero />
      <AboutContent />
    </>
  )
}
