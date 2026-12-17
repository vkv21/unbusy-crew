import { WA_URL, services } from '../data/content'
import { Section } from './Section'

export function Services() {
  return (
    <Section id="services" eyebrow="Everything in one place" title="Five services. One back office.">
      <div className="row row--20">
        {services.map((s, i) => (
          <div key={s.title} className="card card--service">
            <div className="card__num">0{i + 1}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
        <div className="card card--service card--amber">
          <h3>Not sure which one you need?</h3>
          <p>Tell us about your business and we'll tell you where to begin.</p>
          <a href={WA_URL}>Message Paul on WhatsApp →</a>
        </div>
      </div>
    </Section>
  )
}
