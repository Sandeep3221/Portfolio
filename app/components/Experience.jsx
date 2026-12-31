import { experiences } from '../data/portfolio'
import Glass from './Glass'

export default function Experience() {
  return (
    <section id="experience" className="experience wrap">
      <h2>Where I work</h2>
      <div className="jobs">
        {experiences.map((job) => (
          <Glass as="article" key={job.company} className="job">
            <header>
              <span className="job-logo">
                <img src={job.logo} alt="" width={64} height={64} loading="lazy" decoding="async" />
              </span>
              <div>
                <h3>{job.company}</h3>
                <p>{job.place}</p>
              </div>
            </header>
            <ol className="roles">
              {job.roles.map((role) => (
                <li key={role.title}>
                  <div className="role-head">
                    <h4>{role.title}</h4>
                    <p>
                      <span>{role.period}</span>
                      <span>{role.type}</span>
                    </p>
                  </div>
                  <ul className="points">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Glass>
        ))}
      </div>
    </section>
  )
}
