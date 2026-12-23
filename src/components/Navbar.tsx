import { useEffect, useState, useRef, useCallback } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Phone, ChevronDown } from 'lucide-react'
import Logo from './Logo'

/* ------------------------------------------------------------------ */
/*  NAV DATA                                                          */
/* ------------------------------------------------------------------ */

type SubItem = { label: string; to: string }
type NavItem = { label: string; to: string; dropdown?: SubItem[] }

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About SOMCES',
    to: '/about',
    dropdown: [
      { label: 'About Us', to: '/about' },
      { label: 'Vision, Mission & Values', to: '/about/vision' },
      { label: 'Organization Structure', to: '/about/organization' },
      { label: 'Our Team', to: '/about/team' },
    ],
  },
  {
    label: 'Projects',
    to: '/projects',
    dropdown: [
      { label: 'All Projects', to: '/projects' },
      { label: 'Construction Projects', to: '/projects/construction' },
      { label: 'Consultancy Projects', to: '/projects/consultancy' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    dropdown: [
      { label: 'All Services', to: '/services' },
      { label: 'Construction Services', to: '/services/construction' },
      { label: 'Consultancy Services', to: '/services/consultancy' },
    ],
  },
  {
    label: 'Clients',
    to: '/clients',
    dropdown: [
      { label: 'All Clients', to: '/clients' },
      { label: 'Government Institutions', to: '/clients/government' },
      { label: 'International Organizations', to: '/clients/international' },
      { label: 'NGOs & Development Partners', to: '/clients/ngos' },
      { label: 'Private Sector', to: '/clients/private' },
    ],
  },
  {
    label: 'Careers',
    to: '/careers',
    dropdown: [
      { label: 'Current Openings', to: '/careers#openings' },
      { label: 'Why Join SOMCES', to: '/careers#why-join' },
      { label: 'Submit Your CV', to: '/careers#submit' },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
]

/* ------------------------------------------------------------------ */
/*  DESKTOP DROPDOWN — clean text list                                */
/* ------------------------------------------------------------------ */

function SimpleDropdown({ items, alignRight }: { items: SubItem[]; alignRight?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18 }}
      className={`absolute top-full z-50 pt-3 ${alignRight ? 'right-0' : 'left-0'}`}
    >
      <div className="w-[260px] overflow-hidden rounded-xl border border-black/5 bg-white py-2 shadow-xl shadow-black/10">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="block px-6 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-brand-indigo"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                            */
/* ------------------------------------------------------------------ */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
    setMobileExpanded(null)
  }, [location.pathname, location.search, location.hash])

  const enterItem = useCallback((label: string) => {
    clearTimeout(closeTimer.current)
    setActiveDropdown(label)
  }, [])

  const leaveItem = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150)
  }, [])

  useEffect(() => {
    if (!activeDropdown) return
    const close = (e: MouseEvent) => {
      const nav = document.querySelector('nav')
      if (nav && !nav.contains(e.target as Node)) setActiveDropdown(null)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [activeDropdown])

  const isRightAligned = (label: string) =>
    ['Careers', 'Contact Us'].includes(label)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-xl shadow-black/10 backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Logo variant="dark" size="md" />

          {/* Desktop links */}
          <ul className="hidden items-center gap-0 xl:flex">
            {navItems.map((item) => {
              const hasMenu = !!item.dropdown
              const isOpen = activeDropdown === item.label
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasMenu && enterItem(item.label)}
                  onMouseLeave={() => hasMenu && leaveItem()}
                >
                  {hasMenu ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); clearTimeout(closeTimer.current); setActiveDropdown(isOpen ? null : item.label) }}
                      className={`relative flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[12px] font-semibold uppercase tracking-wider transition-colors ${
                        location.pathname === item.to
                          ? 'text-brand-indigo'
                          : 'text-gray-700 hover:text-brand-indigo'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                      {location.pathname === item.to && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-x-2 -bottom-1 h-[2px] rounded-full bg-brand-indigo"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `relative flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[12px] font-semibold uppercase tracking-wider transition-colors ${
                          isActive
                            ? 'text-brand-indigo'
                            : 'text-gray-700 hover:text-brand-indigo'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && (
                            <motion.span
                              layoutId="nav-pill"
                              className="absolute inset-x-2 -bottom-1 h-[2px] rounded-full bg-brand-indigo"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  )}

                  <AnimatePresence>
                    {isOpen && item.dropdown && (
                      <SimpleDropdown
                        items={item.dropdown}
                        alignRight={isRightAligned(item.label)}
                      />
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* Right side */}
          <div className="hidden items-center gap-4 xl:flex">
            <a
              href="tel:+252615180870"
              className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-brand-indigo"
            >
              <Phone className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-indigo px-5 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-indigo-600 hover:shadow-lg hover:shadow-brand-indigo/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              Get a Quote <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:bg-gray-50 xl:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* ---- MOBILE NAV ---- */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-gray-100 xl:hidden"
            >
              <ul className="flex flex-col gap-1 px-5 py-4">
                {navItems.map((item) => {
                  const hasMenu = !!item.dropdown
                  const isExpanded = mobileExpanded === item.label

                  if (!hasMenu) {
                    return (
                      <li key={item.label}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `block rounded-lg px-4 py-3 text-base font-semibold uppercase tracking-wide ${
                              isActive
                                ? 'bg-brand-indigo/5 text-brand-indigo'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-brand-indigo'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    )
                  }

                  return (
                    <li key={item.label}>
                      <button
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.label)
                        }
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-semibold uppercase tracking-wide text-gray-700 hover:bg-gray-50 hover:text-brand-indigo"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 border-l border-gray-200 pl-4 py-1">
                              {item.dropdown?.map((sub) => (
                                <Link
                                  key={sub.label}
                                  to={sub.to}
                                  className="block py-2.5 text-sm font-medium text-gray-500 transition-colors hover:text-brand-indigo"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
                <li className="mt-3">
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-indigo px-6 py-3 text-sm font-bold text-white"
                  >
                    Get a Quote <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
