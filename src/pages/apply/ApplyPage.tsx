import { ArrowUpRight } from 'lucide-react'
import { recruitment, roles, socials } from '../../data/content'
import Layout from '../../components/Layout'
import { ApplyBackgroundPaths } from '@/components/ui/background-paths-variants'
import Reveal from '@/components/site/Reveal'
import PageHero from '@/components/site/PageHero'
import SectionHeading from '@/components/site/SectionHeading'

// One short line per role. The long descriptions live in content.ts but are too much to scan.
const summaries: Record<string, string> = {
  'iOS Bootcamp': 'Learn Swift and SwiftUI by building a real app every week.',
  'UI/UX Bootcamp': 'Learn Figma and the fundamentals of visual and interaction design.',
  'iOS Developer': 'Build one of our apps in Swift and SwiftUI and ship it to the App Store.',
  'UI/UX Designer': 'Design the flows and screens of an app real people use.',
  'Product Manager': 'Decide what gets built and keep the team pointed at the real problem.',
  'Product Marketing Manager': 'Launch the app and get it to the people it was built for.',
  'Backend Developer': 'Build the APIs and data behind our apps.',
}

const groups = [
  {
    title: 'New to this? Start with a bootcamp.',
    note: 'No interview. You learn the foundations and build something real every week.',
    label: 'Learning',
  },
  {
    title: 'Already building? Join a production team.',
    note: 'Ship a real app with designers, developers, PMs, and marketers, for a client or as a startup.',
    label: 'Production',
  },
] as const

const instagram = socials.find((social) => social.alt === 'Instagram')
const newsletter = socials.find((social) => social.alt === 'Newsletter')

export default function ApplyPage() {
  const { open, season, reopens } = recruitment

  return (
    <Layout>
      <PageHero
        eyebrow={`${season} recruitment`}
        title={open ? 'Applications are open.' : 'Applications are closed.'}
        description={
          open
            ? 'New to iOS or design? Start in a bootcamp. Already building? Apply to a production team.'
            : `${season} recruiting has wrapped up. ${reopens} Look through the roles below so you know where you fit when they do.`
        }
        background={<div className="absolute inset-0"><ApplyBackgroundPaths /></div>}
        className="apply-page-hero relative overflow-hidden"
        contentStyle={{ padding: 'calc(var(--section-v) + 56px) var(--gutter) calc(var(--section-v) - 6px)' }}
      >
        {!open ? (
          <Reveal delay={0.4} className="x-actions" y={12}>
            {newsletter ? (
              <a href={newsletter.href} target="_blank" rel="noopener noreferrer" className="button">
                Get notified when we reopen
              </a>
            ) : null}
            {instagram ? (
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="x-link">
                Follow us on Instagram →
              </a>
            ) : null}
          </Reveal>
        ) : null}
      </PageHero>

      {groups.map((group) => (
        <div className="section" key={group.label}>
          <SectionHeading title={group.title} />
          <Reveal>
            <p className="x-lead">{group.note}</p>
          </Reveal>
          <div className="x-apply">
            {roles
              .filter((role) => role.label === group.label)
              .map((role, index) => (
                <Reveal key={role.title} delay={index * 0.04} className="x-apply__row">
                  <h3 className="x-h3">{role.title}</h3>
                  <div>
                    <p className="x-apply__summary">{summaries[role.title] ?? role.description}</p>
                    <p className="x-apply__needs">You need: {role.requirements[0]}</p>
                  </div>
                  {open ? (
                    <a href={role.applyUrl} target="_blank" rel="noopener noreferrer" className="x-link">
                      Apply <ArrowUpRight className="inline h-4 w-4" />
                    </a>
                  ) : (
                    <span className="x-apply__closed">Closed</span>
                  )}
                </Reveal>
              ))}
          </div>
        </div>
      ))}

      <div className="section">
        <Reveal className="x-cta">
          <p className="x-text">
            Not sure which one fits? Email us at{' '}
            <a href="mailto:appteamcarolina@unc.edu" className="x-link">appteamcarolina@unc.edu</a>
          </p>
        </Reveal>
      </div>
    </Layout>
  )
}
