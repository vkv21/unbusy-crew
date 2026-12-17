import { WA_URL } from '../data/content'
import { Button } from './Button'

export function Overseas() {
  return (
    <div className="container section">
      <div className="banner">
        <div className="banner__text">
          <h2>Founding from abroad?</h2>
          <p>Set up and run your India entity remotely: registration, monthly compliance, contracts and collections, all handled online by one crew.</p>
        </div>
        <Button href={WA_URL} variant="ghost">Ask about India setup</Button>
      </div>
    </div>
  )
}
