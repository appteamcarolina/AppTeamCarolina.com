import Reveal from '@/components/site/Reveal'
import SectionHeading from '@/components/site/SectionHeading'
import { NavLink } from 'react-router-dom'

const pillars = [
  {
    name: 'Learning',
    icon: '/assets/icons/idea.svg',
    text: 'Where most members start. Bootcamps and apprenticeships in iOS development and UI/UX design, open to beginners.',
    href: '/learning',
  },
  {
    name: 'Production',
    icon: '/assets/icons/tools.svg',
    text: 'Cross-functional teams that design, build, and ship apps for clients and as original startups.',
    href: '/production',
  },
]

export default function Teams() {
  return (
    <div id="home-teams" className="section">
      <SectionHeading title="Our Pillars." />

      <div className="x-split">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.name} delay={0.06 + index * 0.06} className="x-split__item">
            <img src={pillar.icon} alt="" className="x-icon" />
            <h3 className="x-h3 x-h3--lg">{pillar.name}</h3>
            <p className="x-text">{pillar.text}</p>
            <NavLink to={pillar.href} className="x-link">Explore {pillar.name} →</NavLink>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
