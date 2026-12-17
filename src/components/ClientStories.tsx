import { useState } from 'react'
import { stats } from '../data/content'
import { Section } from './Section'

function VideoCard({ n, playing, onToggle }: { n: number; playing: boolean; onToggle: () => void }) {
  return (
    <div className="video">
      <div className="video__media">
        <div data-picture-slot className="video__photo">Business owner photo</div>
        {playing && <div className="video__overlay">30-sec video plays here</div>}
        <button type="button" onClick={onToggle} aria-label={`Play or pause client video ${n}`} className="video__btn">
          {playing ? '\u275A\u275A' : '\u25B6'}
        </button>
      </div>
      <div className="video__text">
        <p>&ldquo;[Client quote about Paul's service quality]&rdquo;</p>
        <div>[Client name], [Business, city]</div>
      </div>
    </div>
  )
}

export function ClientStories() {
  const [vid, setVid] = useState(-1)
  return (
    <Section id="clients" eyebrow="Client stories" title="Hear it from the business owners." intro="Tap a card to play a 30-second video.">
      <div className="row row--20">
        {[1, 2, 3].map((n, i) => (
          <VideoCard key={n} n={n} playing={vid === i} onToggle={() => setVid(vid === i ? -1 : i)} />
        ))}
      </div>
      <div className="row row--20 stats">
        {stats.map((s, i) => (
          <div key={i} className="card card--stat">
            <div className="stat__value">{s.value}</div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
        <div className="card card--stat">
          <div className="stat__trusted">Trusted by</div>
          <div className="stat__label">[Client logos]</div>
        </div>
      </div>
    </Section>
  )
}
