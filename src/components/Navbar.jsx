import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Shield, Menu, X, ChevronDown } from 'lucide-react'

const PRIMARY_LINKS = [
  { to: '/directory', label: 'Directory' },
  { to: '/events', label: 'Events' },
  { to: '/mentoring', label: 'Mentoring' },
  { to: '/give-back', label: 'Give Back' },
  { to: '/about', label: 'About' },
]

const MORE_LINKS = [
  { to: '/announcements', label: 'Announcements' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy & Consent' },
  { to: '/admin', label: 'Admin Portal' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/images/wcct-crest.jpg"
            alt="WCCT Crest"
            className="w-9 h-9 rounded-lg object-cover border border-slate-200 bg-white"
          />
          <div className="leading-tight">
            <span className="block font-serif font-bold text-base text-navy-900 tracking-tight">
              WCCT Alumni
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-medium">
              Cadet College Association
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'text-navy-900 bg-slate-100'
                    : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:text-navy-900 hover:bg-slate-50 flex items-center gap-1"
            >
              More <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-0 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2 text-sm transition ${
                        isActive
                          ? 'bg-slate-100 text-navy-900 font-medium'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-medium text-xs sm:text-sm transition"
          >
            Register Yourself
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md text-slate-600 hover:text-navy-900 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1">
          {[{ to: '/', label: 'Home' }, ...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-slate-100 text-navy-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
