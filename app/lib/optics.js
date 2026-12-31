// The hero's light. One fragment shader draws a beam, the load balancer that
// splits it, and three rack servers behind glass. Flat 2D: no scene, no meshes,
// no library.
import { TRAVEL_MS } from './balancer'

const MAX_PULSES = 20
const SPLIT = 0.3 // share of the trip spent before the balancer

const VS = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`

const FS = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uSize; uniform float uScale, uTime, uIn, uHealth, uRound, uFoot, uRows;
uniform vec2 uSrc, uNode;
uniform vec4 uPane[3];          // centre, half size
uniform vec3 uOn, uDead, uGlow, uFail;
uniform vec2 uHit[3];           // where the glass was struck
uniform vec4 uPulse[${MAX_PULSES}]; // position, direction
uniform float uPower[${MAX_PULSES}];
uniform int uCount;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p), hash(p + 17.7)); }

float at(vec3 v, int i){ return i == 0 ? v.x : i == 1 ? v.y : v.z; }

float ray(vec2 p, vec2 a, vec2 b, float w){
  vec2 pa = p - a, ba = b - a;
  float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0), d = length(pa - ba * t);
  return exp(-d * d / (w * w)) + 0.10 * exp(-d / (w * 7.0)) + 0.030 * exp(-d / (w * 34.0));
}

float box(vec2 p, vec2 h, float r){
  vec2 q = abs(p) - h + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Everything that shines. The second value is the pane we look through, or -1.
vec3 light(vec2 p, int pane){
  vec3 c = vec3(1.0, 0.965, 0.91) * ray(p, uSrc, uNode, 1.15) * 0.62 * smoothstep(uSrc.y, mix(uSrc.y, uNode.y, 0.85), p.y);
  for (int i = 0; i < 3; i++) {
    vec4 b = uPane[i];
    vec2 top = b.xy - vec2(0.0, b.w), low = b.xy + vec2(0.0, b.w);
    float on = at(uOn, i), glow = at(uGlow, i), dead = at(uDead, i);
    c += vec3(0.86, 0.94, 1.0) * ray(p, uNode, top, 0.95) * 0.30 * on;

    // Inside the glass: light spreading from where the ray enters.
    vec2 q = p - top;
    if (i == pane && q.y > -6.0) {
      float ang = q.x / (q.y + b.z * 0.42);
      c += vec3(1.0, 0.975, 0.94) * exp(-ang * ang / 0.16) * exp(-max(q.y, 0.0) / (b.w * 0.85)) * glow * (1.0 - dead) * 0.30;
    }
    // Under it: a soft pool of light.
    q = p - low;
    if (pane < 0 && q.y > 0.0) {
      float x = q.x / (b.z * 0.8 + q.y * 0.42);
      c += vec3(0.94, 0.97, 1.0) * exp(-x * x * 1.5) * exp(-q.y / (b.z * 1.1)) * smoothstep(0.0, 12.0, q.y + 5.0) * glow * (1.0 - dead) * 0.15;
    }
    // A request hitting broken glass scatters where it lands.
    float d = length(p - top);
    c += vec3(1.0, 0.33, 0.20) * at(uFail, i) * (exp(-d * d / 160.0) * 1.3 + 0.22 * exp(-d / 34.0));
  }
  for (int i = 0; i < ${MAX_PULSES}; i++) {
    if (i >= uCount) break;
    vec2 d = p - uPulse[i].xy, dir = uPulse[i].zw;
    float along = dot(d, dir), across = dot(d, vec2(-dir.y, dir.x));
    float l = along > 0.0 ? 5.0 : 34.0;
    c += vec3(1.0, 0.97, 0.93) * uPower[i] * exp(-across * across / 5.5 - along * along / (l * l)) * 1.5;
    c += vec3(0.75, 0.86, 1.0) * uPower[i] * 0.10 * exp(-dot(d, d) / 900.0);
  }
  // The balancer: a bead of light, ringed by the wait for the next health check.
  vec2 n = p - uNode; float r = length(n);
  c += vec3(1.0, 0.97, 0.93) * (exp(-r * r / 42.0) * 1.15 + 0.16 * exp(-r / 30.0));
  float ring = exp(-pow(r - 21.0, 2.0) / 0.9);
  float turn = fract(atan(n.x, -n.y) / 6.2831853 + 1.0);
  c += vec3(0.9, 0.95, 1.0) * ring * (0.16 + 0.75 * smoothstep(0.004, 0.0, turn - uHealth));
  return c;
}

// Cracks: cells laid out in rings and spokes around the point of impact.
vec3 shards(vec2 p, vec2 hit){
  vec2 d = p - hit; float r = length(d) + 1.0;
  vec2 q = vec2(atan(d.y, d.x) * 1.9, log(r) * 1.75), g = floor(q), f = fract(q);
  float a = 9.0, b = 9.0; vec2 id = vec2(0.0), near = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y)), cell = g + o;
    vec2 key = vec2(mod(cell.x + 6.0, 12.0), cell.y);
    vec2 v = o + 0.12 + 0.76 * hash2(key + floor(hit)) - f; float l = dot(v, v);
    if (l < a) { b = a; a = l; id = key; near = v; } else if (l < b) b = l;
  }
  return vec3((sqrt(b) - sqrt(a)) * r * 0.55, hash2(id + 3.1));
}

// A rack of server units: steel faces, drive bays, vents and status lights.
// Returns the face colour and how solid it is. Lamps come back separately.
vec4 rack(vec2 d, vec2 h, float seed, float alive, float busy, out vec3 lit){
  lit = vec3(0.0);
  float pad = clamp(h.x * 0.15, 9.0, 18.0), top = -h.y + pad, tall = 2.0 * h.y - pad - uFoot;
  float unit = tall / uRows, row = floor((d.y - top) / unit);
  if (row < 0.0 || row >= uRows) return vec4(0.0);
  vec2 c = vec2(d.x, (fract((d.y - top) / unit) - 0.5) * unit), hs = vec2(h.x - pad, unit * 0.5 - 1.8);
  float sd = box(c, hs, 3.5), solid = 1.0 - smoothstep(-0.5, 0.5, sd);
  if (solid <= 0.0) return vec4(0.0);
  vec3 m = mix(vec3(0.150, 0.157, 0.170), vec3(0.066, 0.070, 0.078), smoothstep(-1.0, 1.0, c.y / hs.y));
  m += 0.26 * exp(-pow(sd + 0.9, 2.0) / 0.6) * smoothstep(0.0, -hs.y, c.y);

  float x0 = -hs.x + 23.0, x1 = hs.x - 7.0, y1 = hs.y - 4.0;
  if (c.x > x0 && c.x < x1 && abs(c.y) < y1) {
    if (mod(row, 2.0) < 0.5) {
      // Drive bays
      float n = floor((x1 - x0) / 22.0 + 0.5), wide = (x1 - x0) / n, bay = floor((c.x - x0) / wide);
      vec2 e = vec2((fract((c.x - x0) / wide) - 0.5) * wide, c.y);
      float b = box(e, vec2(wide * 0.5 - 1.3, y1), 1.6);
      m = mix(m, vec3(0.036, 0.039, 0.045), 1.0 - smoothstep(-0.6, 0.4, b));
      m += 0.085 * exp(-pow(b + 0.7, 2.0) / 0.5);
      m += 0.07 * (1.0 - smoothstep(0.4, 1.0, abs(e.y))) * step(abs(e.x), wide * 0.24);
      float l = length(e - vec2(wide * 0.5 - 4.6, -y1 + 3.6));
      float work = step(0.62, hash(vec2(row * 7.0 + bay + seed, floor(uTime * 8.0)))) * busy;
      lit += vec3(0.45, 1.0, 0.68) * alive * (0.10 + work) * (exp(-l * l / 1.1) + 0.05 * exp(-l / 2.6));
    } else {
      // Vents
      vec2 g = c / 4.2; g.x += 0.5 * mod(floor(g.y), 2.0);
      m *= 1.0 - 0.80 * (1.0 - smoothstep(0.26, 0.36, length(fract(g) - 0.5)));
    }
  }
  // Power and activity lights on the left.
  float on = length(c - vec2(-hs.x + 8.0, 0.0)), act = length(c - vec2(-hs.x + 15.0, 0.0));
  vec3 power = mix(vec3(1.0, 0.24, 0.16), vec3(0.36, 1.0, 0.60), alive);
  lit += power * 0.95 * (exp(-on * on / 1.9) + 0.09 * exp(-on / 3.4));
  float blink = step(0.4, hash(vec2(row + seed * 3.0, floor(uTime * 11.0)))) * min(busy * 1.6, 1.0);
  lit += vec3(0.86, 0.93, 1.0) * alive * (0.12 + blink) * (exp(-act * act / 1.6) + 0.07 * exp(-act / 3.0));
  return vec4(m, solid);
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uScale - gl_FragCoord.y) / uScale;
  vec3 col = vec3(0.0);
  float inside = 0.0;

  for (int i = 0; i < 3; i++) {
    vec4 b = uPane[i];
    vec2 d = p - b.xy;
    float sd = box(d, b.zw, uRound);
    if (sd > 1.2) continue;
    float dead = at(uDead, i), glow = at(uGlow, i), on = at(uOn, i);
    vec2 n = normalize(vec2(box(d + vec2(0.6, 0.0), b.zw, uRound) - box(d - vec2(0.6, 0.0), b.zw, uRound),
                            box(d + vec2(0.0, 0.6), b.zw, uRound) - box(d - vec2(0.0, 0.6), b.zw, uRound)) + 1e-5);
    // Thick rounded edges bend what is behind them. The middle is nearly flat.
    float bevel = smoothstep(-30.0, 0.0, sd);
    vec2 bend = -n * bevel * bevel * 44.0;
    float crack = 0.0, bright = 0.0;
    if (dead > 0.001) {
      vec3 s = shards(p, uHit[i]);
      float reach = smoothstep(0.0, 26.0, dead * length(b.zw) * 2.6 - length(p - uHit[i]));
      crack = (1.0 - smoothstep(0.0, 1.5, s.x)) * reach;
      bright = (s.y - 0.5) * reach;
      bend += (s.yz - 0.5) * 34.0 * reach;
    }
    vec3 seen = light(p + bend, i);

    float up = clamp(0.5 - 0.5 * d.y / b.w, 0.0, 1.0);
    vec3 body = mix(vec3(0.024, 0.026, 0.030), vec3(0.052, 0.057, 0.066), up * up);
    vec3 lamps;
    vec4 steel = rack(d + bend * 0.6, b.zw, float(i) * 11.0, 1.0 - step(0.5, dead), clamp(glow * 0.9, 0.0, 1.0), lamps);
    float fall = 0.55 + 1.25 * exp(-length((p - vec2(b.x, b.y - b.w)) / vec2(b.z * 1.5, b.w)) * 1.5) * (0.45 + glow);
    body = mix(body, steel.rgb * mix(fall, 0.42, dead), steel.a);
    body += vec3(0.050, 0.058, 0.070) * bright * dead;
    vec3 g = body + seen * mix(0.75, 0.45, dead) + lamps;

    // Edges catch the light coming from the balancer.
    vec2 toLight = normalize(uNode - p);
    float face = pow(clamp(dot(n, toLight) * 0.5 + 0.5, 0.0, 1.0), 2.2);
    float rim = exp(-pow(sd + 0.9, 2.0) / 0.75), inner = exp(-pow(sd + 9.0, 2.0) / 9.0);
    g += vec3(0.93, 0.965, 1.0) * rim * (0.16 + 0.95 * face * (0.55 + 0.45 * on) + 0.5 * glow * (1.0 - face)) * (1.0 - 0.45 * dead);
    g += vec3(0.93, 0.965, 1.0) * inner * 0.055 * (0.4 + face + glow);
    g += vec3(0.80, 0.88, 1.0) * crack * (0.20 + 0.42 * face + 0.5 * at(uFail, i));

    float m = 1.0 - smoothstep(-0.6, 0.6, sd);
    col = mix(col, g, m);
    inside = max(inside, m);
  }
  if (inside < 0.999) col = mix(light(p, -1), col, inside);

  col *= uIn * mix(smoothstep(0.0, 70.0, uSize.y - p.y), 1.0, inside);
  col = 1.0 - exp(-col * 1.35);
  col = pow(col, vec3(0.80));
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
  float a = clamp(max(col.r, max(col.g, col.b)) + inside * 0.9, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
}`

