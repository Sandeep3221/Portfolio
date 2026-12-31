import { Network, Users, Webhook } from 'lucide-react'

const drawn = { structures: Network, rest: Webhook, lead: Users }

export default function TechIcon({ name }) {
  const Icon = drawn[name]
  if (Icon) return <Icon className="tech-icon" strokeWidth={1.6} aria-hidden="true" />
  return (
    <svg className="tech-icon" fill="currentColor" aria-hidden="true">
      <use href={`/tech.svg#${name}`} />
    </svg>
  )
}
