import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/shows', label: 'Show' },
  { path: '/events', label: 'Event' },
]

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
    isActive
      ? 'bg-white text-pink-600 shadow-sm'
      : 'text-gray-500 hover:text-pink-600'
  }`

const mobileLinkClass = ({ isActive }) =>
  `block rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
    isActive
      ? 'bg-pink-50 text-pink-600'
      : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
  }`

function NavbarModern() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-[28px] border border-white/80 bg-white/85 px-4 py-3 shadow-lg shadow-pink-100 backdrop-blur-xl sm:px-5">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <div>
            <p className="text-base font-bold leading-tight text-gray-900 sm:text-lg">Intan Show Tracker</p>
          </div>
        </NavLink>

        <div className="hidden items-center rounded-full bg-pink-50 p-1.5 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="rounded-2xl bg-pink-50 p-2 text-gray-500 transition-all duration-300 hover:bg-pink-100 hover:text-pink-600 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8 md:hidden">
          <div className="rounded-[24px] border border-white/80 bg-white/90 p-2 shadow-lg shadow-pink-100 backdrop-blur-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={mobileLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  )
}

export default NavbarModern
