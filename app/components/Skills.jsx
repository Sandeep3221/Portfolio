import { Fragment } from 'react'
import { skillGroups } from '../data/portfolio'
import TechIcon from './TechIcon'

// Lets JavaScript/TypeScript break after the slash and nowhere else.
const Name = ({ children }) =>
  children.split('/').map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <>/<wbr /></>}
      {part}
    </Fragment>
  ))

export default function Skills() {
  return (
    <section id="skills" className="skills wrap">
      <h2>What I work with</h2>
      <div className="tray">
        {skillGroups.map((g) => (
          <div key={g.title} className="tray-row">
            <h3>{g.title}</h3>
            <ul>
              {g.skills.map((s) => (
                <li key={s.name}>
                  <span style={{ color: s.color }}>
                    <TechIcon name={s.icon} />
                  </span>
                  <span>
                    <Name>{s.name}</Name>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
