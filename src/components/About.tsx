import { Section } from './Section'

export function About() {
  return (
    <Section id="about" eyebrow="The crew" title="Built by someone who has run the back office.">
      <div className="row row--24 about">
        <div className="about__main">
          <div data-picture-slot className="about__photo">Photo of Paul</div>
          <div className="about__bio">
            <div className="about__name">Paul Raja Singh A</div>
            <div className="about__role">Founder, PitCrew</div>
            <p>12 years in operations and compliance, including time at Amazon and Citi. Paul started PitCrew to give new and small businesses the same disciplined back office the big companies rely on. [Add Paul's story: 2 to 3 sentences]</p>
          </div>
        </div>
        <div className="about__crew">
          <div className="about__crewtitle">Meet the crew</div>
          <p>Every client gets a dedicated PitCrew lead, backed by the same checklists and standards. [Team member cards go here as the crew grows]</p>
        </div>
      </div>
    </Section>
  )
}
