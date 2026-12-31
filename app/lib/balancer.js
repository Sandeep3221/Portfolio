// Browser version of github.com/Sandeep3221/LoadBalancer.
// Same rules as loadbalancer.js: round robin over the healthy pool, a 500 when
// the chosen server is down, removal at the next health check, re-adding at the
// end of the pool once a down server answers again, and a 503 with an empty pool.
// Only the timing differs: health checks run every 3 seconds, not 15 minutes,
// and a crash restarts that wait.

export const SERVERS = ['Server 1', 'Server 2', 'Server 3']
export const TRAVEL_MS = 1200
export const HEALTH_MS = 3000
const BURST_EVERY_MS = 45
const LOG_SIZE = 6

export function createBalancer({ count = SERVERS.length, paths = ['/'] } = {}) {
  const alive = Array(count).fill(true)
  const served = Array(count).fill(0)
  const failed = Array(count).fill(0)
  let pool = alive.map((_, i) => i)
  let down = []
  let cursor = 0
  let requests = []
  let log = []
  let nextId = 1
  let waiting = 0
  let sinceRequest = 0
  let sinceHealth = 0

  // Two snapshots, so most of the page re-renders only when a server changes
  // and not on every request that lands.
  let topology = null
  let stats = null
  const topologyListeners = new Set()
  const statsListeners = new Set()
  const answerListeners = new Set()
  const topologyChanged = () => {
    topology = null
    topologyListeners.forEach((fn) => fn())
  }
  const statsChanged = () => {
    stats = null
    statsListeners.forEach((fn) => fn())
  }

  function getNextServer() {
    if (pool.length === 0) return null
    if (cursor >= pool.length) cursor = 0
    const server = pool[cursor]
    cursor = (cursor + 1) % pool.length
    return server
  }

  function send() {
    const id = nextId++
    const request = { id, path: paths[(id - 1) % paths.length], server: getNextServer(), age: 0, status: 0 }
    requests.push(request)
    return request
  }

  function land(r) {
    if (r.server === null) r.status = 503
    else r.status = alive[r.server] ? 200 : 500
    if (r.status === 200) served[r.server]++
    if (r.status === 500) failed[r.server]++
    log = [{ id: r.id, path: r.path, server: r.server, status: r.status }, ...log].slice(0, LOG_SIZE)
    answerListeners.forEach((fn) => fn(r))
  }

  function healthCheck() {
    const failing = pool.filter((s) => !alive[s])
    const recovered = down.filter((s) => alive[s])
    if (!failing.length && !recovered.length) return
    pool = pool.filter((s) => alive[s]).concat(recovered)
    down = down.filter((s) => !alive[s]).concat(failing)
    topologyChanged()
  }

  return {
    send,
    healthCheck,
    // `every` is the time between requests. It is 0 while nothing on screen shows
    // them; health checks go on regardless.
    tick(ms, every = 500) {
      sinceHealth += ms
      if (sinceHealth >= HEALTH_MS) {
        sinceHealth %= HEALTH_MS
        healthCheck()
      }
      if (!every) {
        requests = []
        waiting = 0
        return
      }
      sinceRequest += ms
      const gap = waiting ? BURST_EVERY_MS : every
      while (sinceRequest >= gap) {
        sinceRequest -= gap
        if (waiting) waiting--
        send()
        if (!waiting) {
          sinceRequest = Math.min(sinceRequest, every - 1)
          break
        }
      }
      let landed = false
      for (const r of requests) {
        r.age += ms
        if (!r.status && r.age >= TRAVEL_MS) {
          land(r)
          landed = true
        }
      }
      requests = requests.filter((r) => !r.status)
      if (landed) statsChanged()
    },
    burst(n) {
      waiting = Math.min(waiting + n, 300)
    },
    toggle(i) {
      alive[i] = !alive[i]
      // Start the wait over on a crash. Otherwise one that lands right before a
      // health check would be repaired before anyone saw it fail.
      if (!alive[i]) sinceHealth = 0
      topologyChanged()
    },
    isAlive: (i) => alive[i],
    get requests() {
      return requests
    },
    get health() {
      return sinceHealth / HEALTH_MS
    },
    // True once the pool matches reality, so the clock may stop.
    get settled() {
      return alive.every((ok, i) => ok === pool.includes(i))
    },
    subscribeTopology(fn) {
      topologyListeners.add(fn)
      return () => topologyListeners.delete(fn)
    },
    getTopology() {
      topology ??= alive.map((ok, i) => {
        const inPool = pool.includes(i)
        return ok ? (inPool ? 'up' : 'joining') : inPool ? 'failing' : 'out'
      })
      return topology
    },
    subscribeStats(fn) {
      statsListeners.add(fn)
      return () => statsListeners.delete(fn)
    },
    // Called with every request as its answer comes back.
    onAnswer(fn) {
      answerListeners.add(fn)
      return () => answerListeners.delete(fn)
    },
    getStats() {
      stats ??= { served: [...served], failed: [...failed], log }
      return stats
    },
  }
}
