import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/portfolio'
import Glass from './Glass'
import LiveLog from './LiveLog'

function Shot({ project }) {
  return (
    <div className="shot">
      <img
        src={`/shots/${project.shot}-1280.webp`}
        srcSet={[640, 960, 1280].map((w) => `/shots/${project.shot}-${w}.webp ${w}w`).join(', ')}
        sizes="(max-width: 899px) 80vw, 46vw"
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        alt={`${project.title} project screenshot`}
      />
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects wrap">
      <h2>Things I have built</h2>
      <div className="works">
        {projects.map((p) => (
          <Glass as="article" key={p.slug} id={p.slug} className="work">
            {p.shot ? <Shot project={p} /> : <LiveLog />}
            <div className="work-text">
              <h3>{p.title}</h3>
              <p className="work-lead">{p.lead}</p>
              <ul className="points">
                {p.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="tech" aria-label="Built with">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="work-links">
                {p.liveDemo ? (
                  <a className="button button-light" href={p.liveDemo} target="_blank" rel="noopener noreferrer">
                    Live Demo <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
                  </a>
                ) : (
                  // This one runs in the hero.
                  <a className="button button-light" href="#home">Live Demo</a>
                )}
                <a className="button button-glass" href={p.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} strokeWidth={1.75} aria-hidden="true" /> Source Code
                </a>
              </div>
            </div>
          </Glass>
        ))}
      </div>
    </section>
  )
}
