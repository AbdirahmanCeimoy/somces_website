import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const heroImages = [
  '/images/projects/jcc-tower.jpeg',
  '/images/projects/central-bank.jpeg',
  '/images/projects/mogadishu-stadium.jpeg',
  '/images/projects/ugaas-noor-airport.jpeg',
  '/images/projects/keysaney-hospital.jpeg',
  '/images/projects/giz-engineering.jpeg',
]

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[—–]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
import {
  FaBuilding, FaDroplet, FaSolarPanel, FaCompassDrafting, FaWater,
  FaPlaneUp, FaRoad, FaHospital, FaCampground,
  FaBriefcase, FaGears, FaShieldHalved, FaUsers, FaCircleCheck,
} from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import AnimatedCounter from '@/components/AnimatedCounter'

import { company, services, sectors } from '@/data/company'
import { useProjects } from '@/hooks/useProjects'
import { useClients } from '@/hooks/useClients'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2: FaBuilding, Droplets: FaDroplet, Sun: FaSolarPanel, Ruler: FaCompassDrafting,
  Waves: FaWater, Plane: FaPlaneUp, Milestone: FaRoad, HeartPulse: FaHospital,
  Tent: FaCampground,
  Building: FaBuilding, Briefcase: FaBriefcase, PenRuler: FaCompassDrafting,
}

function HeroSlideshow() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroImages.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl shadow-brand-indigo/10 sm:aspect-[3/4] lg:aspect-auto lg:h-[520px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={heroImages[current]}
            alt="SOMCES project"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-brand-indigo/15 to-brand-cyan/10"
      />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-brand-cyan/30"
      />
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full bg-brand-indigo/20"
      />
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-brand-indigo-50/30 to-brand-cyan-50/20 pt-20 pb-10 lg:pt-24 lg:pb-14">
      {/* Floating decorative shapes — only on the right/image side */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-brand-indigo/[0.04] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 right-[20%] h-40 w-40 rounded-full bg-brand-cyan/[0.05] blur-3xl" />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-24 right-[30%] h-3 w-3 rounded-full border-2 border-brand-indigo/10"
        />
        <motion.div
          animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-[55%] right-[8%] h-2.5 w-2.5 rounded-full bg-brand-cyan/20"
        />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-indigo/15 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-indigo backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              Engineering Excellence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              Engineered with{' '}
              <span className="relative inline-block text-brand-cyan">
                Precision
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-brand-cyan/40"
                />
              </span>{' '}
              and Built for{' '}
              <span className="relative inline-block text-brand-indigo">
                Community
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-brand-indigo/40"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted"
            >
              {company.full} — delivering integrated engineering design, construction
              supervision, borehole drilling and project management for government,
              UN-affiliated and private-sector clients across Somalia.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-indigo px-6 py-3 text-sm font-bold text-white transition-all hover:bg-brand-indigo-700 hover:shadow-lg hover:shadow-brand-indigo/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore Our Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-ink transition-all hover:border-brand-indigo/30 hover:bg-brand-indigo-50 hover:text-brand-indigo"
              >
                Start a Conversation <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-12 flex gap-10"
            >
              {company.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                >
                  <div className="font-display text-3xl font-bold text-brand-indigo sm:text-4xl">
                    <AnimatedCounter value={s.value} />
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {s.label}
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                    className="mt-2 h-0.5 w-10 origin-left rounded-full bg-gradient-to-r from-brand-indigo to-brand-cyan"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — image slideshow */}
          <HeroSlideshow />
        </div>
      </div>
    </section>
  )
}

