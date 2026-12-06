import { NavLink } from 'react-router-dom'
import Layout from '../../components/Layout'
import { apps, recruitment, roles } from '../../data/content'
import PageCta from '@/components/site/PageCta'
import PageHero from '@/components/site/PageHero'
import Reveal from '@/components/site/Reveal'
import SectionHeading from '@/components/site/SectionHeading'
import { LearningBackgroundPaths } from '@/components/ui/background-paths-variants'

const signUpUrl = (title: string) =>
  recruitment.open ? roles.find((role) => role.title === title)?.applyUrl : undefined

const reasons = [
  {
    title: "Learn from people who've shipped.",
    text: "Every session is led by students who've built and launched real apps. The advice is practical, earned, and grounded in actual work.",
  },
  {
    title: 'Build what your classes skip.',
    text: "Most courses never touch iOS or product design. Here you learn both, at low stakes, with real structure behind you.",
  },
  {
    title: 'Grow faster around people who care.',
    text: 'Direct feedback, high standards, and peers who want to make good work. That combination is rare, and it changes how fast you improve.',
  },
]

const tracks = [
  {
    name: 'iOS Development',
    photo: '/assets/photos/ios-lecture.jpg',
    photoAlt: 'An App Team iOS lecture',
    headline: 'Build real iPhone apps from scratch.',
    text: 'Learn Swift and SwiftUI, pull live data from APIs, and work in Xcode the way iOS developers do. You build a new app every week, not tutorials.',
    facts: [
      ['You need', 'COMP 110 or equivalent'],
      ['You leave with', 'Apps you built, running on your phone'],
    ],
    path: ['iOS Bootcamp', 'iOS Apprenticeship', 'Production team'],
    bootcamp: 'iOS Bootcamp',
  },
  {
    name: 'UI/UX Design',
    photo: '/assets/photos/academy-lecture.jpg',
    photoAlt: 'An App Team design session',
    headline: 'Design products people want to use.',
    text: 'Learn Figma, visual hierarchy, typography, wireframes, and prototypes, and build the eye for detail that separates good design from great.',
    facts: [
      ['You need', 'Curiosity. No experience required'],
      ['You leave with', 'Prototypes worth putting in a portfolio'],
    ],
    path: ['UI/UX Bootcamp', 'UI/UX Apprenticeship', 'Production team'],
    bootcamp: 'UI/UX Bootcamp',
  },
]

const steps = [
  { title: 'Sign up', text: 'No interview for bootcamps. Just curiosity and a commitment to show up.' },
  { title: 'Learn', text: "Weekly sessions with members who've done this work, plus TAs on Slack and in office hours." },
  { title: 'Build', text: 'Apply each lesson the same week. Your work gets reviewed, not just graded.' },
  { title: 'Join a team', text: 'Move into an apprenticeship, then a production team shipping apps people use.' },
]

const moments = [
  { src: '/assets/photos/team-dinner.jpg', alt: 'App Team members at dinner' },
  { src: '/assets/photos/women-in-tech.jpg', alt: 'App Team women in tech event' },
  { src: '/assets/photos/team-hike.jpg', alt: 'App Team members on a hike' },
  { src: '/assets/photos/team-social.jpg', alt: 'App Team social' },
]

export default function LearningPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="App Team Carolina"
        title="Learning Track."
        description="Most classes won't teach you to build an iPhone app, or to design one people love. Our bootcamps will, taught by students who already have."
        background={<div className="absolute inset-0"><LearningBackgroundPaths /></div>}
      />

      <div className="section">
        <SectionHeading title="Why Students Join." />
        <div className="x-triad x-reasons">
          {reasons.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className="x-reason">
              <h3 className="x-h3">{item.title}</h3>
              <p className="x-text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="section">
        <SectionHeading title="Pick Your Track." />
        <div className="x-tracks">
          {tracks.map((track, index) => {
            const url = signUpUrl(track.bootcamp)
            return (
              <Reveal key={track.name} className={index % 2 ? 'x-track x-track--flip' : 'x-track'}>
                <img className="x-track__photo" src={track.photo} alt={track.photoAlt} loading="lazy" />
                <div>
                  <p className="x-meta">{track.name}</p>
                  <h3 className="x-track__headline">{track.headline}</h3>
                  <p className="x-text">{track.text}</p>
                  <dl className="x-facts">
                    {track.facts.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ol className="x-path">
                    {track.path.map((stage) => (
                      <li key={stage}>{stage}</li>
                    ))}
                  </ol>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="button">
                      Sign up for {track.bootcamp}
                    </a>
                  ) : (
                    <p className="x-apply__closed">Sign-ups closed · {recruitment.reopens}</p>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="section">
        <SectionHeading title="How It Works." />
        <div className="x-steps">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06} className="x-step">
              <span className="x-steps__num">0{index + 1}</span>
              <h3 className="x-h3">{step.title}</h3>
              <p className="x-text">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="section">
        <SectionHeading title="More Than A Class." />
        <Reveal>
          <p className="x-lead">
            Dinners, hikes, socials, and Women in Tech events. You come for the skills and stay for the people you build with.
          </p>
        </Reveal>
        <Reveal className="x-moments">
          {moments.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
          ))}
        </Reveal>
      </div>

      <div className="section">
        <SectionHeading title="Where It Leads." />
        <Reveal>
          <p className="x-lead">
            Bootcamp grads go on to production teams. These are the apps those teams have shipped and are building now.
          </p>
        </Reveal>
        <Reveal className="x-leads">
          {apps.map((app) => (
            <NavLink key={app.name} to="/production#apps" className="x-leads__app">
              <img src={app.iconSrc} alt="" />
              <span>{app.name}</span>
            </NavLink>
          ))}
        </Reveal>
      </div>

      <PageCta
        title="Start with a bootcamp."
        description={
          recruitment.open
            ? `${recruitment.season} sign-ups are open. No interview, just show up ready to build.`
            : `${recruitment.season} sign-ups are closed. ${recruitment.reopens}`
        }
        to="/apply"
        actionLabel="See all open roles"
      />
    </Layout>
  )
}
