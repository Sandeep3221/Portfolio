import { ArrowLeftRight, Infinity as Loop, Network, Server, Users, Webhook } from 'lucide-react'

const drawn = { structures: Network, rest: Webhook, lead: Users, vps: Server, cicd: Loop, socket: ArrowLeftRight }

export default function TechIcon({ name }) {
  const Icon = drawn[name]
  if (Icon) return <Icon className="tech-icon" strokeWidth={1.6} aria-hidden="true" />
  return (
    <svg className="tech-icon" fill="currentColor" aria-hidden="true">
      <use href={`/tech.svg#${name}`} />
    </svg>
  )
}
