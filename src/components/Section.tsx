import type { ReactNode } from 'react'

interface Props {
  id?: string
  eyebrow?: string
  title?: ReactNode
  intro?: string
  children: ReactNode
}

export function Section({ id, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} className="section">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && <h2 className="h2">{title}</h2>}
      {intro && <p className="intro">{intro}</p>}
      <div className="section__body">{children}</div>
    </section>
  )
}
