'use client'

import { useEffect, useRef } from 'react'
import { SERVERS } from '../lib/balancer'
import { watchTraffic } from '../lib/clock'
import { useStats, useTopology } from '../lib/useBalancer'

const RESULT = { 200: 'OK', 500: 'Failed to connect to backend', 503: 'No backend servers available' }
const STATE = { up: 'In rotation', failing: 'Not answering', out: 'Out of rotation', joining: 'Coming back' }

// The same simulation as the hero, seen from the load balancer's own log.
export default function LiveLog() {
  const box = useRef(null)
  const { log, served } = useStats()
  const topology = useTopology()

  useEffect(() => {
    let stop = null
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) stop ??= watchTraffic(700)
      else {
        stop?.()
        stop = null
      }
    })
    seen.observe(box.current)
    return () => {
      seen.disconnect()
      stop?.()
    }
  }, [])

  return (
    <div ref={box} className="log">
      <ul className="log-servers">
        {topology.map((state, i) => (
          <li key={i} data-state={state}>
            <span>{SERVERS[i]}</span>
            <b>{served[i]}</b>
            <span>{STATE[state]}</span>
          </li>
        ))}
      </ul>
      <ol aria-label="Latest requests">
        {Array.from({ length: 5 }, (_, i) => log[i]).map((r, i) => (
          <li key={r?.id ?? `empty-${i}`} data-bad={r ? r.status !== 200 : undefined}>
            {r && (
              <>
                <span>{r.path}</span>
                <span>{r.server === null ? 'No server' : SERVERS[r.server]}</span>
                <span>
                  {r.status} {RESULT[r.status]}
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
