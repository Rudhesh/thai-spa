import type { ReactNode, SVGProps } from 'react'
import { Link, NavLink } from 'react-router-dom'

function HomeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.25 9.75V21h13.5V9.75" />
      <path d="M9.75 21v-6h4.5v6" />
    </svg>
  )
}

function ServicesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M7 5.25h10" />
      <path d="M7 9.75h10" />
      <path d="M7 14.25h10" />
      <path d="M7 18.75h6" />
      <path d="M4.5 5.25h.01" />
      <path d="M4.5 9.75h.01" />
      <path d="M4.5 14.25h.01" />
      <path d="M4.5 18.75h.01" />
    </svg>
  )
}

function BookingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M7.5 3.75v3" />
      <path d="M16.5 3.75v3" />
      <path d="M4.5 8.25h15" />
      <rect x="4.5" y="5.25" width="15" height="14.25" rx="2.5" />
      <path d="M9 12h6" />
      <path d="M12 9v6" />
    </svg>
  )
}

function ContactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M6.75 5.25h10.5A2.25 2.25 0 0 1 19.5 7.5v9A2.25 2.25 0 0 1 17.25 18.75H6.75A2.25 2.25 0 0 1 4.5 16.5v-9a2.25 2.25 0 0 1 2.25-2.25Z" />
      <path d="m5.25 7.5 6.07 5.05a1.05 1.05 0 0 0 1.36 0l6.07-5.05" />
    </svg>
  )
}

const navItems = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Services', to: '/services', icon: ServicesIcon },
  { label: 'Booking', to: '/booking', icon: BookingIcon },
  { label: 'Contact', to: '/contact', icon: ContactIcon },
]

type LayoutProps = {
  children: ReactNode
  phone: string
  brandName: string
}

export function Layout({ children, phone, brandName }: LayoutProps) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <p>Traditional Thai massage in a calm, service-first setting</p>
        <a href={`tel:${phone}`}>Call {phone}</a>
      </header>

      <header className="header">
        <Link className="brand" to="/">
          <span className="brand-mark">T</span>
          <span>
            <strong>{brandName}</strong>
            <small>Body care and deep relaxation</small>
          </span>
        </Link>

        <nav className="nav nav-desktop" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/booking">
            <div className="button button-primary nav-cta">Book now</div>
          </Link>
        </nav>
      </header>

      <main>{children}</main>

      <nav className="mobile-tabbar" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}
              end={item.to === '/'}
              aria-label={item.label}
            >
              <Icon className="mobile-tab-icon" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <footer className="footer">
        <div>
          <h2>{brandName}</h2>
          <p>
            Inspired by the structure and calm presentation of the reference
            site, rebuilt here as a modern React and Express application.
          </p>
        </div>
        <div>
          <h3>Visit</h3>
          <p>Traditional treatments, transparent pricing, responsive support.</p>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${phone}`}>{phone}</a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   <Link to="/contact">See full details</Link>
        </div>
      </footer>
    </div>
  )
}
