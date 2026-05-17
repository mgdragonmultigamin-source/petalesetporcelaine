'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.style.opacity = '1'
      ref.current.style.transform = 'translateY(0)'
    }
  }, [])

  return (
    <section
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #FFF8F0 0%, #FBD9E5 50%, #F2A7BB 100%)',
      }}
    >
      {/* Decorative petals */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[
          { top: '10%', left: '5%', size: '120px', delay: '0s', opacity: 0.15 },
          { top: '70%', left: '3%', size: '80px', delay: '1s', opacity: 0.1 },
          { top: '20%', right: '8%', size: '150px', delay: '0.5s', opacity: 0.12 },
          { top: '60%', right: '5%', size: '90px', delay: '1.5s', opacity: 0.1 },
          { top: '85%', left: '20%', size: '60px', delay: '2s', opacity: 0.08 },
          { top: '5%', left: '40%', size: '70px', delay: '0.8s', opacity: 0.1 },
        ].map((p, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: p.top,
              left: (p as any).left,
              right: (p as any).right,
              width: p.size,
              height: p.size,
              borderRadius: '50% 20% 50% 20%',
              background: 'rgba(201,168,76,0.4)',
              opacity: p.opacity,
              animation: `floatPetal ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Gold ornament top */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '80px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '200px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
          opacity: 0.6,
        }}
      />

      {/* Content */}
      <div
        ref={ref}
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '8rem 2rem 4rem',
          textAlign: 'center',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        {/* Badge */}
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '0.8rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#C9A84C',
            marginBottom: '1.5rem',
            fontWeight: 700,
          }}
        >
          Salon de thé · Namur
        </p>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 700,
            color: '#3D2B1F',
            lineHeight: 1.1,
            margin: '0 0 0.5rem',
          }}
        >
          Pétales
        </h1>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            fontStyle: 'italic',
            color: '#8B5E52',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            margin: '0 0 2rem',
            fontWeight: 400,
          }}
        >
          & Porcelaine
        </p>

        <div className="divider-or" style={{ marginBottom: '2rem' }} />

        {/* Tagline */}
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            color: '#3D2B1F',
            lineHeight: 1.7,
            maxWidth: '600px',
            margin: '0 auto 1rem',
            fontWeight: 400,
            fontStyle: 'italic',
          }}
        >
          Un univers poudré et raffiné, du lustre à la petite cuillère.
        </p>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '1rem',
            color: '#8B5E52',
            lineHeight: 1.7,
            maxWidth: '500px',
            margin: '0 auto 2.5rem',
          }}
        >
          Pâtisseries trompe-l'œil, cookies artisanaux, matchas & brunch — dans une ambiance digne de Bridgerton.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="/#contact"
            style={{
              textDecoration: 'none',
              backgroundColor: '#D4748A',
              color: '#fff',
              padding: '0.9rem 2.2rem',
              borderRadius: '50px',
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              transition: 'background-color 0.2s, transform 0.2s',
              boxShadow: '0 4px 20px rgba(212,116,138,0.4)',
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement
              el.style.backgroundColor = '#C45C72'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement
              el.style.backgroundColor = '#D4748A'
              el.style.transform = 'translateY(0)'
            }}
          >
            Nous trouver
          </a>
          <a
            href="/#specialites"
            style={{
              textDecoration: 'none',
              backgroundColor: 'transparent',
              color: '#3D2B1F',
              padding: '0.9rem 2.2rem',
              borderRadius: '50px',
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              border: '2px solid #C9A84C',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement
              el.style.backgroundColor = '#C9A84C'
              el.style.color = '#fff'
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement
              el.style.backgroundColor = 'transparent'
              el.style.color = '#3D2B1F'
            }}
          >
            Découvrir la carte
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            marginTop: '4rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            opacity: 0.6,
          }}
        >
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8B5E52', margin: 0 }}>
            Découvrir
          </p>
          <div
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, #C9A84C, transparent)',
              animation: 'fadeIn 2s ease infinite alternate',
            }}
          />
        </div>
      </div>
    </section>
  )
}
