import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'
import { company } from '@/data/company'

const navGroups = [
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Projects', to: '/projects' },
      { label: 'Sectors', to: '/sectors' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Building & Construction', to: '/services#building-construction' },
      { label: 'Drilling & Water', to: '/services#drilling-water' },
      { label: 'Engineering Design', to: '/services#engineering-design' },
      { label: 'Energy & Power', to: '/services#energy-power' },
      { label: 'Infrastructure', to: '/services#infrastructure' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-surface-dark">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {company.full}. Mogadishu-based engineering and consultancy firm
              delivering design, supervision, and project management across Somalia.
            </p>
          </div>

          {/* Nav groups */}
          {navGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                <span className="text-white/70">{company.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                <a
                  href={`tel:${company.phones[0].replace(/\s+/g, '')}`}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {company.phones[0]}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>{company.tagline}</p>
            <a
              href="/backend/admin/login.php?force=1"
              className="text-white/25 transition-colors hover:text-white/60"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