export function createOptics({ canvas, measure, balancer, reduced, onLost }) {
  const gl = canvas.getContext('webgl', {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false,
    powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null
  gl.getExtension('OES_standard_derivatives')

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    gl.attachShader(program, s)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const logs = gl.getAttachedShaders(program).map((s) => gl.getShaderInfoLog(s)).join('\n')
    throw new Error(`Hero shader failed: ${gl.getProgramInfoLog(program)} ${logs}`)
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
  const U = (name) => gl.getUniformLocation(program, name)
  const u = Object.fromEntries(
    ['uSize', 'uScale', 'uTime', 'uIn', 'uHealth', 'uRound', 'uFoot', 'uRows', 'uSrc', 'uNode', 'uPane', 'uOn', 'uDead', 'uGlow', 'uFail', 'uHit', 'uPulse', 'uPower', 'uCount'].map((k) => [k, U(k)])
  )

  let view = null
  let quality = 1
  let intro = reduced ? 1 : 0
  let time = 0
  const on = [1, 1, 1], dead = [0, 0, 0], glow = [0.25, 0.25, 0.25], fail = [0, 0, 0]
  const hit = new Float32Array(6)
  const pulses = new Float32Array(MAX_PULSES * 4), power = new Float32Array(MAX_PULSES)

  function layout() {
    view = measure()
    const small = view.width < 900
    const scale = Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.5) * quality
    canvas.style.height = `${view.height}px`
    canvas.width = Math.round(view.width * scale)
    canvas.height = Math.round(view.height * scale)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(u.uSize, canvas.width / scale, canvas.height / scale)
    gl.uniform1f(u.uScale, scale)
    gl.uniform1f(u.uRound, view.round)
    const tall = view.panes[0][3] * 2 - view.foot
    gl.uniform1f(u.uFoot, view.foot)
    gl.uniform1f(u.uRows, Math.max(3, Math.round(tall / (small ? 25 : 38))))
    gl.uniform2fv(u.uSrc, view.source)
    gl.uniform2fv(u.uNode, view.node)
    gl.uniform4fv(u.uPane, view.panes.flat())
    for (let i = 0; i < 3; i++) if (!hit[i * 2]) strike(i)
  }

  // Remembers where a pane was tapped, so the cracks start there.
  function strike(i, x, y) {
    const [cx, cy, hw, hh] = view.panes[i]
    hit[i * 2] = x ?? cx + hw * (i - 1) * 0.3
    hit[i * 2 + 1] = y ?? cy - hh * 0.3
  }

  const ease = (from, to, dt, rate) => from + (to - from) * (1 - Math.exp(-dt * rate))

  function draw(dt) {
    if (!view) return
    time += dt / 1000
    if (intro < 1) intro = Math.min(1, intro + dt / 1500)
    const topology = balancer.getTopology()
    const anyone = topology.some((s) => s === 'up' || s === 'failing')
    for (let i = 0; i < 3; i++) {
      const s = topology[i]
      on[i] = ease(on[i], s === 'up' || s === 'failing' ? 1 : 0, dt, 0.006)
      dead[i] = s === 'failing' || s === 'out' ? ease(dead[i], 1, dt, 0.008) : ease(dead[i], 0, dt, 0.004)
      if (dead[i] < 0.002) dead[i] = 0
      glow[i] = ease(glow[i], s === 'up' ? 0.2 : 0, dt, 0.0026)
      fail[i] = ease(fail[i], 0, dt, 0.007)
    }

    let count = 0
    if (!reduced) {
      const [sx, sy] = view.source, [nx, ny] = view.node
      for (const r of balancer.requests) {
        if (count === MAX_PULSES) break
        const t = Math.min(1, r.age / TRAVEL_MS)
        let ax = sx, ay = sy, bx = nx, by = ny, k = t / SPLIT, p = Math.min(1, 0.3 + k)
        if (t > SPLIT) {
          if (r.server === null) continue
          const [px, py, , hh] = view.panes[r.server]
          ax = nx; ay = ny; bx = px; by = py - hh
          k = (t - SPLIT) / (1 - SPLIT)
          k *= 0.55 + 0.45 * k
          p = 1
        }
        const len = Math.hypot(bx - ax, by - ay) || 1
        pulses.set([ax + (bx - ax) * k, ay + (by - ay) * k, (bx - ax) / len, (by - ay) / len], count * 4)
        power[count++] = p
      }
    }

    gl.uniform1f(u.uTime, time)
    gl.uniform1f(u.uIn, 1 - Math.pow(1 - intro, 3))
    gl.uniform1f(u.uHealth, balancer.health)
    gl.uniform3fv(u.uOn, on)
    gl.uniform3fv(u.uDead, dead)
    gl.uniform3fv(u.uGlow, glow)
    gl.uniform3fv(u.uFail, fail)
    gl.uniform2fv(u.uHit, hit)
    gl.uniform4fv(u.uPulse, pulses)
    gl.uniform1fv(u.uPower, power)
    gl.uniform1i(u.uCount, count)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (anyone) adapt(dt)
  }

  // Too slow for this device: draw fewer pixels, never fewer frames.
  let frames = 0, sum = 0
  function adapt(dt) {
    if (dt > 60) return
    sum += dt
    if (++frames < 50) return
    if (sum / frames > 20 && quality > 0.5) {
      quality *= 0.8
      layout()
    }
    frames = sum = 0
  }

  const off = balancer.onAnswer((r) => {
    if (r.status === 200) glow[r.server] = Math.min(glow[r.server] + 0.85, 1.7)
    if (r.status === 500) fail[r.server] = 1
  })
  const lost = (e) => {
    e.preventDefault()
    onLost()
  }
  canvas.addEventListener('webglcontextlost', lost)
  layout()

  return {
    layout,
    draw,
    strike,
    get quality() {
      return quality
    },
    dispose() {
      off()
      canvas.removeEventListener('webglcontextlost', lost)
    },
  }
}
