'use client'
import { useEffect, useRef } from 'react'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

const horaires = [
  { jour: 'Lundi', heures: '08:00 – 17:00' },
  { jour: 'Mardi', heures: '08:00 – 17:00' },
  { jour: 'Mercredi', heures: '08:00 – 17:00' },
  { jour: 'Jeudi', heures: '08:00 – 17:00' },
  { jour: 'Vendredi', heures: '08:00 – 17:00' },
  { jour: 'Samedi', heures: 'Fermé', closed: true },
  { jour: 'Dimanche', heures: 'Fermé', closed: true },
]

export default function Contact() {
  const titleRef = useReveal()
  const infoRef = useReveal()
  const mapRef = useReveal()

  return (
    <section
      id="contact"
      style={{
        padding: '6rem 1.5rem',
        background: 'linear-gradient(180deg, #FBD9E5 0%, #FFF8F0 100%)',
      }}
    >
      <div aria-hidden style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <span style={{ color: '#C9A84C', fontSize: '1.5rem', letterSpacing: '0.5rem' }}>✦ ✦ ✦</span>
      </div>

      <div ref={titleRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '0.8rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#C9A84C',
            fontWeight: 700,
            marginBottom: '0.75rem',
          }}
        >
          Venez nous rendre visite
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            color: '#3D2B1F',
            margin: '0 0 1rem',
          }}
        >
          Nous trouver
        </h2>
        <div className="divider-or" />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          maxWidth: '1100px',
          margin: '0 auto',
          alignItems: 'start',
        }}
      >
        {/* Infos */}
        <div ref={infoRef} className="reveal">
          {/* Adresse */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                color: '#3D2B1F',
                margin: '0 0 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span>📍</span> Adresse
            </h3>
            <a
              href="https://maps.google.com/?q=Rue+de+Bruxelles+106,+5000+Namur"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: 'none',
                fontFamily: "'Lato', sans-serif",
                fontSize: '1rem',
                color: '#8B5E52',
                lineHeight: 1.7,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4748A')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#8B5E52')}
            >
              Rue de Bruxelles 106<br />5000 Namur, Belgique
            </a>
          </div>

          {/* Téléphone */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                color: '#3D2B1F',
                margin: '0 0 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span>📞</span> Téléphone
            </h3>
            <a
              href="tel:+32479072336"
              style={{
                textDecoration: 'none',
                fontFamily: "'Lato', sans-serif",
                fontSize: '1rem',
                color: '#8B5E52',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4748A')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#8B5E52')}
            >
              +32 479 07 23 36
            </a>
          </div>

          {/* Horaires */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                color: '#3D2B1F',
                margin: '0 0 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span>🕐</span> Horaires
            </h3>
            <table style={{ borderCollapse: 'collapse', width: '100%' }}>
              <tbody>
                {horaires.map((h) => (
                  <tr key={h.jour}>
                    <td
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: '0.95rem',
                        color: '#3D2B1F',
                        padding: '0.4rem 0',
                        fontWeight: 600,
                        width: '120px',
                      }}
                    >
                      {h.jour}
                    </td>
                    <td
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: '0.95rem',
                        color: (h as any).closed ? '#C9A84C' : '#8B5E52',
                        padding: '0.4rem 0',
                        fontStyle: (h as any).closed ? 'italic' : 'normal',
                      }}
                    >
                      {h.heures}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#FBD9E5',
                borderRadius: '12px',
                borderLeft: '3px solid #D4748A',
              }}
            >
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '0.85rem',
                  color: '#8B5E52',
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                <strong>Bon à savoir :</strong> Le service à table se termine à 16h30. Les trompe-l'œil étant préparés en quantité limitée, nous vous conseillons de venir en début de journée pour profiter du plus grand choix.
              </p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div ref={mapRef} className="reveal">
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 8px 40px rgba(212,116,138,0.2)',
              border: '3px solid #fff',
            }}
          >
            <iframe
              title="Carte Pétales et Porcelaine"
              src="https://maps.google.com/maps?q=Rue+de+Bruxelles+106,+5000+Namur,+Belgique&output=embed&z=16"
              width="100%"
              height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* CTA directions */}
          <a
            href="https://maps.google.com/?q=Rue+de+Bruxelles+106,+5000+Namur"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '1rem',
              textDecoration: 'none',
              backgroundColor: '#fff',
              color: '#3D2B1F',
              padding: '0.9rem 1.5rem',
              borderRadius: '12px',
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 700,
              border: '2px solid #FBD9E5',
              transition: 'all 0.2s',
              boxShadow: '0 2px 10px rgba(242,167,187,0.15)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = '#F2A7BB'
              el.style.backgroundColor = '#FFF0F5'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = '#FBD9E5'
              el.style.backgroundColor = '#fff'
            }}
          >
            <span>🗺️</span> Ouvrir dans Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
