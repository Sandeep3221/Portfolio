import { about } from '../data/portfolio'
import Glass from './Glass'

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
        {about.stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </Glass>

      <div className="strengths">
        <h3>What I am good at</h3>
        <ul>
          {about.strengths.map((s) => (
            <li key={s.title}>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
