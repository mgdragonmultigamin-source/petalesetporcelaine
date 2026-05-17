import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Pétales et Porcelaine — Salon de thé à Namur' },
      { name: 'description', content: 'Salon de thé & pâtisserie trompe-l\'œil à Namur. Ambiance Bridgerton, cookies artisanaux, matcha et brunch. Rue de Bruxelles 106.' },
      { name: 'og:title', content: 'Pétales et Porcelaine — Salon de thé à Namur' },
      { name: 'og:description', content: 'Un univers poudré et raffiné au cœur de Namur. Trompe-l\'œil, cookies, matcha & brunch.' },
      { name: 'theme-color', content: '#F2A7BB' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Lato:wght@300;400;700&display=swap',
      },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
