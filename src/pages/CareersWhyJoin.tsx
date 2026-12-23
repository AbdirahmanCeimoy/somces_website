import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, TrendingUp, Users, Shield, Target, Zap } from 'lucide-react'

const perks = [
  { icon: Globe, title: 'Multi-Sector Projects', desc: 'Work across water, buildings, aviation, health, energy and infrastructure.' },
  { icon: TrendingUp, title: 'Professional Growth', desc: 'Collaborate with 15+ years of institutional engineering expertise.' },
  { icon: Users, title: 'Community Impact', desc: "Shape Somalia's built environment and improve lives through engineering." },
  { icon: Shield, title: 'Modern Standards', desc: 'Practice with international engineering standards and modern techniques.' },
  { icon: Target, title: 'Real Projects', desc: 'Contribute to live projects from day one — not busywork.' },
  { icon: Zap, title: 'Innovation Culture', desc: 'Bring new ideas and technologies to solve real engineering challenges.' },
]

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-14">
      <div className="absolute inset-0 -z-10 bg-brand-indigo" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-white/[0.04] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 left-[15%] h-40 w-40 rounded-full bg-brand-cyan/[0.06] blur-3xl" />
      </div>
      <div className="container-x relative text-center text-white">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip-cyan border-white/20 bg-white/10 text-brand-cyan"
          >
            Why SOMCES
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Why Join <span className="text-brand-cyan">SOMCES?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            At SOMCES, every team member contributes to real-world impact
            across Somalia's infrastructure and development.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function CareersWhyJoin() {
  return (
    <>
      <PageHero />

      <section className="section relative bg-white">
        <div className="container-x relative">
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group rounded-2xl border border-black/5 bg-white p-6 transition-all duration-300 hover:border-brand-indigo/15 hover:-translate-y-1 card-glow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-indigo-50">
                  <perk.icon className="h-6 w-6 text-brand-indigo" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{perk.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-16 overflow-hidden rounded-3xl bg-brand-indigo p-10 text-center text-white sm:p-14"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
            <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-white/[0.04] blur-2xl" />
            <div className="relative flex flex-col items-center gap-4">
              <h3 className="heading-md">Ready to make an impact?</h3>
              <p className="max-w-xl text-white/80">
                Join our team and contribute to building Somalia's future. Submit your CV today.
              </p>
              <Link
                to="/careers/submit"
                className="btn-shine mt-2 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-transform duration-300 hover:scale-105"
              >
                Submit Your CV <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
