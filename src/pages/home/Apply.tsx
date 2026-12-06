import { NavLink } from 'react-router-dom'
import Reveal from '@/components/site/Reveal'
import { recruitment } from '@/data/content'

export default function Apply() {
  return (
    <section id="quick-apply" className="section">
      <Reveal className="x-cta">
        <h2 className="x-cta__title">
          {recruitment.open ? `${recruitment.season} applications are open.` : 'Want to join App Team?'}
        </h2>
        <p className="x-text">
          {recruitment.open
            ? 'Start in a bootcamp, or apply to a production team if you already build.'
            : `${recruitment.season} applications are closed. ${recruitment.reopens}`}
        </p>
        <div className="x-actions">
          <NavLink to="/apply" className="button">{recruitment.open ? 'Explore Open Roles' : 'See the roles'}</NavLink>
          <a href="mailto:appteamcarolina@unc.edu" className="x-link">Questions? Email us →</a>
        </div>
      </Reveal>
    </section>
  )
}
