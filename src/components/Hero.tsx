import { WA_URL } from '../data/content'
import { Button } from './Button'

const proof = ['12 years in operations & compliance', 'Ex-Amazon & Citi', 'Helped a business grow 3×']

export function Hero() {
  return (
    <div id="top" className="container hero">
      <div className="eyebrow eyebrow--rule">For founders &amp; small businesses</div>
      <h1 className="hero__title">Stop being busy. Start running your business.</h1>
      <p className="hero__lead">Registrations, compliance, invoicing and processes, handled end to end, so you get your time back and focus on what only you can do.</p>
      <div className="row">
        <Button href={WA_URL} size="lg">WhatsApp Paul</Button>
        <Button href="#book" variant="ghost" size="lg">Book a free call</Button>
      </div>
      <ul className="hero__proof">
        {proof.map((p) => (
          <li key={p}><span className="tick" aria-hidden="true">✓</span>&nbsp; {p}</li>
        ))}
      </ul>
    </div>
  )
}
