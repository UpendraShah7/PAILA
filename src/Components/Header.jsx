import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.jpg'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&display=swap');

        .header {
          background: #0a0e1a;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 0 2rem;
          font-family: 'Outfit', sans-serif;
          position: sticky;
          top: 0;
          z-index: 999;
        }

        .header-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
        }

        .header-logo img {
          height: 42px;
          border-radius: 8px;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          color: rgba(210, 220, 240, 0.7);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-link:hover { color: #fff; }
        .nav-link.active { color: #63b3ed; }

        .nav-login {
          background: #63b3ed;
          color: #0a0e1a !important;
          padding: 0.4rem 1.1rem;
          border-radius: 6px;
          font-weight: 600;
          font-size: 0.88rem;
          text-decoration: none;
          transition: background 0.2s;
        }

        .nav-login:hover { background: #90cdf4; }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #e2e8f0;
          border-radius: 2px;
        }

        @media (max-width: 720px) {
          .hamburger { display: flex; }
          .header-nav {
            display: ${menuOpen ? 'flex' : 'none'};
            flex-direction: column;
            align-items: flex-start;
            gap: 1.2rem;
            position: absolute;
            top: 68px;
            left: 0; right: 0;
            background: #0a0e1a;
            padding: 1.5rem 2rem;
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }
        }
      `}</style>

      <header className="header">
        <div className="header-inner">
          <Link to="/" className="header-logo">
            <img src={logo} alt="Pailaa logo" />
          </Link>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>

          <ul className="header-nav">
            {[
              { to: '/', label: 'Home' },
              { to: '/services', label: 'Services' },
              { to: '/blog', label: 'Blog' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/login" className="nav-login" onClick={() => setMenuOpen(false)}>
                Login
              </NavLink>
            </li>
          </ul>
        </div>
      </header>
    </>
  )
}

export default Header