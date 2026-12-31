import { projects, sections } from '../data/portfolio'
import { createBalancer } from './balancer'

// Requests ask for real things on this page.
const paths = [
  ...sections.filter((s) => s.id !== 'home').map((s) => `/${s.id}`),
  ...projects.map((p) => `/${p.slug}`),
]
// Alternate sections and projects so neighbours in the queue differ.
const mixed = paths.map((_, i) => paths[(i * 5) % paths.length])

// One simulation for the whole page.
export const balancer = createBalancer({ paths: mixed })

const watchers = new Map() // draw function -> time between requests
let raf = 0
let last = 0

function loop(now) {
  const dt = Math.min(now - last, 64)
  last = now
  balancer.tick(dt, watchers.size ? Math.min(...watchers.values()) : 0)
  watchers.forEach((_, draw) => draw(dt))
  // With no traffic on screen, stop as soon as the health check has caught up.
  raf = watchers.size || !balancer.settled ? requestAnimationFrame(loop) : 0
}

function wake() {
  if (raf) return
  last = performance.now()
  raf = requestAnimationFrame(loop)
}

export function watchTraffic(every, draw = () => {}) {
  watchers.set(draw, every)
  wake()
  return () => watchers.delete(draw)
}

export function toggleServer(i) {
  balancer.toggle(i)
  wake()
}
