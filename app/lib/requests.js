import { TRAVEL_MS } from './balancer'

// The labels that drop into the servers. Each one is a request the balancer is
// really handling. When a rush comes, a lane shows a new label only once there is
// room above the last one; every request still counts.
const ROOM = 8

export function createRequests(layer, panes, balancer) {
  const idle = [...layer.children]
  const shown = new Map() // request -> its label, or null when it goes unseen
  const lanes = [] // the newest label over each server
  let height = 0
  let tall = 0
  let centres = []

  function layout() {
    const left = layer.getBoundingClientRect().left
    height = layer.offsetHeight
    tall = layer.firstElementChild.offsetHeight
    centres = panes.map((p) => {
      const r = p.getBoundingClientRect()
      return r.left - left + r.width / 2
    })
  }

  function hide(label) {
    label.el.style.opacity = 0
    idle.push(label.el)
    if (lanes[label.lane] === label) lanes[label.lane] = null
  }

  function show(r) {
    const lane = r.server ?? 1 // with every server down, requests stop in the middle
    if (!idle.length || (lanes[lane] && lanes[lane].y < tall + ROOM)) return null
    const el = idle.pop()
    el.lastElementChild.textContent = r.path
    el.dataset.lost = r.server === null
    return (lanes[lane] = { el, lane, y: 0 })
  }

  function draw() {
    shown.forEach((label, r) => {
      if (balancer.requests.includes(r)) return
      if (label) hide(label)
      shown.delete(r)
    })
    for (const r of balancer.requests) {
      if (!shown.has(r)) shown.set(r, show(r))
      const label = shown.get(r)
      if (!label) continue
      const t = Math.min(1, r.age / TRAVEL_MS)
      const lost = r.server === null || !balancer.isAlive(r.server)
      let y = height * t * (0.45 + 0.55 * t)
      let seen = Math.min(1, t / 0.14)
      if (lost) {
        // Nothing to go into: it stops at the glass and fades.
        y = Math.min(y, height - tall - 4)
        seen = Math.min(seen, (1 - t) / 0.18)
        if (t > 0.45) label.el.dataset.lost = true
      }
      label.y = y
      label.el.style.opacity = seen.toFixed(2)
      label.el.style.transform = `translate3d(${centres[label.lane].toFixed(1)}px, ${y.toFixed(1)}px, 0) translateX(-50%)`
    }
  }

  layout()
  return { layout, draw }
}
