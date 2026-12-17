import { WA_URL, pains } from '../data/content'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { Button } from './Button'
import { Section } from './Section'

export function PainCarousel({ autoplay = true }: { autoplay?: boolean }) {
  const { active, select } = useAutoAdvance(pains.length, autoplay)
  const cur = pains[active]
  const link = `${WA_URL}?text=${encodeURIComponent(`Hi Paul, ${cur.title} Can PitCrew help?`)}`

  return (
    <Section id="pains" eyebrow="Sound familiar?" title="Where are you stuck right now?" intro="Pick the one that sounds most like you and see how PitCrew takes it off your plate.">
      <div className="row row--16">
        {pains.map((p, i) => (
          <button key={p.title} type="button" aria-pressed={i === active} onClick={() => select(i)} className={`pain ${i === active ? 'pain--on' : ''}`}>
            <span className="pain__num">0{i + 1}</span>
            <span className="pain__title">{p.title}</span>
            <span className="pain__sub">{p.sub}</span>
          </button>
        ))}
      </div>
      <div className="dots" aria-hidden="true">
        {pains.map((p, i) => <span key={p.title} className={i === active ? 'on' : ''} />)}
      </div>
      <div className="panel" aria-live="polite">
        <div className="panel__intro">
          <div className="eyebrow eyebrow--sm">How PitCrew helps</div>
          <h3 className="panel__title">{cur.title.replace(/\.$/, '')}</h3>
          <p className="panel__lead">{cur.lead}</p>
          <Button href={link} className="panel__cta">Talk to Paul about this</Button>
        </div>
        <div className="panel__groups">
          {cur.groups.map((g) => (
            <div key={g.name} className="group">
              <div className="group__name">{g.name}</div>
              <ul className="group__list">
                {g.items.map((t) => (
                  <li key={t}><span className="tick" aria-hidden="true">✓</span><span>{t}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
