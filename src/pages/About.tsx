import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FaBullseye, FaCompass, FaMedal, FaHandshake, FaLeaf, FaPeopleGroup, FaBriefcase } from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import { company, team } from '@/data/company'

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

function VisionMission() {
  const items = [
    { icon: FaBullseye, kicker: 'Vision', body: company.vision },
    { icon: FaCompass, kicker: 'Mission', body: company.mission },
  ]
  return (
    <section id="values" className="relative bg-white py-10 sm:py-14">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {items.map((it, i) => {
          const Icon = it.icon
          const isVision = i === 0
          return (
            <motion.div
              key={it.kicker}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group relative overflow-hidden rounded-3xl p-10 text-white ${
                isVision
                  ? 'bg-gradient-to-br from-brand-indigo via-brand-indigo to-brand-indigo-900'
                  : 'bg-gradient-to-br from-brand-cyan-600 via-[#2ba8b3] to-[#1e8a94]'
              }`}
            >
              <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl transition-all duration-500 ${
                isVision ? 'bg-brand-cyan/[0.08] group-hover:bg-brand-cyan/[0.15]' : 'bg-white/[0.06] group-hover:bg-white/[0.12]'
              }`} />
              <div className={`pointer-events-none absolute -left-5 -bottom-5 h-24 w-24 rounded-full blur-xl ${
                isVision ? 'bg-white/[0.03]' : 'bg-brand-indigo/[0.08]'
              }`} />
              <div className="relative">
                <motion.div
                  whileInView={{ scale: [0.5, 1.1, 1], rotate: [0, 5, 0] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 + 0.2 }}
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:shadow-lg ${
                    isVision
                      ? 'bg-brand-cyan/20 group-hover:bg-brand-cyan/30 group-hover:shadow-brand-cyan/20'
                      : 'bg-white/20 group-hover:bg-white/30 group-hover:shadow-white/15'
                  }`}
                >
                  <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                </motion.div>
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
    <section className="relative bg-surface-alt py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-40" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Core Values"
            title={<>Five commitments. <span className="text-gradient">Every project.</span></>}
            subtitle="The non-negotiables that shape how SOMCES plans, resources and delivers every consultancy and construction assignment."
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {company.coreValues.map((v, i) => {
            const valueIcons = [FaHandshake, FaMedal, FaLeaf, FaPeopleGroup, FaBriefcase]
            const Icon = valueIcons[i] ?? FaMedal
            return (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card group card-glow"
            >
              <motion.div
                whileInView={{ scale: [0.5, 1.15, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-indigo-50 text-brand-indigo transition-all duration-300 group-hover:bg-brand-indigo group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-indigo/20"
              >
                <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
              </motion.div>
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

function OrgStructure() {
  const departments = [
    { title: 'Managing Director', desc: 'Overall company leadership and strategic direction' },
    { title: 'Engineering Department', desc: 'Architectural, structural, civil, electrical & mechanical engineering' },
    { title: 'Construction Department', desc: 'Building construction, civil works & infrastructure delivery' },
    { title: 'Project Management', desc: 'Planning, supervision, quality control & client coordination' },
    { title: 'Finance & Administration', desc: 'Financial management, HR, procurement & compliance' },
  ]
  return (
    <section id="structure" className="relative bg-white py-10 sm:py-14">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Organization"
            title={<>Our <span className="text-gradient">Structure</span></>}
            subtitle="A lean, results-driven structure that keeps senior engineers directly involved in every project."
          />
        </div>
        <div className="mx-auto mt-10 max-w-2xl space-y-4">
          {departments.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-2xl border p-6 transition-all duration-300 ${
                i === 0
                  ? 'border-brand-indigo/20 bg-brand-indigo text-white shadow-xl shadow-brand-indigo/20'
                  : 'border-black/5 bg-white hover:border-brand-indigo/15 hover:shadow-soft hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
                  i === 0 ? 'bg-white/15 text-white' : 'bg-brand-indigo-50 text-brand-indigo'
                }`}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className={`font-display text-lg font-bold ${i === 0 ? 'text-white' : 'text-ink'}`}>{d.title}</h3>
                  <p className={`mt-1 text-sm ${i === 0 ? 'text-white/70' : 'text-ink-muted'}`}>{d.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section id="team" className="relative bg-surface-alt py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Our Team"
            title={<>Thirteen disciplines. <span className="text-gradient">One accountable team.</span></>}
            subtitle="A lean, technically-led organizational structure that keeps senior engineers directly engaged in design quality and project supervision."
          />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t, i) => (
            <motion.div
              key={t.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-soft hover:-translate-y-1 card-glow"
            >
              <motion.div
                whileInView={{ scale: [0.7, 1.05, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 + 0.1 }}
                className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-indigo text-white font-display font-bold transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-indigo/25"
              >
                {t.role
                  .split(/[^A-Za-z]/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase()}
              </motion.div>
              <div>
                <div className="font-display text-base font-bold text-ink">{t.role}</div>
                <div className="mt-0.5 text-sm text-ink-muted">{t.focus}</div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-indigo-50 px-2 py-0.5 text-[11px] font-bold text-brand-indigo">
                  <span className="h-1 w-1 rounded-full bg-brand-indigo" />
                  {t.years}
                </div>
              </div>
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
    </section>
  )
}

export default function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <>
      <PageHero />
      <VisionMission />
      <CoreValues />
      <OrgStructure />
      <Team />
    </>
  )
}
