import { EMAIL } from '../data/content'

export function Footer() {
  return (
    <footer className="container footer">
      <span>© unbusy. Helping founders be less busy.</span>
      <span>{EMAIL}</span>
    </footer>
  )
}
