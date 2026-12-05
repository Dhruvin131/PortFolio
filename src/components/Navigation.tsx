import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/experience', label: 'Experience' },
  { to: '/demos', label: 'Interactive Demos' },
  { to: '/approach', label: 'Our Approach' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EA]/95 backdrop-blur-sm border-b border-[#DFDED7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#202321] hover:opacity-85 transition-opacity shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className="w-6 h-6 rounded bg-[#202321] flex flex-col justify-center gap-1 p-1.5"
              aria-hidden="true"
            >
              <span className="block h-0.5 w-2.5 bg-[#F5F2EA]" />
              <span className="block h-0.5 w-full bg-[#315BEA]" />
              <span className="block h-0.5 w-3 bg-[#F5F2EA]" />
            </span>
            <span className="font-semibold tracking-tight text-sm sm:text-base">
              Everyday Automation
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm rounded transition-colors ${
                    isActive
                      ? 'text-[#202321] font-semibold bg-[#EAE6DC]'
                      : 'text-[#555851] hover:text-[#202321] hover:bg-[#EAE6DC]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-[#315BEA] text-white rounded hover:bg-[#2448C7] transition-colors whitespace-nowrap"
            >
              Discuss a Requirement
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded border border-[#DFDED7] bg-white text-[#202321] hover:bg-[#FAF8F3] cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DFDED7] bg-[#F5F2EA]">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-sm rounded transition-colors ${
                    isActive
                      ? 'bg-[#202321] text-white font-medium'
                      : 'text-[#202321] hover:bg-[#EAE6DC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#DFDED7]">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium bg-[#315BEA] text-white rounded hover:bg-[#2448C7]"
              >
                Discuss a Requirement
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
