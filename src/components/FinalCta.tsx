import { EMAIL, PHONE_DISPLAY, WA_URL } from '../data/content'
import { Button } from './Button'

export function FinalCta() {
  return (
    <div id="book" className="container section section--last">
      <div className="cta">
        <div className="cta__text">
          <div className="cta__eyebrow">LET'S TALK</div>
          <div className="cta__title">You drive the business. We keep you in the race.</div>
          <div className="cta__contact">Paul Raja Singh A &nbsp;·&nbsp; {PHONE_DISPLAY} &nbsp;·&nbsp; {EMAIL}</div>
        </div>
        <div className="cta__actions">
          <Button href={WA_URL} variant="dark" size="lg">WhatsApp Paul</Button>
          <Button href="#book" variant="ghost-dark" size="lg">Book a free call [add calendar link]</Button>
        </div>
      </div>
    </div>
  )
}
