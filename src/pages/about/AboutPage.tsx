import { NavLink } from 'react-router-dom'
import Layout from '../../components/Layout'
import { executives, founders, socials } from '../../data/content'
import { AboutBackgroundPaths } from '@/components/ui/background-paths-variants'
import PageHero from '@/components/site/PageHero'
import Reveal from '@/components/site/Reveal'
import SectionHeading from '@/components/site/SectionHeading'
import TestimonialSection from '@/components/ui/testimonials'
import CompanyLogos from '@/components/site/CompanyLogos'

const founderOrder = ['Max', 'Beliz', 'Sam', 'Morgan', 'Kush']

export default function AboutPage() {
  const orderedFounders = founderOrder
    .map((name) => founders.find((founder) => founder.name === name))
    .filter((founder): founder is (typeof founders)[number] => Boolean(founder))

  return (
    <Layout>
      <PageHero
        eyebrow="UNC Chapel Hill · Since 2021"
        title={<>Exceptional apps<br />start with exceptional people.</>}
        description="A student-run nonprofit at UNC Chapel Hill where students learn to design, build, and ship apps together."
        background={<AboutBackgroundPaths />}
        contentStyle={{ padding: 'calc(var(--section-v) + 52px) var(--gutter) calc(var(--section-v) - 20px)' }}
      >
        <Reveal delay={0.5} className="about-stats" y={18}>
            {[
              { value: '80+',   label: 'Members' },
              { value: '10k+',  label: 'App Store Users' },
              { value: '200+',  label: 'Alumni Network' },
            ].map((s) => (
              <div key={s.label} className="about-stat">
                <span className="about-stat-value">{s.value}</span>
                <span className="about-stat-label">{s.label}</span>
              </div>
            ))}
        </Reveal>
      </PageHero>

      <div className="section">
        <SectionHeading title="Our Story." />
        <Reveal className="x-prose">
          <p>
            App Team was founded in 2021 by five UNC students who wanted somewhere to learn
            app development by building real apps with other people.
          </p>
          <p>
            Today members start in a <NavLink to="/learning" className="x-link">bootcamp</NavLink>,
            grow through an apprenticeship, and ship apps on{' '}
            <NavLink to="/production" className="x-link">production teams</NavLink>.
          </p>
        </Reveal>
      </div>

      <TestimonialSection
        title="Why We Started."
        quote="We started App Team to give students a place to learn by building intuitive products, make real impact, and have fun doing it in a tight-knit community."
        authors={orderedFounders}
      />

      <div className="section">
        <SectionHeading title="Our Leadership." />
        <dl className="x-people">
          {executives.map((exec, index) => (
            <Reveal key={exec.title} delay={index * 0.03}>
              <dt>{exec.name}</dt>
              <dd>{exec.title}</dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <div className="section">
        <SectionHeading title="Where We Go." />
        <div className="about-network-intro">
          <p>Some of the places members have gone on to intern, work, and keep growing.</p>
        </div>
        <CompanyLogos />
      </div>

      <div className="section">
        <SectionHeading title="Get In Touch." />
        <Reveal className="x-contact">
          <a href="mailto:appteamcarolina@unc.edu" className="x-link">appteamcarolina@unc.edu</a>
          {socials.map((social) => (
            <a key={social.alt} href={social.href} target="_blank" rel="noopener noreferrer" className="x-link">
              {social.alt}
            </a>
          ))}
          <span className="x-text">Chapel Hill, NC</span>
        </Reveal>
      </div>
    </Layout>
  )
}
