import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { links, profile } from '../data/portfolio'
import Bench, { Rush, Status } from './Bench'

export const social = [
  { icon: Github, label: 'GitHub', href: links.github, target: '_blank', rel: 'noopener noreferrer' },
  { icon: Linkedin, label: 'LinkedIn', href: links.linkedin, target: '_blank', rel: 'noopener noreferrer' },
  { icon: Mail, label: 'Email', href: `mailto:${links.email}` },
  { icon: Download, label: 'Resume', href: profile.resume.href, download: profile.resume.fileName },
]

export function Social() {
  return (
    <ul className="social">
      {social.map(({ icon: Icon, label, ...link }) => (
        <li key={label}>
          <a {...link}>
            <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label={`${profile.name}, ${profile.role}`}>
      <Bench />
      <div className="hero-name">
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <Social />
      </div>
      <div className="hero-more">
        <p className="hero-intro">{profile.intro}</p>
        <p className="hero-place">
          {profile.basedIn} {profile.location}
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#projects">View My Work</a>
          <a className="button button-glass" href="#contact">Get In Touch</a>
        </div>
      </div>
      <div className="hero-live">
        <Status />
        <Rush />
      </div>
    </section>
  )
}
