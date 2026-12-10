import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaLocationDot, FaPhone, FaEnvelope, FaGlobe, FaPaperPlane, FaCircleCheck } from 'react-icons/fa6'
import { company } from '@/data/company'

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/team/design-review.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">Get in Touch</span>
          <h1 className="heading-xl mt-5 text-white">
            Let's build{' '}
            <span className="text-brand-cyan">something lasting.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Tell us about your project — a borehole program, a residential tower, a solar irrigation
            scheme, or an engineering assessment. Our team typically responds within one business day.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      org: String(data.get('org') ?? ''),
      subject: String(data.get('subject') ?? 'Project enquiry'),
      message: String(data.get('message') ?? ''),
    }

    try {
      const res = await fetch('/backend/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        throw new Error()
      }
    } catch {
      const { name: n, org, subject, message } = payload
      const body = `From: ${n}${org ? ` (${org})` : ''}\n\n${message}`
      window.location.href = `mailto:${company.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      form.reset()
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <>
      <PageHero />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-black/5 bg-white p-8 sm:p-10">
              <h2 className="heading-md text-ink">Tell us about your project</h2>
              <p className="mt-2 text-ink-muted">
                The more detail you share, the faster we can scope a response.
              </p>

              <form onSubmit={onSubmit} className="mt-8 grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" name="name" required />
                  <Field label="Organization" name="org" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email" type="email" name="email" required />
                  <Field label="Phone" name="phone" />
                </div>
                <Field label="Subject" name="subject" />
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-soft">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20"
                    placeholder="Tell us about scope, location, timeline..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary mt-2 w-full justify-center sm:w-fit disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="spinner !h-4 !w-4 !border-2 !border-white/30 !border-t-white" /> Sending…
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <FaCircleCheck className="h-4 w-4" /> Message sent successfully!
                    </>
                  ) : (
                    <>
                      Send message <FaPaperPlane className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="text-xs text-ink-muted">
                  Or email us directly at{' '}
                  {company.emails.map((em, i) => (
                    <span key={em}>
                      {i > 0 && ' or '}
                      <a className="font-semibold text-brand-indigo" href={`mailto:${em}`}>
                        {em}
                      </a>
                    </span>
                  ))}
                </p>
              </form>
            </div>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-brand-indigo-900 p-8 text-white"
            >
              <div>
                <div className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">
                  Head Office
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">{company.name} HQ</h3>
                <p className="mt-2 text-sm text-white/70">Mogadishu, Somalia</p>

                <ul className="mt-8 space-y-5 text-sm">
                  <li className="flex gap-3">
                    <FaLocationDot className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                    <span className="text-white/80">{company.address}</span>
                  </li>
                  {company.phones.map((p) => (
                    <li key={p} className="flex gap-3">
                      <FaPhone className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                      <a href={`tel:${p.replace(/\s+/g, '')}`} className="text-white/90 hover:text-white">
                        {p}
                      </a>
                    </li>
                  ))}
                  {company.emails.map((em) => (
                    <li key={em} className="flex gap-3">
                      <FaEnvelope className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                      <a href={`mailto:${em}`} className="text-white/90 hover:text-white">
                        {em}
                      </a>
                    </li>
                  ))}
                  <li className="flex gap-3">
                    <FaGlobe className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">{company.website}</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-black/5">
              <iframe
                title="SOMCES location"
                src="https://www.google.com/maps?q=Makka+Al+Mukarama+Road,+Hodan+District,+Mogadishu&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-ink-soft">
        {label}
        {required && <span className="ml-1 text-brand-cyan">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20"
      />
    </div>
  )
}
