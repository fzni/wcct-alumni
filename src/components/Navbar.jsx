import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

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
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5DFD3] shadow-2xs">
      <div className="h-1 bg-[#B89347]" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src="/images/wcct-crest.jpg"
            alt="WCCT Crest"
            className="w-10 h-10 rounded-md object-cover border border-[#B89347]/50 bg-white"
          />
          <div className="leading-tight">
            <span className="block font-serif font-bold text-base sm:text-lg text-[#0A192F] tracking-tight">
              WCCT Alumni
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-[#9E7C37] font-semibold">
              Cadet College Tarbela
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
                `px-3.5 py-2 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'text-[#0A192F] bg-[#F5EFE0]'
                    : 'text-[#525C68] hover:text-[#0A192F] hover:bg-[#FAF8F4]'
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
              className="px-3.5 py-2 rounded-md text-sm font-medium text-[#525C68] hover:text-[#0A192F] hover:bg-[#FAF8F4] flex items-center gap-1"
            >
              More <ChevronDown className="w-4 h-4" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-0 w-52 bg-white rounded-md shadow-lg border border-[#E5DFD3] py-1.5 z-50">
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition ${
                        isActive
                          ? 'bg-[#F5EFE0] text-[#0A192F] font-semibold'
                          : 'text-[#1E242B] hover:bg-[#FAF8F4]'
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

        {/* Register CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <Link
            to="/register"
            onClick={() => setMobileOpen(false)}
            className="min-h-[44px] px-4 py-2 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-sm inline-flex items-center justify-center transition"
          >
            Register
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden min-h-[44px] px-3 py-2 rounded-md border border-[#E5DFD3] bg-[#FAF8F4] text-[#0A192F] hover:bg-[#F5EFE0] inline-flex items-center gap-1.5 text-sm font-semibold"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Spacious Full-Height Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[69px] bottom-0 bg-[#FAF8F4] z-50 overflow-y-auto border-t border-[#E5DFD3] px-4 py-5">
          <div className="space-y-1.5 max-w-md mx-auto">
            {[{ to: '/', label: 'Home' }, ...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `min-h-[48px] px-4 py-3 rounded-md text-base font-medium flex items-center border transition ${
                    isActive
                      ? 'bg-[#0A192F] text-white border-[#0A192F]'
                      : 'bg-white text-[#1E242B] border-[#E5DFD3] hover:border-[#B89347]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
