import { WA_URL } from '../data/content'
import { Button } from './Button'

const proof = ['12 years in operations & compliance', 'Ex-Amazon & Citi', 'Helped a business grow 3×']

export function Hero() {
  return (
    <div id="top" className="container hero">
      <div className="eyebrow eyebrow--rule">For founders &amp; small businesses</div>
      <h1 className="hero__title">Start your business right. Keep it compliant.</h1>
      <p className="hero__lead">Your back office, handled end to end: from registering the company to getting paid on time, so you can focus on your customers.</p>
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
