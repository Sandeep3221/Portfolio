import { Code2, PencilRuler, Rocket, Server, ShieldCheck, Users } from 'lucide-react'
import { about, experiences } from '../data/portfolio'
import Glass from './Glass'

const icons = [PencilRuler, Code2, ShieldCheck, Rocket, Server]

export default function About() {
  const [first, ...rest] = about.journey
  return (
    <section id="about" className="about wrap">
      <h2>{about.title}</h2>

      <div className="journey">
        <h3>My Journey</h3>
        <div>
          <p className="lead">{first}</p>
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <Glass as="dl" className="stats">
        <div className="stat-cgpa">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="54" />
            {/* The ring is filled to the score out of ten. */}
            <circle cx="60" cy="60" r="54" pathLength="10" strokeDasharray={`${about.stats.cgpa} 10`} />
          </svg>
          <dt>CGPA</dt>
          <dd>{about.stats.cgpa}</dd>
        </div>
        <div>
          <span className="stat-slots" aria-hidden="true">
            {Array.from({ length: about.stats.projects }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <dt>Projects</dt>
          <dd>{about.stats.projects}</dd>
        </div>
        <div>
          <span className="stat-logos" aria-hidden="true">
            {experiences.map((e) => (
              <img key={e.company} src={e.logo} alt="" width={30} height={30} />
            ))}
          </span>
          <dt>Companies</dt>
          <dd>{experiences.length}</dd>
        </div>
        <div>
          <span className="stat-icon" aria-hidden="true">
            <Users size={24} strokeWidth={1.6} />
          </span>
          <dt>Leadership roles</dt>
          <dd>{about.stats.leadership}</dd>
        </div>
      </Glass>

      <div className="pipeline">
        <h3>{about.pipeline.title}</h3>
        <Glass as="ol">
          {about.pipeline.stages.map((stage, i) => {
            const Icon = icons[i]
            return (
              <li key={stage.title}>
                <span className="stage-icon">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h4>{stage.title}</h4>
                  <ul>
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </Glass>
      </div>
    </section>
  )
}
