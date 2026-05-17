import { createFileRoute } from '@tanstack/react-router'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Concept from '../components/Concept'
import Specialites from '../components/Specialites'
import Avis from '../components/Avis'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <Specialites />
        <Avis />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
