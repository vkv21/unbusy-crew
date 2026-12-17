import { About } from './components/About'
import { ClientStories } from './components/ClientStories'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Nav } from './components/Nav'
import { Overseas } from './components/Overseas'
import { PainCarousel } from './components/PainCarousel'
import { Services } from './components/Services'

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <PainCarousel />
        <Services />
        <ClientStories />
        <Overseas />
        <About />
        <HowItWorks />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