function ServicesPreview() {
  const top = services.slice(0, 6)
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="What we do"
            title={
              <>
                A multi-disciplinary engineering<br />
                team <span className="text-gradient">under one roof.</span>
              </>
            }
            subtitle="From feasibility and design through tendering, construction supervision and handover — ten service lines covering the full project lifecycle."
          />
          <Link to="/services" className="btn-outline mt-6 inline-flex">
            All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((s, i) => {
            const Icon = iconMap[s.icon] ?? FaBuilding
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Link to={`/services#${s.slug}`} className="card card-glow group block h-full">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-indigo-50 text-brand-indigo transition-all duration-300 group-hover:bg-brand-indigo group-hover:text-white group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{s.short}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-indigo">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ValueProps() {
  const items = [
    {
      icon: FaGears,
      title: 'Multi-disciplinary under one roof',
      body: 'Architecture, structural, electrical, mechanical, geotechnical engineering, and quantity surveying — integrated on every project.',
    },
    {
      icon: FaShieldHalved,
      title: 'Local knowledge, international standards',
      body: 'Mogadishu-based team combining on-the-ground Somali market knowledge with design and supervision aligned to international standards.',
    },
    {
      icon: FaUsers,
      title: 'Track record with diverse clients',
      body: 'Government ministries, UN-affiliated implementing partners, Somali Red Crescent Society, international and national NGOs, and private developers.',
    },
    {
      icon: FaCircleCheck,
      title: 'End-to-end capability',
      body: 'Feasibility, design, BoQ/tender documentation, and construction supervision — delivered by the same team.',
    },
  ]
  return (
    <section className="section relative overflow-hidden bg-surface-alt">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-40" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Why SOMCES"
            title={
              <>
                Trusted partners for <span className="text-gradient">sustainable</span> infrastructure.
              </>
            }
            subtitle="Four reasons government, UN-affiliated and private-sector clients choose SOMCES for their most important work."
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group overflow-hidden rounded-3xl border border-black/5 bg-white p-8 transition-all duration-300 hover:border-brand-indigo/20 hover:shadow-lg hover:shadow-brand-indigo/[0.08] hover:-translate-y-1 gradient-border-left"
              >
                <motion.div
                  whileInView={{ scale: [0.5, 1.15, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-indigo text-white transition-transform duration-300 group-hover:scale-110"
                >
                  <Icon className="h-7 w-7" />
                </motion.div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{it.title}</h3>
                <p className="mt-3 text-ink-muted">{it.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProjectsStrip() {
  const { projects } = useProjects()
  const featured = projects.slice(0, 6)
  return (
    <section className="section relative bg-white">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Portfolio"
            title={
              <>
                Projects that{' '}
                <span className="text-gradient">shape Somalia.</span>
              </>
            }
            subtitle="A snapshot of verified assignments — towers, stadiums, airports, borehole drilling, solar irrigation, flood mitigation and more."
          />
          <Link to="/projects" className="btn-outline mt-6 inline-flex">
            All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <Link
                to={`/projects/${slugify(p.title)}`}
                className="card-glow group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-300 hover:border-brand-indigo/15 hover:-translate-y-1.5"
              >
                <div className="relative h-48 overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-700 to-brand-indigo-900">
                      <FaBuilding className="h-12 w-12 text-white/15" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 group-hover:from-black/70" />
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                    {p.category}
                  </motion.div>
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <div className="text-xs font-semibold uppercase tracking-widest text-brand-cyan">
                      {p.location}
                    </div>
                    <div className="mt-1 font-display text-lg font-bold leading-tight drop-shadow">
                      {p.title}
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-ink-muted">{p.summary}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 text-xs">
                    <div>
                      <div className="font-semibold text-ink">{p.client}</div>
                      <div className="text-ink-muted">{p.year}</div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectorsBand() {
  return (
    <section className="section relative overflow-hidden bg-surface-dark text-white">
      <div className="absolute inset-0">
        <img src="/images/hero/stadium-front.jpeg" alt="" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/80 to-surface-dark/85" />
      </div>

      {/* Floating shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -15, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-[10%] h-32 w-32 rounded-full border border-white/5"
        />
        <motion.div
          animate={{ y: [0, 12, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-20 right-[15%] h-24 w-24 rounded-full border border-brand-cyan/10"
        />
      </div>

      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            light
            align="center"
            kicker="Sectors"
            title={
              <>
                Eight sectors.{' '}
                <span className="text-brand-cyan">One team.</span>
              </>
            }
            subtitle="From commercial towers to humanitarian WASH, from aviation to flood defense — real experience across the sectors that matter most for Somalia."
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => {
            const Icon = iconMap[s.icon] ?? FaBuilding
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan transition-all duration-300 group-hover:bg-brand-cyan/25 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-cyan/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{s.name}</h3>
                <p className="mt-2 text-sm text-white/60">{s.experience}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClientsWall() {
  const clients = useClients()
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Our Clients"
            title={
              <>
                Governments, UN agencies, NGOs and{' '}
                <span className="text-gradient">leading developers.</span>
              </>
            }
            subtitle="SOMCES has worked with a diverse range of clients across various industries."
          />
        </div>

        {/* Marquee auto-scroll */}
        <div className="fade-edges mt-12 overflow-hidden">
          <div className="marquee-track">
            {[...clients, ...clients].map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="mx-3 flex h-28 w-44 flex-shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white p-5"
              >
                {c.logo ? (
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className="max-h-16 max-w-[120px] object-contain"
                  />
                ) : (
                  <span className="font-display text-sm font-bold text-ink-muted">{c.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-16">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-brand-indigo p-10 sm:p-16"
        >
          {/* Decorative elements */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-white/5"
            />
            <motion.div
              animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-brand-cyan/10"
            />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute top-10 left-[30%] h-3 w-3 rounded-full bg-white/10"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-12 right-[25%] h-2 w-2 rounded-full bg-brand-cyan/20"
            />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-5 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <h2 className="heading-lg text-white">
                Have a project in mind? <br />
                Let's design it together.
              </h2>
              <p className="mt-4 max-w-2xl text-white/80">
                Whether it's a borehole program for IDP camps, a residential tower, a solar
                irrigation scheme or a flood-defense assessment — our multi-disciplinary team is
                ready to help you scope, design and deliver.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 lg:col-span-2 lg:justify-end"
            >
              <Link
                to="/contact"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-all hover:bg-brand-indigo-50 hover:scale-[1.03] active:scale-[0.98]"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${company.emails[0]}`} className="btn-ghost border-white/30 text-white">
                {company.emails[0]}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <ValueProps />
      <ProjectsStrip />
      <SectorsBand />
      <ClientsWall />
      <CTA />
    </>
  )
}
