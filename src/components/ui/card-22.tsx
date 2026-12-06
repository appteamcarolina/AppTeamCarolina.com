import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type PlaceCardProps = {
  title: string
  description: string
  requirements: string[]
  applyUrl: string
  applyLabel: string
  applicationsOpen?: boolean
  label?: string
  subtitle?: string
  tags?: string[]
  className?: string
}

// One open role: name and how you get in, what it is and needs, and the form link.
export function PlaceCard({
  title,
  description,
  requirements,
  applyUrl,
  applyLabel,
  applicationsOpen = true,
  label,
  className,
}: PlaceCardProps) {
  const isBootcamp = label === 'Learning'

  return (
    <article className={cn('x-role', className)}>
      <div>
        <h3 className="x-h3">{title}</h3>
        <p className="x-meta">{isBootcamp ? 'Bootcamp · no interview' : 'Production team'}</p>
      </div>
      <div>
        <p className="x-text">{description}</p>
        <ul className="x-dash">
          {requirements.map((req) => (
            <li key={req}>{req}</li>
          ))}
        </ul>
      </div>
      <div className="x-role__action">
        {applicationsOpen ? (
          <a href={applyUrl} target="_blank" rel="noopener noreferrer" className="button">
            {applyLabel}
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
        ) : (
          <span className="x-meta">Closed</span>
        )}
      </div>
    </article>
  )
}
