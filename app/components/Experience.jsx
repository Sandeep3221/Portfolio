import { experiences } from '../data/portfolio'
import Glass from './Glass'

export default function Experience() {
  return (
    <section id="experience" className="experience wrap">
      <h2>Where I work</h2>
      {experiences.map((job) => (
        <Glass as="article" key={job.title} className="job">
          <header>
            <p className="job-period">{job.period}</p>
            <h3>{job.title}</h3>
            <p className="job-company">{job.company}</p>
            <p className="job-place">{job.location}</p>
          </header>
          <div>
            <p className="lead">{job.summary}</p>
            <ul className="points">
              {job.description.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </Glass>
      ))}
    </section>
  )
}
