import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  FaBuilding, FaDroplet, FaSolarPanel, FaWater, FaPlaneUp,
  FaHospital, FaCampground, FaRoad, FaLocationDot, FaCalendar,
  FaBriefcase,
} from 'react-icons/fa6'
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

export default function ProjectDetail() {
  const { slug } = useParams()
  const { projects } = useProjects()

  const idx = projects.findIndex((p) => slugify(p.title) === slug)
  const project = projects[idx]

  if (!project) return <Navigate to="/projects" replace />

  const Icon = categoryIcons[project.category] ?? FaBuilding
  const prev = idx > 0 ? projects[idx - 1] : null
  const next = idx < projects.length - 1 ? projects[idx + 1] : null

  const relatedProjects = projects
    .filter((p) => p.category === project.category && p.title !== project.title)
    .slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute inset-0 -z-10">
          {project.image ? (
            <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-800 to-brand-indigo-900">
              <Icon className="h-32 w-32 text-white/10" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-brand-indigo/40" />
        </div>
        <div className="container-x text-center text-white">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cyan backdrop-blur-sm">
                  <Icon className="h-3.5 w-3.5" />
                  {project.category}
                </span>
                <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-sm ${
                  project.type === 'Construction'
                    ? 'bg-amber-500/80 text-white'
                    : 'bg-brand-indigo/80 text-white'
                }`}>
                  {project.type}
                </span>
              </div>
              <h1 className="heading-lg mt-5 text-white">{project.title}</h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">{project.summary}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <InfoCard icon={FaBriefcase} label="Client" value={project.client} />
              <InfoCard icon={FaLocationDot} label="Location" value={project.location} />
              <InfoCard icon={FaCalendar} label="Period" value={project.year} />
            </motion.div>

            {project.image && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-12 overflow-hidden rounded-3xl"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12"
            >
              <h2 className="heading-md text-ink">Project Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">{project.summary}</p>
            </motion.div>

            {/* Prev/Next navigation */}
            <div className="mt-16 grid gap-4 border-t border-black/5 pt-8 sm:grid-cols-2">
              {prev ? (
                <Link
                  to={`/projects/${slugify(prev.title)}`}
                  className="group flex items-center gap-3 rounded-2xl border border-black/5 p-5 transition-all hover:border-brand-indigo/15 hover:shadow-soft"
                >
                  <ArrowLeft className="h-5 w-5 shrink-0 text-brand-indigo transition-transform group-hover:-translate-x-1" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Previous</div>
                    <div className="mt-0.5 text-sm font-semibold text-ink line-clamp-1">{prev.title}</div>
                  </div>
                </Link>
              ) : <div />}
              {next ? (
                <Link
                  to={`/projects/${slugify(next.title)}`}
                  className="group flex items-center justify-end gap-3 rounded-2xl border border-black/5 p-5 text-right transition-all hover:border-brand-indigo/15 hover:shadow-soft"
                >
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Next</div>
                    <div className="mt-0.5 text-sm font-semibold text-ink line-clamp-1">{next.title}</div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-indigo transition-transform group-hover:translate-x-1" />
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="section bg-surface-alt">
          <div className="container-x">
            <div className="text-center">
              <h2 className="heading-md text-ink">
                More {project.category} Projects
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-ink-muted">
                Other projects in the same sector.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link
                    to={`/projects/${slugify(p.title)}`}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all hover:border-brand-indigo/15 hover:shadow-soft"
                  >
                    <div className="relative h-44 overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        (() => { const FI = categoryIcons[p.category] ?? FaBuilding; return (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-indigo-700 to-brand-indigo-900">
                            <FI className="h-10 w-10 text-white/15" />
                          </div>
                        )})()
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute inset-x-5 bottom-4 text-white">
                        <h3 className="font-display text-base font-bold leading-tight drop-shadow line-clamp-2">{p.title}</h3>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-semibold text-brand-indigo">{p.client}</div>
                      <div className="mt-1 text-xs text-ink-muted">{p.location} · {p.year}</div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section bg-brand-indigo text-white">
        <div className="container-x text-center">
          <h2 className="heading-md">Have a similar project in mind?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Our team is ready to scope, design and deliver. Tell us about your project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-transform hover:scale-[1.03]">
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/projects" className="btn-ghost">
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-surface-alt p-5">
      <div className="flex items-center gap-2 text-brand-indigo">
        <Icon className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-widest">{label}</span>
      </div>
      <div className="mt-2 text-sm font-semibold text-ink">{value}</div>
    </div>
  )
}
