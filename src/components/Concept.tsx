'use client'
import { useEffect, useRef } from 'react'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

export default function Concept() {
  const titleRef = useReveal()
  const card1Ref = useReveal()
  const card2Ref = useReveal()
  const card3Ref = useReveal()

  const cards = [
    {
      ref: card1Ref,
      icon: '🎂',
      title: 'Trompe-l\'œil',
      desc: 'Nos pâtisseries livrent un double spectacle : d\'abord les yeux, puis les papilles. Citron, pistache, noix de pécan, framboise... chaque bouchée est une surprise.',
    },
    {
      ref: card2Ref,
      icon: '🌸',
      title: 'Ambiance Bridgerton',
      desc: 'Un décor immersif pensé dans les moindres détails — du lustre à la petite cuillère. Un écrin girly et raffiné qui vous transporte dans une autre époque.',
    },
    {
      ref: card3Ref,
      icon: '🍵',
      title: 'Boissons d\'exception',
      desc: 'Matcha lavande, ubé latte, limonade matcha, cappuccino guimauve... Des créations originales à siroter sur place ou à emporter dans nos jolies canettes.',
    },
  ]

  return (
    <section
      id="concept"
      style={{
        padding: '6rem 1.5rem',
        backgroundColor: '#FFF8F0',
        position: 'relative',
      }}
    >
      {/* Gold ornament */}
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
          Notre univers
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            color: '#3D2B1F',
            margin: '0 0 1rem',
            lineHeight: 1.2,
          }}
        >
          Un bijou au cœur de Namur
        </h2>
        <div className="divider-or" />
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '1.05rem',
            color: '#8B5E52',
            maxWidth: '600px',
            margin: '1.5rem auto 0',
            lineHeight: 1.8,
          }}
        >
          Rue de Bruxelles, en face de l'université, Pétales et Porcelaine vous accueille dans un salon de thé où chaque détail est pensé avec passion et gourmandise.
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            ref={card.ref}
            className="reveal card-hover"
            style={{
              backgroundColor: '#fff',
              borderRadius: '20px',
              padding: '2.5rem 2rem',
              textAlign: 'center',
              border: '1px solid #FBD9E5',
              boxShadow: '0 4px 20px rgba(242,167,187,0.1)',
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{card.icon}</div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                color: '#3D2B1F',
                margin: '0 0 1rem',
                fontWeight: 600,
              }}
            >
              {card.title}
            </h3>
            <div className="divider-or" style={{ marginBottom: '1rem' }} />
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.95rem',
                color: '#8B5E52',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Quote from review */}
      <div
        style={{
          maxWidth: '700px',
          margin: '4rem auto 0',
          textAlign: 'center',
          padding: '2rem',
          borderTop: '1px solid #FBD9E5',
          borderBottom: '1px solid #FBD9E5',
        }}
      >
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            fontStyle: 'italic',
            color: '#3D2B1F',
            lineHeight: 1.7,
            margin: '0 0 0.75rem',
          }}
        >
          « Un univers poudré, charmant, pittoresque et cohérent du lustre à la petite cuillère en passant par les dégustations raffinées. »
        </p>
        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.85rem', color: '#C9A84C', fontWeight: 700, margin: 0, letterSpacing: '0.1em' }}>
          — Fanny, avis Google
        </p>
      </div>
    </section>
  )
}
