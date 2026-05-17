'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { href: '/#concept', label: 'Notre univers' },
    { href: '/#specialites', label: 'Spécialités' },
    { href: '/#avis', label: 'Avis' },
    { href: '/#contact', label: 'Contact' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(255,248,240,0.97)' : 'transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(242,167,187,0.2)' : 'none',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1.1,
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.2rem',
              fontWeight: 600,
              color: '#D4748A',
              letterSpacing: '0.03em',
            }}
          >
            Pétales
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '0.75rem',
              fontWeight: 400,
              color: '#C9A84C',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            & Porcelaine
          </span>
        </a>

        {/* Desktop links */}
        <ul
          style={{
            display: 'flex',
            gap: '2rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="hidden-mobile"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  textDecoration: 'none',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  color: '#3D2B1F',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4748A')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#3D2B1F')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href="tel:+32479072336"
          className="hidden-mobile"
          style={{
            textDecoration: 'none',
            backgroundColor: '#F2A7BB',
            color: '#fff',
            padding: '0.5rem 1.25rem',
            borderRadius: '50px',
            fontSize: '0.85rem',
            fontFamily: "'Lato', sans-serif",
            fontWeight: 700,
            letterSpacing: '0.05em',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.backgroundColor = '#D4748A')}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.backgroundColor = '#F2A7BB')}
        >
          Nous appeler
        </a>

        {/* Burger mobile */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            display: 'none',
          }}
          aria-label="Menu"
        >
          <div style={{ width: '24px', height: '2px', background: '#D4748A', marginBottom: '5px', transition: 'all 0.3s' }} />
          <div style={{ width: '24px', height: '2px', background: '#D4748A', marginBottom: '5px' }} />
          <div style={{ width: '24px', height: '2px', background: '#D4748A' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: 'rgba(255,248,240,0.98)',
            padding: '1rem 1.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#3D2B1F',
                fontFamily: "'Lato', sans-serif",
                fontSize: '1rem',
                padding: '0.5rem 0',
                borderBottom: '1px solid #FBD9E5',
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+32479072336"
            style={{
              textDecoration: 'none',
              backgroundColor: '#F2A7BB',
              color: '#fff',
              padding: '0.75rem 1.25rem',
              borderRadius: '50px',
              textAlign: 'center',
              fontWeight: 700,
              marginTop: '0.5rem',
            }}
          >
            Nous appeler
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
