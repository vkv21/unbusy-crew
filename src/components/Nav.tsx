import { WA_URL } from '../data/content'
import { Button } from './Button'
import { LogoMark } from './Logo'

export function Nav() {
  return (
    <header className="container nav">
      <a href="#top" className="nav__brand"><LogoMark />PitCrew</a>
      <nav className="nav__links" aria-label="Primary">
        <a href="#pains">Where you're stuck</a>
        <a href="#services">Services</a>
        <a href="#clients">Client stories</a>
        <a href="#about">About</a>
        <Button href={WA_URL} size="sm">WhatsApp Paul</Button>
      </nav>
    </header>
  )
}
