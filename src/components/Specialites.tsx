'use client'
import { useEffect, useRef } from 'react'

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay)
          obs.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return ref
}

const specialites = [
  {
    emoji: '🍋',
    name: 'Trompe-l\'œil citron',
    desc: 'Pas du tout acide — un équilibre parfait entre la vivacité du citron et la douceur de la mousse. Visuellement bluffant, gustativement inoubliable.',
    tag: 'Signature',
    tagColor: '#C9A84C',
  },
  {
    emoji: '🌿',
    name: 'Trompe-l\'œil pistache',
    desc: '« Un vrai délice ! » — le trompe-l\'œil préféré de nos habitués. La pistache, généreuse et parfumée, enchante à chaque bouchée.',
    tag: 'Coup de cœur',
    tagColor: '#7BAF7B',
  },
  {
    emoji: '🍪',
    name: 'Cookies artisanaux',
    desc: 'Noix de pécan, pistache-framboise, Bueno... Des cookies généreux, fondants au cœur, croustillants en surface. Un choix qui donne envie de tout goûter.',
    tag: 'Incontournable',
    tagColor: '#D4748A',
  },
  {
    emoji: '🍵',
    name: 'Matcha & Ubé',
    desc: 'Matcha lavande chaud, iced matcha, ubé latte... Peut-être les meilleurs matchas de Namur, selon nos clients. Des saveurs bien équilibrées, une présentation soignée.',
    tag: 'Spécialité boissons',
    tagColor: '#8B5E52',
  },
  {
    emoji: '🥣',
    name: 'Brunch & salé',
    desc: 'Pain perdu au saumon, salade fraîche, granola bowl... Une carte salée qui complète l\'expérience pour un repas complet. Tout est frais, tout est pensé.',
    tag: 'Repas sur place',
    tagColor: '#6B9EC7',
  },
  {
    emoji: '🥤',
    name: 'Canettes à emporter',
    desc: 'Un concept original : nos thés, matchas et lattes en jolies canettes recyclables pour continuer la promenade dans le centre de Namur. Une valeur sûre !',
    tag: 'À emporter',
    tagColor: '#C9A84C',
  },
]

export default function Specialites() {
  const titleRef = useReveal()
  const refs = specialites.map((_, i) => useReveal(i * 100))

  return (
    <section
      id="specialites"
      style={{
        padding: '6rem 1.5rem',
        background: 'linear-gradient(180deg, #FFF8F0 0%, #FBD9E5 100%)',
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
          La carte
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
          Nos spécialités
        </h2>
        <div className="divider-or" />
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '1rem',
            color: '#8B5E52',
            maxWidth: '500px',
            margin: '1.5rem auto 0',
            lineHeight: 1.8,
          }}
        >
          Du sucré au salé, chaque création est préparée avec soin. Venez découvrir ce qui vous fait craquer.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        {specialites.map((s, i) => (
          <div
            key={s.name}
            ref={refs[i]}
            className="reveal card-hover"
            style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '2rem',
              border: '1px solid rgba(242,167,187,0.3)',
              boxShadow: '0 2px 15px rgba(242,167,187,0.1)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Tag */}
            <span
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                backgroundColor: s.tagColor + '20',
                color: s.tagColor,
                fontSize: '0.7rem',
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '0.25rem 0.6rem',
                borderRadius: '50px',
                border: `1px solid ${s.tagColor}40`,
              }}
            >
              {s.tag}
            </span>

            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{s.emoji}</div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.2rem',
                color: '#3D2B1F',
                margin: '0 0 0.75rem',
                fontWeight: 600,
                paddingRight: '5rem',
              }}
            >
              {s.name}
            </h3>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.9rem',
                color: '#8B5E52',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Note prix */}
      <p
        style={{
          textAlign: 'center',
          fontFamily: "'Lato', sans-serif",
          fontSize: '0.85rem',
          color: '#B89E8A',
          marginTop: '2.5rem',
          fontStyle: 'italic',
        }}
      >
        Carte et tarifs disponibles sur place — contactez-nous pour en savoir plus.
      </p>
    </section>
  )
}
