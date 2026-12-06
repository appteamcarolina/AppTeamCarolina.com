/**
 * Missions
 *
 * Home overview: one sentence about App Team, the three things members do
 * (learn, design, develop), then the photo gallery.
 */

import { galleryImages } from '../../data/content'
import Reveal from '@/components/site/Reveal'
import SectionHeading from '@/components/site/SectionHeading'

const offers = [
  {
    icon: '/assets/icons/idea.svg',
    title: 'Learn',
    text: 'Practical foundations in iOS development, interface design, and product thinking.',
  },
  {
    icon: '/assets/icons/bezier.svg',
    title: 'Design',
    text: 'Care about clarity, usability, and polish so the work feels intentional.',
  },
  {
    icon: '/assets/icons/tools.svg',
    title: 'Develop',
    text: 'Build in teams and ship real work at the pace of a product team.',
  },
]

export default function Missions() {
  return (
    <div id="missions" className="section">
      <SectionHeading title="What We Offer." />

      <Reveal delay={0.04}>
        <p className="x-lead">
          A place to learn how good products come together, with people who care about
          doing the work well.
        </p>
      </Reveal>

      <div className="x-triad">
        {offers.map((offer, index) => (
          <Reveal key={offer.title} delay={0.06 + index * 0.06} className="x-triad__item">
            <img src={offer.icon} alt="" className="x-icon" />
            <h3 className="x-h3">{offer.title}</h3>
            <p className="x-text">{offer.text}</p>
          </Reveal>
        ))}
      </div>

      <div className="background-graphic-wave">
        <div className="gallery">
          {galleryImages.map((img, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <img src={img.src} alt={img.alt} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
