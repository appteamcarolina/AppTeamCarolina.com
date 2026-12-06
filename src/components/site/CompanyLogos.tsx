import { useState } from 'react'
import {
  siApple,
  siAppian,
  siBankofamerica,
  siBoeing,
  siCisco,
  siDatadog,
  siDatabricks,
  siDeepmind,
  siDoordash,
  siGoldmansachs,
  siGoogle,
  siIntuit,
  siMeta,
  siNetflix,
  siNvidia,
  siPaypal,
  siPinterest,
  siRedhat,
  siStripe,
  siTesla,
  siVisa,
  siWellsfargo,
} from 'simple-icons'
import Reveal from '@/components/site/Reveal'
import { networkDestinations } from '@/data/content'

const companyIconMap = {
  Netflix: siNetflix,
  Apple: siApple,
  Meta: siMeta,
  Google: siGoogle,
  PayPal: siPaypal,
  'Wells Fargo': siWellsfargo,
  Datadog: siDatadog,
  Pinterest: siPinterest,
  'Google DeepMind': siDeepmind,
  Visa: siVisa,
  'Bank of America': siBankofamerica,
  'Goldman Sachs': siGoldmansachs,
  Appian: siAppian,
  DoorDash: siDoordash,
  NVIDIA: siNvidia,
  Tesla: siTesla,
  Cisco: siCisco,
  Stripe: siStripe,
  Boeing: siBoeing,
  Intuit: siIntuit,
  Databricks: siDatabricks,
  'Red Hat': siRedhat,
} as const

function CompanyLogo({ company, logoSrc, logoAlt }: { company: string; logoSrc: string; logoAlt: string }) {
  const [failed, setFailed] = useState(false)
  const localIcon = companyIconMap[company as keyof typeof companyIconMap]

  if (localIcon) {
    return (
      <svg viewBox="0 0 24 24" aria-label={logoAlt} role="img" className="about-network-logo__icon">
        <path d={localIcon.path} fill={`#${localIcon.hex}`} />
      </svg>
    )
  }

  if (failed) {
    return (
      <span className="about-network-logo__fallback" aria-label={company}>
        {company}
      </span>
    )
  }

  return (
    <img
      src={logoSrc}
      alt={logoAlt}
      className="about-network-logo__image"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}

// The original About logo grid, unchanged except that it no longer sits in a panel.
export default function CompanyLogos() {
  return (
    <div className="about-network-grid">
      {networkDestinations.map((item, index) => (
        <Reveal
          key={`${item.company}-${index}`}
          className={`about-network-logo about-network-logo--${(index % 5) + 1}`}
          delay={index * 0.03}
        >
          <div className="about-network-logo__tooltip" role="tooltip">{item.company}</div>
          <CompanyLogo company={item.company} logoSrc={item.logoSrc} logoAlt={item.logoAlt} />
        </Reveal>
      ))}
    </div>
  )
}
