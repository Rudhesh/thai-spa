import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
]

type LayoutProps = {
  children: React.ReactNode
  phone: string
  brandName: string
}

export function Layout({ children, phone, brandName }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)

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

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          Menu
        </button>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            
            to="/booking"
            onClick={() => setMenuOpen(false)}
          >
           <div className="button button-primary nav-cta">Book now</div> 
          </Link>
        </nav>
      </header>

      <main>{children}</main>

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
