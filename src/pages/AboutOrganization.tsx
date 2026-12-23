import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'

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
            Organization
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Our <span className="text-brand-cyan">Structure</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            A lean, results-driven structure that keeps senior engineers directly involved in every project.
          </motion.p>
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
    <section className="relative bg-white py-10 sm:py-14">
      <div className="container-x">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Departments"
            title={<>How we're <span className="text-gradient">organized</span></>}
            subtitle="Five core departments working together to deliver engineering excellence."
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

export default function AboutOrganization() {
  return (
    <>
      <PageHero />
      <OrgStructure />
    </>
  )
}
