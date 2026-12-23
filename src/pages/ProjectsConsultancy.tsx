import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBuilding, FaDroplet, FaSolarPanel, FaWater, FaPlaneUp, FaHospital, FaCampground, FaRoad } from 'react-icons/fa6'
import { useProjects } from '@/hooks/useProjects'

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Buildings: FaBuilding, Water: FaDroplet, Energy: FaSolarPanel,
  Flood: FaWater, Aviation: FaPlaneUp, Health: FaHospital,
  Infrastructure: FaRoad, Humanitarian: FaCampground,
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[—–]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const categories = ['All', 'Water', 'Buildings', 'Energy', 'Infrastructure', 'Health', 'Aviation', 'Flood'] as const

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-14">
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero/stadium-aerial.jpeg" alt="" className="h-full w-full object-cover" />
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
            Consultancy
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Consultancy <span className="text-brand-cyan">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Engineering design, supervision, and consultancy services delivered
            for international organizations and government agencies across Somalia.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function ProjectsConsultancy() {
  const { projects } = useProjects()
  const [cat, setCat] = useState<(typeof categories)[number]>('All')

  const consultancyProjects = useMemo(() => {
    const typed = projects.filter((p) => p.type === 'Consultancy')
    if (cat === 'All') return typed
    return typed.filter((p) => p.category === cat)
  }, [cat, projects])

  const byCat = useMemo(() => {
    const base = projects.filter((p) => p.type === 'Consultancy')
    return (c: (typeof categories)[number]) =>
      c === 'All' ? base.length : base.filter((p) => p.category === c).length
  }, [projects])

  return (
    <>
      <PageHero />

      <section className="section relative bg-white">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-20" />
        <div className="container-x relative">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 border-b border-black/5 pb-6"
          >
            {categories.filter((c) => c === 'All' || byCat(c) > 0).map((c) => {
              const count = byCat(c)
              const active = cat === c
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? 'text-brand-indigo' : 'text-ink-soft hover:text-brand-indigo'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cat-pill-consultancy"
                      className="absolute inset-0 -z-10 rounded-full bg-brand-indigo-50"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {c}
                  <span className={`ml-2 text-[11px] ${active ? 'text-brand-indigo/60' : 'text-ink-muted'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </motion.div>

          <h2 className="mt-8 mb-6 font-display text-2xl font-bold text-ink">
            Consultancy Projects
            <span className="ml-2 text-base font-normal text-ink-muted">({consultancyProjects.length})</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {consultancyProjects.map((p, i) => (
              <motion.article
                key={`${p.title}-${cat}`}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to={`/projects/${slugify(p.title)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-300 hover:border-brand-indigo/15 card-glow"
                >
                  <div className="relative h-48 overflow-hidden">
                    {p.image ? (
                      <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    ) : (
                      (() => { const FallbackIcon = categoryIcons[p.category] ?? FaBuilding; return (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-700 to-brand-indigo-900">
                          <FallbackIcon className="h-12 w-12 text-white/15" />
                        </div>
                      )})()
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                        {p.category}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-brand-indigo/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        Consultancy
                      </span>
                    </div>
                    <div className="absolute inset-x-5 bottom-5 text-white">
                      <div className="text-xs font-semibold uppercase tracking-widest text-brand-cyan">
                        {p.location}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight drop-shadow">
                        {p.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-ink-muted">{p.summary}</p>
                    <div className="mt-6 border-t border-black/5 pt-4">
                      <div className="text-xs font-semibold uppercase tracking-widest text-brand-indigo">
                        Client
                      </div>
                      <div className="mt-1 text-sm font-semibold text-ink">{p.client}</div>
                      <div className="mt-1 text-xs text-ink-muted">{p.year}</div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {consultancyProjects.length === 0 && (
            <div className="py-16 text-center text-ink-muted">
              No consultancy projects found in this category.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
