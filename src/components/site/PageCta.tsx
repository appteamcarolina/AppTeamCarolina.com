import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import Reveal from '@/components/site/Reveal'

type PageCtaProps = {
  title: ReactNode
  description: ReactNode
  to: string
  actionLabel: ReactNode
  secondaryTo?: string
  secondaryLabel?: ReactNode
}

// Short closing call to action at the bottom of a page.
export default function PageCta({ title, description, to, actionLabel, secondaryTo, secondaryLabel }: PageCtaProps) {
  return (
    <section className="section">
      <Reveal className="x-cta">
        <h2 className="x-cta__title">{title}</h2>
        <p className="x-text">{description}</p>
        <div className="x-actions">
          <NavLink to={to} className="button">{actionLabel}</NavLink>
          {secondaryTo && secondaryLabel ? (
            <NavLink to={secondaryTo} className="x-link">{secondaryLabel} →</NavLink>
          ) : null}
        </div>
      </Reveal>
    </section>
  )
}
