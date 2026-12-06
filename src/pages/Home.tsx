import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[—–]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
import {
  FaBuilding, FaDroplet, FaSolarPanel, FaCompassDrafting, FaWater,
  FaPlaneUp, FaRoad, FaHospital, FaCampground, FaClipboardCheck,
  FaBriefcase, FaGears, FaShieldHalved, FaUsers, FaCircleCheck,
} from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import AnimatedCounter from '@/components/AnimatedCounter'
import { company, services, clients, sectors } from '@/data/company'
import { useProjects } from '@/hooks/useProjects'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2: FaBuilding, Droplets: FaDroplet, Sun: FaSolarPanel, Ruler: FaCompassDrafting,
  Waves: FaWater, Plane: FaPlaneUp, Milestone: FaRoad, HeartPulse: FaHospital,
  Tent: FaCampground, ClipboardCheck: FaClipboardCheck,
  Building: FaBuilding, Briefcase: FaBriefcase, PenRuler: FaCompassDrafting,
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 lg:pt-44 lg:pb-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero/stadium-aerial.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-xl text-white"
          >
            Engineered with{' '}
            <span className="text-brand-cyan">precision.</span>
            <br />
            Built for{' '}
            <span className="text-brand-cyan-200">community.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            {company.full} — delivering integrated engineering design, construction
            supervision, borehole drilling and project management for government,
            UN-affiliated and private-sector clients across Somalia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/projects" className="btn-secondary">
              View Our Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-ghost">
              Start a Conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-4"
          >
            {company.stats.map((s) => (
              <div key={s.label} className="bg-surface-dark/50 p-6 text-center">
                <div className="font-display text-4xl font-bold text-brand-cyan sm:text-5xl">
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/60">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((s, i) => {
            const Icon = iconMap[s.icon] ?? FaBuilding
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <Link to={`/services#${s.slug}`} className="card group block h-full">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-indigo-50 text-brand-indigo transition-colors group-hover:bg-brand-indigo group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{s.short}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-indigo">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-3xl border border-black/5 bg-white p-8"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-indigo text-white">
                  <Icon className="h-7 w-7" />
                </div>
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
    <section className="section bg-white">
      <div className="container-x">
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

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
            >
              <Link
                to={`/projects/${slugify(p.title)}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-card hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-700 to-brand-indigo-900">
                      <FaBuilding className="h-12 w-12 text-white/15" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                    {p.category}
                  </div>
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
                    {p.value && (
                      <div className="rounded-full bg-brand-indigo-50 px-3 py-1 font-bold text-brand-indigo">
                        {p.value}
                      </div>
                    )}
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => {
            const Icon = iconMap[s.icon] ?? FaBuilding
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="card-dark"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan">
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

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {clients.map((c) => (
            <div
              key={c.name}
              className="flex h-28 items-center justify-center rounded-2xl border border-black/5 bg-white p-5 transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-soft hover:-translate-y-0.5"
            >
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className="max-h-16 max-w-[140px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="rounded-3xl bg-brand-indigo p-10 sm:p-16">
          <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-3">
              <h2 className="heading-lg text-white">
                Have a project in mind? <br />
                Let's design it together.
              </h2>
              <p className="mt-4 max-w-2xl text-white/80">
                Whether it's a borehole program for IDP camps, a residential tower, a solar
                irrigation scheme or a flood-defense assessment — our multi-disciplinary team is
                ready to help you scope, design and deliver.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-2 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-colors hover:bg-brand-cyan-50"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${company.email}`} className="btn-ghost border-white/30 text-white">
                {company.email}
              </a>
            </div>
          </div>
        </div>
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
