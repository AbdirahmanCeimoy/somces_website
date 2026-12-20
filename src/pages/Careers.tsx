import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight, Briefcase, Upload, CheckCircle, User, Mail, Phone,
  GraduationCap, Clock, FileText, ChevronDown, Search, Sparkles,
  Users, Shield, Target, TrendingUp, Globe, Zap,
} from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'

const disciplines = [
  'Architecture',
  'Civil Engineering',
  'Structural Engineering',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Environmental Engineering',
  'Water & Sanitation (WASH)',
  'Project Management',
  'Quantity Surveying',
  'Land Surveying',
  'HSE',
  'Other',
]

function ScrollArrow({ to }: { to: string }) {
  return (
    <div className="flex justify-center pt-8">
      <button
        onClick={() => {
          const el = document.getElementById(to)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
        className="group flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-indigo/20 bg-white shadow-lg shadow-brand-indigo/10 transition-all duration-300 hover:border-brand-indigo hover:bg-brand-indigo hover:shadow-brand-indigo/25"
      >
        <ChevronDown className="h-4 w-4 text-brand-indigo transition-colors group-hover:text-white" />
      </button>
    </div>
  )
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-10 lg:pt-44 lg:pb-16">
      <div className="absolute inset-0 -z-10 bg-brand-indigo" />
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">
            Careers
          </span>
          <h1 className="heading-xl mt-5 text-white">
            Build your career with{' '}
            <span className="text-brand-cyan">SOMCES.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Join a multi-disciplinary team of engineers, architects, and project
            managers shaping Somalia's built environment.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => {
                const el = document.getElementById('openings')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="group flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/30 transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              <ChevronDown className="h-5 w-5 animate-bounce text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── SECTION 1: Current Openings ─── white bg, indigo accents ─── */
function CurrentOpenings() {
  return (
    <section id="openings" className="relative scroll-mt-28 bg-white py-14 sm:py-20">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Current Openings"
            title={<>Job & Internship <span className="text-gradient">Opportunities</span></>}
            subtitle="Browse open positions at SOMCES. We're always looking for talented engineers and professionals."
          />
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-brand-indigo/10 bg-gradient-to-br from-brand-indigo-50/50 to-white p-10 text-center shadow-lg shadow-brand-indigo/5"
          >
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-indigo/10">
              <Search className="h-10 w-10 text-brand-indigo" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-ink">
              No Open Positions
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-ink-muted">
              There are no vacancies at this time. Check back regularly or submit
              your CV below — we'll reach out when a matching role opens.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('submit')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-outline mt-6"
            >
              Submit Your CV <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              { icon: Briefcase, label: 'Full-Time', count: '0 open' },
              { icon: GraduationCap, label: 'Internship', count: '0 open' },
              { icon: Clock, label: 'Contract', count: '0 open' },
            ].map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-indigo-50">
                  <cat.icon className="h-5 w-5 text-brand-indigo" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink">{cat.label}</p>
                  <p className="text-sm text-ink-muted">{cat.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <ScrollArrow to="why-join" />
      </div>
    </section>
  )
}

/* ─── SECTION 2: Why SOMCES ─── indigo bg, white text ─── */
function WhyJoin() {
  const perks = [
    { icon: Globe, title: 'Multi-Sector Projects', desc: 'Work across water, buildings, aviation, health, energy and infrastructure.' },
    { icon: TrendingUp, title: 'Professional Growth', desc: 'Collaborate with 15+ years of institutional engineering expertise.' },
    { icon: Users, title: 'Community Impact', desc: 'Shape Somalia\'s built environment and improve lives through engineering.' },
    { icon: Shield, title: 'Modern Standards', desc: 'Practice with international engineering standards and modern techniques.' },
    { icon: Target, title: 'Real Projects', desc: 'Contribute to live projects from day one — not busywork.' },
    { icon: Zap, title: 'Innovation Culture', desc: 'Bring new ideas and technologies to solve real engineering challenges.' },
  ]

  return (
    <section id="why-join" className="relative scroll-mt-28 bg-brand-indigo py-14 sm:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container-x relative">
        <div className="text-center">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">
            Why SOMCES
          </span>
          <h2 className="heading-lg mt-5 text-white">
            Why join <span className="text-brand-cyan">our team?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            At SOMCES, every team member contributes to real-world impact across Somalia.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-cyan/20">
                <perk.icon className="h-6 w-6 text-brand-cyan" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">{perk.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{perk.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <button
            onClick={() => {
              const el = document.getElementById('submit')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 transition-all duration-300 hover:border-white hover:bg-white/10"
          >
            <ChevronDown className="h-4 w-4 text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>
  )
}

/* ─── SECTION 3: Submit CV ─── light bg, clean form ─── */
function SubmitCV() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    discipline: '',
    experience: '',
    message: '',
  })
  const [file, setFile] = useState<File | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ fullName: '', email: '', phone: '', discipline: '', experience: '', message: '' })
    setFile(null)
  }

  return (
    <section id="submit" className="relative scroll-mt-28 bg-gradient-to-b from-surface-alt to-white py-14 sm:py-20">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Submit Your CV"
            title={<>Send us your <span className="text-gradient">application</span></>}
            subtitle="Interested in joining SOMCES? Submit your CV and we'll keep it on file for future opportunities."
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-green-200 bg-green-50 p-10 text-center"
            >
              <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">CV Submitted Successfully</h3>
              <p className="mt-3 text-ink-muted">
                Thank you for your interest in SOMCES. Our HR team will review your application
                and contact you when a suitable position becomes available.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-primary mt-6 inline-flex"
              >
                Submit Another CV
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-black/5 bg-white p-8 shadow-xl shadow-brand-indigo/5 sm:p-10"
            >
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-indigo-50">
                  <Sparkles className="h-5 w-5 text-brand-indigo" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Application Form</h3>
                  <p className="text-sm text-ink-muted">All fields marked * are required</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Full Name <span className="text-brand-indigo">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="form-input pl-11"
                      placeholder="Your full name"
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Email <span className="text-brand-indigo">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="form-input pl-11"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Phone <span className="text-brand-indigo">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="form-input pl-11"
                      placeholder="+252 61 xxxxxxx"
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Discipline <span className="text-brand-indigo">*</span>
                  </label>
                  <div className="relative">
                    <GraduationCap className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                    <select
                      required
                      value={form.discipline}
                      onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                      className="form-input appearance-none pl-11 pr-10"
                    >
                      <option value="">Select discipline</option>
                      {disciplines.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                    <svg className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
                  </div>
                </div>
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Years of Experience <span className="text-brand-indigo">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                    <input
                      type="number"
                      required
                      min={0}
                      max={50}
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      className="form-input pl-11"
                      placeholder="e.g. 5"
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Upload CV <span className="text-brand-indigo">*</span>
                  </label>
                  <label className="flex h-[46px] cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-brand-indigo/20 bg-brand-indigo-50/30 px-4 text-sm transition-all duration-200 hover:border-brand-indigo/40 hover:bg-brand-indigo-50 group-focus-within:border-brand-indigo">
                    <Upload className="h-4 w-4 shrink-0 text-brand-indigo" />
                    <span className={file ? 'truncate font-medium text-ink' : 'text-ink-muted/60'}>
                      {file ? file.name : 'Choose file (PDF, DOC)'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              </div>

              <div className="group mt-6">
                <label className="mb-2 block text-sm font-semibold text-ink">
                  Cover Note
                </label>
                <div className="relative">
                  <FileText className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-ink-muted/50 transition-colors group-focus-within:text-brand-indigo" />
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="form-input pl-11"
                    placeholder="Tell us briefly about yourself and what you're looking for..."
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary mt-8 inline-flex w-full justify-center py-3.5 text-base">
                Submit Application <ArrowUpRight className="h-5 w-5" />
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Careers() {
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
      <CurrentOpenings />
      <WhyJoin />
      <SubmitCV />
    </>
  )
}
