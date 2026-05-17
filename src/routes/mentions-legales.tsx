import { createFileRoute } from '@tanstack/react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const Route = createFileRoute('/mentions-legales')({ component: MentionsLegales })

function MentionsLegales() {
  return (
    <>
      <Navbar />
      <main
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '120px 1.5rem 5rem',
          minHeight: '80vh',
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            color: '#3D2B1F',
            marginBottom: '0.5rem',
          }}
        >
          Mentions légales
        </h1>
        <div
          style={{
            width: '60px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
            marginBottom: '3rem',
          }}
        />

        {[
          {
            title: 'Éditeur du site',
            content: `Pétales et Porcelaine\nRue de Bruxelles 106\n5000 Namur, Belgique\nTéléphone : +32 479 07 23 36`,
          },
          {
            title: 'Activité',
            content: `Salon de thé et pâtisserie\nNuméro BCE : à compléter`,
          },
          {
            title: 'Hébergement',
            content: `Ce site est hébergé par Cloudflare, Inc.\n101 Townsend St, San Francisco, CA 94107, États-Unis\nhttps://www.cloudflare.com`,
          },
          {
            title: 'Propriété intellectuelle',
            content: `L'ensemble du contenu de ce site (textes, images, graphismes, logo) est la propriété exclusive de Pétales et Porcelaine, sauf mention contraire. Toute reproduction, représentation, modification ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable.`,
          },
          {
            title: 'Données personnelles',
            content: `Ce site ne collecte aucune donnée personnelle en dehors des informations que vous nous transmettez volontairement (via les formulaires de contact éventuels ou par téléphone). Ces données ne sont utilisées que pour répondre à vos demandes et ne sont pas transmises à des tiers.`,
          },
          {
            title: 'Cookies',
            content: `Ce site peut utiliser des cookies techniques nécessaires à son fonctionnement. Aucun cookie publicitaire ou de traçage n'est utilisé.`,
          },
          {
            title: 'Limitation de responsabilité',
            content: `Pétales et Porcelaine s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, nous déclinons toute responsabilité pour les omissions, inexactitudes et carences dans la mise à jour des informations, qu'elles soient de notre fait ou du fait des tiers partenaires qui nous fournissent ces informations.`,
          },
        ].map((section) => (
          <section key={section.title} style={{ marginBottom: '2.5rem' }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                color: '#3D2B1F',
                marginBottom: '0.75rem',
                fontWeight: 600,
              }}
            >
              {section.title}
            </h2>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.95rem',
                color: '#8B5E52',
                lineHeight: 1.8,
                margin: 0,
                whiteSpace: 'pre-line',
              }}
            >
              {section.content}
            </p>
          </section>
        ))}

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #FBD9E5' }}>
          <a
            href="/"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#D4748A',
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 700,
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#8B5E52')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#D4748A')}
          >
            ← Retour à l'accueil
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
