import Layout from '../../components/Layout'
import { apps, productionTeams, productionTracks, roles, recruitment } from '../../data/content'
import PageCta from '@/components/site/PageCta'
import PageHero from '@/components/site/PageHero'
import Reveal from '@/components/site/Reveal'
import SectionHeading from '@/components/site/SectionHeading'
import { ProductionBackgroundPaths } from '@/components/ui/background-paths-variants'

const appStatus: Record<string, string> = {
  Luminary: 'iPhone · On the App Store',
  Centible: 'iPhone · On the App Store',
  Bubbly: 'iPad · On the App Store',
  Porch: 'iPhone · In development',
  Cupboard: 'iPhone · In development',
}

// Who each app serves, in one line.
const servesWho: Record<string, string> = {
  Bubbly: 'Kids and teens with Cortical Visual Impairment',
  Porch: 'Neighbors finding local events and resources',
  Cupboard: 'UNC students using the Carolina Cupboard food pantry',
  Luminary: 'People getting around campus with mobility limitations',
  Centible: 'College students learning to manage money',
}

const roleDetails = [
  {
    title: 'iOS Developer',
    role: 'iOS Developer',
    does: 'Write the Swift and SwiftUI that people actually tap on.',
    app: 'Luminary',
    example: 'Accessible routes across campus and a live feed of reported barriers.',
  },
  {
    title: 'UI/UX Designer',
    role: 'UI/UX Designer',
    does: "Decide how the app looks, feels, and works for people who aren't you.",
    app: 'Bubbly',
    example: 'Games designed so kids with Cortical Visual Impairment can see and play them.',
  },
  {
    title: 'Product Manager',
    role: 'Product Manager',
    does: 'Find the real problem, then decide what ships first and what waits.',
    app: 'Cupboard',
    example: 'Helping UNC students reach the Carolina Cupboard food pantry and schedule pickups.',
  },
  {
    title: 'Product Marketing',
    role: 'Product Marketing Manager',
    does: "Get the app to the people it's for, and make them want to use it.",
    app: 'Porch',
    example: 'Getting neighbors to discover local events and resources around them.',
  },
  {
    title: 'Backend Developer',
    role: 'Backend Developer',
    does: 'Build the systems the app runs on: APIs, data, and integrations.',
    app: 'Centible',
    example: "Syncing with students' banks and sorting every transaction into categories.",
  },
]

const teamFor = (appName: string) =>
  productionTeams.find((team) => team.apps.some((app) => app.name === appName))

export default function ProductionPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="App Team Carolina"
        title="Production Track."
        description="Production teams take an app from an idea to the App Store, built for real clients and used by real people."
        background={<div className="absolute inset-0"><ProductionBackgroundPaths /></div>}
      />

      <div className="section">
        <SectionHeading title="Who You Build For." />
        <div className="x-split">
          {productionTracks.map((track, index) => {
            const type = track.title === 'Client Teams' ? 'Client' : 'Startup'
            const built = apps.filter((app) => teamFor(app.name)?.type === type)
            return (
              <Reveal key={track.title} delay={index * 0.06} className="x-split__item">
                <h3 className="x-h3 x-h3--lg">{track.title}</h3>
                <p className="x-text">
                  {type === 'Client'
                    ? 'Partner with an organization and build what its community needs.'
                    : 'Start from your own idea and build something original.'}
                </p>
                <ul className="x-serves">
                  {built.map((app) => (
                    <li key={app.name}>
                      <img src={app.iconSrc} alt="" />
                      <div>
                        <strong>{app.name}</strong>
                        <span>{servesWho[app.name]}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="section">
        <SectionHeading title="What You'll Own." />
        <Reveal>
          <p className="x-lead">Every team has five roles, and every one of them ships. Here is what that looks like on apps we&apos;ve built.</p>
        </Reveal>
        <div className="x-own">
          {roleDetails.map((item, index) => {
            const url = recruitment.open ? roles.find((role) => role.title === item.role)?.applyUrl : undefined
            const exampleApp = apps.find((app) => app.name === item.app)
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="x-own__row">
                  <h3 className="x-h3">{item.title}</h3>
                  <div>
                    <p className="x-own__does">{item.does}</p>
                    {exampleApp ? (
                      <p className="x-own__example">
                        <img src={exampleApp.iconSrc} alt="" />
                        <span><strong>{exampleApp.name}:</strong> {item.example}</span>
                      </p>
                    ) : null}
                  </div>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="x-link">Apply →</a>
                  ) : <span />}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="section x-anchor" id="apps">
        <SectionHeading title="What We've Built." />
        <div className="x-apps">
          {apps.map((app, index) => {
            const team = teamFor(app.name)
            return (
              <Reveal key={app.name} className={index % 2 ? 'x-app x-app--flip' : 'x-app'}>
                <img className="x-app__cover" src={app.coverSrc} alt={app.coverAlt} loading="lazy" />
                <div>
                  <div className="x-app__title">
                    <img src={app.iconSrc} alt="" className="x-app__icon" />
                    <div>
                      <h3 className="x-h3 x-h3--lg">{app.name}</h3>
                      <p className="x-meta">{appStatus[app.name]} · {app.started}</p>
                    </div>
                  </div>
                  <p className="x-text">{app.description}</p>
                  {team ? (
                    <p className="x-meta x-app__team">
                      {team.name} · led by {team.leads.map((lead) => lead.name).join(' and ')}
                    </p>
                  ) : null}
                  {app.link ? (
                    <a
                      href={app.link}
                      target={app.link.startsWith('http') ? '_blank' : undefined}
                      rel={app.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="x-link"
                    >
                      {app.linkLabel} →
                    </a>
                  ) : null}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <PageCta
        title="Ready to build?"
        description={
          recruitment.open
            ? `Production roles are open for ${recruitment.season}.`
            : `${recruitment.season} applications are closed. ${recruitment.reopens}`
        }
        to="/apply"
        actionLabel={recruitment.open ? 'Explore Open Roles' : 'See the roles'}
      />
    </Layout>
  )
}
