import { Section } from './Section'

export function About() {
  return (
    <Section id="about" eyebrow="The team" title="Built by someone who has run the back office.">
      <div className="row row--24 about">
        <div className="about__main">
          <div data-picture-slot className="about__photo">Photo of Paul</div>
          <div className="about__bio">
            <div className="about__name">Paul Raja Singh A</div>
            <div className="about__role">Founder, unbusy</div>
            <p>12 years in operations and compliance, including time at Amazon and Citi. Paul started unbusy to give founders and small businesses the same disciplined back office big companies rely on, so owners can stop being busy and start leading. [Add Paul's story: 2 to 3 sentences]</p>
          </div>
        </div>
        <div className="about__team">
          <div className="about__teamtitle">Meet the team</div>
          <p>Every client gets a dedicated unbusy lead, backed by the same checklists and standards. [Team member cards go here as the team grows]</p>
        </div>
      </div>
    </Section>
  )
}
