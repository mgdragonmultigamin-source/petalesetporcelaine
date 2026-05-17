export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        backgroundColor: '#3D2B1F',
        color: '#FFF8F0',
        padding: '3rem 1.5rem 2rem',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#F2A7BB',
                margin: '0 0 0.25rem',
              }}
            >
              Pétales
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '0.8rem',
                color: '#C9A84C',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                margin: '0 0 1rem',
              }}
            >
              & Porcelaine
            </p>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.85rem',
                color: '#C4A898',
                lineHeight: 1.7,
                margin: '0 0 1.5rem',
              }}
            >
              Salon de thé & pâtisserie trompe-l'œil<br />
              Namur, Belgique
            </p>
            {/* Social */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href="https://www.instagram.com/petalesetporcelaine_/?hl=fr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  backgroundColor: 'rgba(242,167,187,0.15)',
                  borderRadius: '50%',
                  border: '1px solid rgba(242,167,187,0.3)',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = '#F2A7BB'
                  el.style.borderColor = '#F2A7BB'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = 'rgba(242,167,187,0.15)'
                  el.style.borderColor = 'rgba(242,167,187,0.3)'
                }}
              >
                📸
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61574231622295"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  backgroundColor: 'rgba(242,167,187,0.15)',
                  borderRadius: '50%',
                  border: '1px solid rgba(242,167,187,0.3)',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = '#F2A7BB'
                  el.style.borderColor = '#F2A7BB'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = 'rgba(242,167,187,0.15)'
                  el.style.borderColor = 'rgba(242,167,187,0.3)'
                }}
              >
                👥
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1rem',
                color: '#F2A7BB',
                margin: '0 0 1rem',
                fontWeight: 600,
              }}
            >
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { href: '/#concept', label: 'Notre univers' },
                { href: '/#specialites', label: 'Spécialités' },
                { href: '/#avis', label: 'Avis clients' },
                { href: '/#contact', label: 'Nous trouver' },
                { href: '/mentions-legales', label: 'Mentions légales' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    style={{
                      textDecoration: 'none',
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '0.9rem',
                      color: '#C4A898',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#F2A7BB')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#C4A898')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact rapide */}
          <div>
            <h4
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1rem',
                color: '#F2A7BB',
                margin: '0 0 1rem',
                fontWeight: 600,
              }}
            >
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.85rem', color: '#C4A898', margin: 0, lineHeight: 1.6 }}>
                📍 Rue de Bruxelles 106<br />5000 Namur
              </p>
              <a
                href="tel:+32479072336"
                style={{ textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: '0.85rem', color: '#C4A898', transition: 'color 0.2s' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#F2A7BB')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#C4A898')}
              >
                📞 +32 479 07 23 36
              </a>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.85rem', color: '#C4A898', margin: 0, lineHeight: 1.6 }}>
                🕐 Lun–Ven : 08:00 – 17:00<br />Sam–Dim : Fermé
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(242,167,187,0.2)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.8rem',
              color: '#8B7060',
              margin: 0,
            }}
          >
            © {year} Pétales et Porcelaine — Tous droits réservés
          </p>
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.8rem',
              color: '#8B7060',
              margin: 0,
            }}
          >
            Namur, Belgique 🌸
          </p>
        </div>
      </div>
    </footer>
  )
}
