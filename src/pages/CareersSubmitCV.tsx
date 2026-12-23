import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight, Upload, CheckCircle, User, Mail, Phone,
  GraduationCap, Clock, FileText, Sparkles,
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
            Apply Now
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Submit Your <span className="text-brand-cyan">CV</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Interested in joining SOMCES? Submit your CV and we'll keep it on file
            for future opportunities across our engineering disciplines.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function CareersSubmitCV() {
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
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const data = new FormData()
    data.append('fullName', form.fullName)
    data.append('email', form.email)
    data.append('phone', form.phone)
    data.append('discipline', form.discipline)
    data.append('experience', form.experience)
    data.append('message', form.message)
    if (file) data.append('cv', file)

    try {
      const res = await fetch('/backend/api/cv-submit.php', {
        method: 'POST',
        body: data,
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error || 'Submission failed')
      setSubmitted(true)
      setForm({ fullName: '', email: '', phone: '', discipline: '', experience: '', message: '' })
      setFile(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero />

      <section className="section relative bg-gradient-to-b from-surface-alt to-white">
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

                {error && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary mt-8 inline-flex w-full justify-center py-3.5 text-base disabled:opacity-60"
                >
                  {loading ? 'Submitting…' : 'Submit Application'} {!loading && <ArrowUpRight className="h-5 w-5" />}
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
