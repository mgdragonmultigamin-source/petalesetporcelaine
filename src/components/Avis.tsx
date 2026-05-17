'use client'
import { useEffect, useRef, useState } from 'react'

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

const avis = [
  {
    auteur: 'Fanny D.',
    etoiles: 5,
    texte: '« Un univers poudré, charmant, pittoresque et cohérent du lustre à la petite cuillère en passant par les dégustations raffinées. »',
    date: 'il y a 1 semaine',
  },
  {
    auteur: 'LYVA C.',
    etoiles: 5,
    texte: '« Les trompe-l\'œil sont magnifiques, hyper réalistes, et surtout le goût suit complètement : la framboise a vraiment un goût de framboise, net et naturel. »',
    date: 'il y a 1 mois',
  },
  {
    auteur: 'Claire H.',
    etoiles: 5,
    texte: '« J\'ai absolument voulu tester la pâte à cookie et je ne suis pas déçue, très bon et beaucoup de choix. La décoration est vraiment immersive — si vous aimez Bridgerton, vous allez adorer ! »',
    date: 'il y a 3 mois',
  },
  {
    auteur: 'Alessandro D.',
    etoiles: 5,
    texte: '« Le matcha et l\'ubé sont excellents, avec des saveurs bien équilibrées et une présentation soignée. Le service est très bon : le personnel est gentil et attentif. Les pâtisseries sont délicieuses. »',
    date: 'il y a 1 jour',
  },
  {
    auteur: 'H. Joris',
    etoiles: 5,
    texte: '« Très chouette endroit, je conseille la pistache en pâtisserie — un vrai délice. Merci pour le bel accueil, le personnel est très sympathique. »',
    date: 'il y a 5 mois',
  },
  {
    auteur: 'Ju C.',
    etoiles: 5,
    texte: '« Un fabuleux endroit sur le thème Bridgerton. Une cuisine raffinée, des matchas, ubé, café et trompe-l\'œil divins. Des canettes à emporter avec son thé ou matcha — c\'est fabuleux. Je recommande vraiment. »',
    date: 'il y a 8 mois',
  },
  {
    auteur: 'Madeleine',
    etoiles: 5,
    texte: '« Super salon de thé cosy avec de très bons produits. L\'ambiance est super, chaque détail, jusqu\'à la petite cuillère est pensé ! J\'ai mangé un trompe-l\'œil cacahuète, le premier de ma vie — incroyable !! »',
    date: 'il y a 4 mois',
  },
  {
    auteur: 'Mary P.',
    etoiles: 5,
    texte: '« Inattendu à Namur : un espace chaleureux où tant le salé que le sucré est un régal. Confort, aisance, bien-être — des valeurs perceptibles dans l\'atmosphère. Félicitations ! »',
    date: 'il y a 5 mois',
  },
]

function Stars({ n }: { n: number }) {
  return (
    <span aria-label={`${n} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < n ? '#C9A84C' : '#E8D4A0', fontSize: '1rem' }}>★</span>
      ))}
    </span>
  )
}

export default function Avis() {
  const titleRef = useReveal()
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + avis.length) % avis.length)
  const next = () => setActive((a) => (a + 1) % avis.length)

  const visibleCount = 3
  const visible = [
    avis[active % avis.length],
    avis[(active + 1) % avis.length],
    avis[(active + 2) % avis.length],
  ]

  return (
    <section
      id="avis"
      style={{
        padding: '6rem 1.5rem',
        backgroundColor: '#FFF8F0',
      }}
    >
      <div aria-hidden style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <span style={{ color: '#C9A84C', fontSize: '1.5rem', letterSpacing: '0.5rem' }}>✦ ✦ ✦</span>
      </div>

      <div ref={titleRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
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
          Ce qu'ils disent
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
          Avis clients
        </h2>
        <div className="divider-or" />
        {/* Global rating */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          <span style={{ color: '#C9A84C', fontSize: '1.5rem', fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>3,8</span>
          <Stars n={4} />
          <span style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.85rem', color: '#8B5E52' }}>· 117 avis Google</span>
        </div>
      </div>

      {/* Desktop: 3 cards */}
      <div
        className="avis-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto 2rem',
        }}
      >
        {visible.map((a, i) => (
          <div
            key={i}
            style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '2rem',
              border: '1px solid #FBD9E5',
              boxShadow: '0 2px 15px rgba(242,167,187,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              transition: 'transform 0.3s ease',
            }}
          >
            {/* Quote mark */}
            <span style={{ color: '#F2A7BB', fontSize: '3rem', lineHeight: 1, fontFamily: 'Georgia, serif', marginBottom: '-0.5rem' }}>"</span>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: '#3D2B1F',
                lineHeight: 1.7,
                margin: 0,
                flexGrow: 1,
              }}
            >
              {a.texte}
            </p>
            <div style={{ borderTop: '1px solid #FBD9E5', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#3D2B1F' }}>{a.auteur}</span>
                <Stars n={a.etoiles} />
              </div>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: '0.8rem', color: '#B89E8A', margin: '0.25rem 0 0' }}>{a.date}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center' }}>
        <button
          onClick={prev}
          aria-label="Avis précédent"
          style={{
            background: '#fff',
            border: '2px solid #F2A7BB',
            borderRadius: '50%',
            width: '44px',
            height: '44px',
            cursor: 'pointer',
            fontSize: '1.2rem',
            color: '#D4748A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { const el = e.currentTarget; el.style.backgroundColor = '#F2A7BB'; el.style.color = '#fff' }}
          onMouseLeave={(e) => { const el = e.currentTarget; el.style.backgroundColor = '#fff'; el.style.color = '#D4748A' }}
        >
          ‹
        </button>
        {avis.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Avis ${i + 1}`}
            style={{
              width: i === active ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              border: 'none',
              background: i === active ? '#D4748A' : '#FBD9E5',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
        <button
          onClick={next}
          aria-label="Avis suivant"
          style={{
            background: '#fff',
            border: '2px solid #F2A7BB',
            borderRadius: '50%',
            width: '44px',
            height: '44px',
            cursor: 'pointer',
            fontSize: '1.2rem',
            color: '#D4748A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { const el = e.currentTarget; el.style.backgroundColor = '#F2A7BB'; el.style.color = '#fff' }}
          onMouseLeave={(e) => { const el = e.currentTarget; el.style.backgroundColor = '#fff'; el.style.color = '#D4748A' }}
        >
          ›
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .avis-grid { grid-template-columns: 1fr !important; }
          .avis-grid > div:nth-child(2),
          .avis-grid > div:nth-child(3) { display: none; }
        }
      `}</style>
    </section>
  )
}
