import { EMAIL } from '../data/content'

export function Footer() {
  return (
    <footer className="container footer">
      <span>© PitCrew. For new &amp; small businesses.</span>
      <span>{EMAIL}</span>
    </footer>
  )
}
