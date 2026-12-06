import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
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
    <section className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero/stadium-aerial.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">Portfolio</span>
          <h1 className="heading-xl mt-5 text-white">
            Projects delivered.{' '}
            <span className="text-brand-cyan">Impact measured.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            A verified track record across water, buildings, aviation, health, energy and flood
            mitigation — from Mogadishu to Puntland, Hirshabelle, South West, Jubbaland and Galmudug.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Projects() {
  const { projects } = useProjects()
  const [cat, setCat] = useState<(typeof categories)[number]>('All')
  const filtered = useMemo(
    () => (cat === 'All' ? projects : projects.filter((p) => p.category === cat)),
    [cat, projects],
  )

  return (
    <>
      <PageHero />

      <section className="section bg-white">
        <div className="container-x">
          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2 border-b border-black/5 pb-6">
            {categories.map((c) => {
              const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
              const active = cat === c
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-ink-soft hover:text-brand-indigo'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cat-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-brand-indigo"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {c}
                  <span className={`ml-2 text-[11px] ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((p, i) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                >
                  <Link
                    to={`/projects/${slugify(p.title)}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all hover:border-brand-indigo/15 hover:shadow-soft"
                  >
                    <div className="relative h-48 overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        (() => { const FallbackIcon = categoryIcons[p.category] ?? FaBuilding; return (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-700 to-brand-indigo-900">
                            <FallbackIcon className="h-12 w-12 text-white/15" />
                          </div>
                        )})()
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                        {p.category}
                      </div>
                      {p.value && (
                        <div className="absolute right-5 top-5 rounded-full bg-brand-cyan/90 px-3 py-1 text-[11px] font-bold text-surface-dark backdrop-blur-sm">
                          {p.value}
                        </div>
                      )}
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
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
