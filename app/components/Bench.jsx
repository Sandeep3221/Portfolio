'use client'

import { useEffect, useRef } from 'react'
import { SERVERS } from '../lib/balancer'
import { balancer, toggleServer, watchTraffic } from '../lib/clock'
import { useStats, useTopology } from '../lib/useBalancer'
import { createRequests } from '../lib/requests'

const HINT = {
  up: 'Break',
  joining: 'Break',
  failing: 'Repair',
  out: 'Repair',
}

function Count({ index }) {
  const { served, failed } = useStats()
  return (
    <span className="pane-count">
      {served[index]} served
      {failed[index] > 0 && <>, {failed[index]} lost</>}
    </span>
  )
}

export function Status() {
  const topology = useTopology()
  const at = (state) => SERVERS.filter((_, i) => topology[i] === state)
  const failing = at('failing')
  const joining = at('joining')
  const out = at('out')

  let text = 'A working load balancer. Tap a server to break it.'
  if (out.length === SERVERS.length) text = 'Every server is down, so every request gets a 503. Tap one to repair it.'
  else if (failing.length) text = `${failing.join(' and ')} just broke. Its requests are lost until the next health check.`
  else if (joining.length) text = `${joining.join(' and ')} ${joining.length > 1 ? 'are' : 'is'} repaired and will rejoin at the next health check.`
  else if (out.length === 1) text = `${out[0]} is out of rotation. The other two carry its traffic.`
  else if (out.length === 2) text = `${out.join(' and ')} are out. One server is carrying everything.`
  return (
    <p className="status" role="status">
      {text}
    </p>
  )
}

export function Rush() {
  return (
    <button type="button" className="button button-glass" onClick={() => balancer.burst(100)}>
      Send 100 requests
    </button>
  )
}

const LABELS = 9 // more than ever fit on screen at once

export default function Bench() {
  const box = useRef(null)
  const canvas = useRef(null)
  const layer = useRef(null)
  const optics = useRef(null)
  const topology = useTopology()

  useEffect(() => {
    const hero = box.current.closest('.hero')
    const panes = [...box.current.querySelectorAll('.pane')]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const requests = reduced ? null : createRequests(layer.current, panes, balancer)
    let stop = null
    let gone = false
    let visible = true

    const measure = () => {
      const h = hero.getBoundingClientRect()
      const mid = (el) => {
        const r = el.getBoundingClientRect()
        return [r.left - h.left + r.width / 2, r.top - h.top + r.height / 2, r.width / 2, r.height / 2]
      }
      const [nx, ny] = mid(layer.current)
      // On phones the light ends well above the bottom of the hero, so the
      // canvas does too.
      const foot = box.current.getBoundingClientRect().bottom - h.top + 180
      return {
        width: h.width,
        height: h.width < 900 ? Math.min(h.height, foot) : h.height,
        node: [nx, ny],
        panes: panes.map(mid),
        // The servers stop where the label under them begins.
        foot: panes[0].offsetHeight - panes[0].querySelector('.pane-name').offsetTop + 9,
        round: parseFloat(getComputedStyle(panes[0]).borderTopLeftRadius),
      }
    }

    const sync = () => {
      if (visible && !stop) stop = watchTraffic(reduced ? 900 : 700, (dt) => {
        requests?.draw()
        optics.current?.draw(dt)
      })
      if (!visible && stop) {
        stop()
        stop = null
      }
    }

    const start = async () => {
      try {
        const { createOptics } = await import('../lib/optics')
        if (gone) return
        const ready = await createOptics({
          canvas: canvas.current,
          measure,
          balancer,
          reduced,
          onLost: () => {
            optics.current?.dispose()
            optics.current = null
            hero.dataset.optics = 'off'
          },
        })
        if (gone) return ready?.dispose()
        optics.current = ready
      } catch (error) {
        console.error(error)
      }
      hero.dataset.optics = optics.current ? 'on' : 'off'
      if (process.env.NODE_ENV !== 'production') window.__optics = optics.current
    }
    start()

    const el = canvas.current
    el.addEventListener('webglcontextrestored', start)
    const size = new ResizeObserver(() => {
      requests?.layout()
      optics.current?.layout()
    })
    size.observe(hero)
    size.observe(box.current)
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    seen.observe(hero)
    sync()

    return () => {
      gone = true
      stop?.()
      el.removeEventListener('webglcontextrestored', start)
      size.disconnect()
      seen.disconnect()
      optics.current?.dispose()
      optics.current = null
    }
  }, [])

  const tap = (i) => (e) => {
    // Keyboard presses have no position, so the glass picks its own spot.
    if (e.detail) {
      const h = box.current.closest('.hero').getBoundingClientRect()
      optics.current?.strike(i, e.clientX - h.left, e.clientY - h.top)
    }
    toggleServer(i)
  }

  return (
    <>
      <canvas ref={canvas} className="optics" aria-hidden="true" />
      <div ref={box} className="bench" role="group" aria-label="Load balancer servers">
        <div ref={layer} className="requests" aria-hidden="true">
          {Array.from({ length: LABELS }, (_, i) => (
            <span key={i} className="request">
              <i>GET</i> <b />
            </span>
          ))}
        </div>
        {topology.map((state, i) => (
          <button key={i} type="button" className="pane" data-state={state} aria-label={`${HINT[state]} ${SERVERS[i]}`} onClick={tap(i)}>
            <span className="pane-name">{SERVERS[i]}</span>
            <Count index={i} />
          </button>
        ))}
      </div>
    </>
  )
}
