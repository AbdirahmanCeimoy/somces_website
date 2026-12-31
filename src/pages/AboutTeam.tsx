import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface TeamMember {
  name: string
  position: string
  degree: string
  university: string
  since: string
  photo?: string
}

const ceo: TeamMember = {
  name: 'Omar Abdi Arab',
  position: 'Managing Director',
  degree: 'Master of Science in Civil Engineering',
  university: 'Universiti Tun Hussein Onn Malaysia (UTHM)',
  since: '2021',
  photo: '/images/team/omar-arab.jpeg',
}

const teamMembers: TeamMember[] = [
  {
    name: 'Abdullahi Ahmed Barrow',
    position: 'Operations Manager & Structural Engineering Specialist',
    degree: 'Master of Science in Structural Engineering',
    university: 'Ondokuz Mayis University, Turkey',
    since: '2018',
    photo: '/images/team/barrow.jpeg',
  },
  {
    name: 'Mikail Yusuf Ali',
    position: 'Head of Engineering, Design & Construction',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Benadir University',
    since: '2018',
  },
  {
    name: 'Fatima Abdulkadir Yusuf',
    position: 'Head of ICT Department',
    degree: 'Bachelor of Science in Information Technology',
    university: 'SIMAD University',
    since: '2023',
    photo: '/images/team/fatima.png',
  },
  {
    name: 'Wardhere Abdulkadir',
    position: 'Construction Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Jazeera University',
    since: '2018',
    photo: '/images/team/wardhere.jpeg',
  },
  {
    name: 'Abdulkadir Ahmed Mohamud',
    position: 'Construction Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Aden Adde International University',
    since: '2022',
    photo: '/images/team/daadir.png',
  },
  {
    name: 'Fowzia',
    position: 'Construction Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Aden Adde International University',
    since: '2022',
    photo: '/images/team/fowzia.jpeg',
  },
  {
    name: 'Safa Hussein Hassan',
    position: 'Architectural Design Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Jamhuriya University of Science and Technology',
    since: '2023',
    photo: '/images/team/safa.jpeg',
  },
  {
    name: 'Mohamed Abdi Ahmed',
    position: 'Civil Site Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Benadir University',
    since: '2023',
    photo: '/images/team/mohamed-abdi.png',
  },
  {
    name: 'Abdihamid Mohamed',
    position: 'Resident Engineer',
    degree: 'Master of Science in Civil Engineering',
    university: 'Near East University, Cyprus',
    since: '2024',
    photo: '/images/team/abdihamid.png',
  },
  {
    name: 'Naaif Yusuf',
    position: 'Infrastructure Engineer',
    degree: 'Master of Science in Civil Engineering',
    university: 'Near East University, Cyprus',
    since: '2024',
    photo: '/images/team/naasir.png',
  },
  {
    name: 'Faiza Ahmed Mohamed',
    position: 'Architectural Design Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Jamhuriya University of Science and Technology',
    since: '2024',
    photo: '/images/team/faizo.jpeg',
  },
  {
    name: 'Sara Jama',
    position: 'Construction Planning Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Jazeera University',
    since: '2024',
    photo: '/images/team/sara.jpeg',
  },
  {
    name: 'Fartun Afrah Ali',
    position: 'Finance Officer',
    degree: 'Bachelor of Science in Auditing',
    university: 'SIMAD University',
    since: '2025',
    photo: '/images/team/fartuun.jpeg',
  },
  {
    name: 'Mohamed Ahmed Abdi',
    position: 'Procurement Officer',
    degree: 'Bachelor of Science in Procurement and Logistics',
    university: 'SIMAD University',
    since: '2025',
    photo: '/images/team/mohamed-khadar.jpeg',
  },
  {
    name: 'Ahmed Abdullahi Osman',
    position: 'Construction Engineer',
    degree: 'Bachelor of Science in Civil Engineering',
    university: 'Mogadishu University',
    since: '2022',
    photo: '/images/team/ahmed-beder.jpeg',
  },
]

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
}

function MemberCard({ member, index, large }: { member: TeamMember; index: number; large?: boolean }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-2xl bg-white text-center shadow-md transition-all duration-500 hover:shadow-2xl hover:shadow-brand-indigo/20 hover:-translate-y-2 ${
        large ? 'mx-auto max-w-sm' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-gradient-to-br from-brand-indigo-50 to-brand-cyan-50/30 ${large ? 'aspect-[3/4]' : 'aspect-[3/4]'}`}>
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className={`font-display font-bold text-brand-indigo/30 ${large ? 'text-7xl' : 'text-5xl'}`}>
              {getInitials(member.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo/60 via-brand-indigo/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 text-white transition-transform duration-500 group-hover:translate-y-0">
          {member.degree && (
            <p className="text-xs font-medium leading-relaxed">{member.degree}</p>
          )}
          {member.university && (
            <p className="mt-0.5 text-[11px] text-white/80">{member.university}</p>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden p-5 transition-colors duration-500 group-hover:bg-brand-indigo">
        <h3 className="font-display text-lg font-bold text-brand-indigo transition-colors duration-500 group-hover:text-white">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-ink transition-colors duration-500 group-hover:text-white/90">{member.position}</p>
        {member.since && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-indigo-50 px-3 py-1 text-[11px] font-bold text-brand-indigo transition-all duration-500 group-hover:bg-white/20 group-hover:text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan transition-colors duration-500 group-hover:bg-brand-cyan" />
            Joined SOMCES Since {member.since}
          </div>
        )}
      </div>
    </motion.div>
  )
}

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
            Our Team
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Senior engineers{' '}
            <span className="text-brand-cyan">leading every project</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Each team member brings a decade of professional experience to every assignment.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  const rows: TeamMember[][] = []
  for (let i = 0; i < teamMembers.length; i += 3) {
    rows.push(teamMembers.slice(i, i + 3))
  }

  return (
    <section className="relative bg-surface-alt py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
      <div className="container-x relative">
        {/* CEO — centered */}
        <div className="mb-10 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-indigo"
          >
            Chief Executive Officer
          </motion.p>
          <div className="mx-auto max-w-xs">
            <MemberCard member={ceo} index={0} large />
          </div>
        </div>

        {/* Team rows of 3 */}
        {rows.map((row, ri) => (
          <div key={ri} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {row.map((member, mi) => (
              <MemberCard key={member.name} member={member} index={ri * 3 + mi + 1} />
            ))}
          </div>
        ))}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-14 overflow-hidden rounded-3xl bg-brand-indigo p-10 text-white sm:p-14"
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

export default function AboutTeam() {
  return (
    <>
      <PageHero />
      <TeamSection />
    </>
  )
}
