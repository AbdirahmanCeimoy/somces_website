import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FaBullseye, FaCompass, FaMedal, FaHandshake, FaLeaf, FaPeopleGroup, FaBriefcase } from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import { company, team } from '@/data/company'

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/team/meeting.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">About SOMCES</span>
          <h1 className="heading-xl mt-5 text-white">
            Founded in {company.founded}.{' '}
            <span className="text-brand-cyan">Still building the future.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            {company.full} is a Mogadishu-based civil engineering and consultancy firm that
            brings together architects, structural, electrical, mechanical, geotechnical
            engineers, and quantity surveyors under one roof.
          </p>
        </div>
      </div>
    </section>
  )
}

function VisionMission() {
  const items = [
    { icon: FaBullseye, kicker: 'Vision', body: company.vision },
    { icon: FaCompass, kicker: 'Mission', body: company.mission },
  ]
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {items.map((it, i) => {
          const Icon = it.icon
          return (
            <motion.div
              key={it.kicker}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl bg-brand-indigo p-10 text-white"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 font-display text-xs font-bold uppercase tracking-widest text-white/70">
                  Our {it.kicker}
                </div>
                <p className="mt-3 font-display text-xl font-semibold leading-snug">{it.body}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function CoreValues() {
  return (
    <section className="section bg-surface-alt">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Core Values"
            title={<>Five commitments. <span className="text-gradient">Every project.</span></>}
            subtitle="The non-negotiables that shape how SOMCES plans, resources and delivers every consultancy and construction assignment."
          />
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {company.coreValues.map((v, i) => {
            const valueIcons = [FaHandshake, FaMedal, FaLeaf, FaPeopleGroup, FaBriefcase]
            const Icon = valueIcons[i] ?? FaMedal
            return (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card group"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-indigo-50 text-brand-indigo transition-colors group-hover:bg-brand-indigo group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{v.body}</p>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Our Team"
            title={<>Thirteen disciplines. <span className="text-gradient">One accountable team.</span></>}
            subtitle="A lean, technically-led organizational structure that keeps senior engineers directly engaged in design quality and project supervision."
          />
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t, i) => (
            <motion.div
              key={t.role}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="group flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-soft hover:-translate-y-0.5"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-indigo text-white font-display font-bold">
                {t.role
                  .split(/[^A-Za-z]/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase()}
              </div>
              <div>
                <div className="font-display text-base font-bold text-ink">{t.role}</div>
                <div className="mt-0.5 text-sm text-ink-muted">{t.focus}</div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-cyan-50 px-2 py-0.5 text-[11px] font-bold text-brand-cyan-700">
                  <span className="h-1 w-1 rounded-full bg-brand-cyan" />
                  {t.years}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-brand-indigo p-10 text-white sm:p-14">
          <div className="grid gap-6 lg:grid-cols-5 lg:items-center">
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
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo"
              >
                See Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost border-white/30">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero />
      <VisionMission />
      <CoreValues />
      <Team />
    </>
  )
}
