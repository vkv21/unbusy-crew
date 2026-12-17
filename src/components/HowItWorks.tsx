import { steps } from '../data/content'
import { Section } from './Section'

export function HowItWorks() {
  return (
    <Section title="How it works">
      <div className="row row--20">
        {steps.map((s, i) => (
          <div key={s.title} className="step">
            <div className="step__n">STEP {i + 1}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
