'use client'

import { useEffect, useRef } from 'react'

// Every soft light on the page is a tiny canvas that the GPU stretches. Drawn as
// CSS gradients they would each be a full-resolution layer, and phones stutter
// the first time one of those scrolls into view.
const SPOTS = {
  sheen: [[0, '255 250 242', 0.95], [0.42, '190 212 255', 0.32], [1, '190 212 255', 0]],
  warm: [[0, '255 196 140', 0.13], [0.48, '255 170 130', 0.05], [1, '255 170 130', 0]],
  cool: [[0, '140 180 255', 0.15], [0.5, '130 160 255', 0.05], [1, '130 160 255', 0]],
}

function paintSpots() {
  document.querySelectorAll('canvas[data-spot]').forEach((c) => {
    const ctx = c.getContext('2d')
    if (!ctx) return // some privacy settings block canvas; the page works without
    const r = c.width / 2
    const g = ctx.createRadialGradient(r, r, 0, r, r, r)
    SPOTS[c.dataset.spot].forEach(([at, rgb, a]) => g.addColorStop(at, `rgb(${rgb} / ${a})`))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, c.width, c.height)
  })
}

// Moves the light on every visible pane of glass. With a mouse the light is the
// pointer. On touch screens it hangs in the upper part of the screen, so it
// slides across each pane as the page scrolls.
export default function Light() {
  const warm = useRef(null)
  const cool = useRef(null)

  useEffect(() => {
    paintSpots()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const visible = new Map()
    let x = window.innerWidth * 0.62
    let y = window.innerHeight * 0.3
    let tx = x, ty = y
    let raf = 0

    const measure = () => {
      visible.forEach((v, el) => {
        const r = el.getBoundingClientRect()
        v.left = r.left
        v.top = r.top + window.scrollY
      })
    }
    const paint = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      const scroll = window.scrollY
      visible.forEach((v) => {
        v.sheen.style.transform = `translate3d(${(x - v.left).toFixed(1)}px, ${(y + scroll - v.top).toFixed(1)}px, 0)`
      })
      const page = scroll / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      warm.current.style.transform = `translate3d(${(-30 + page * 70).toFixed(2)}vw, ${(10 - Math.sin(page * 6.28) * 22).toFixed(2)}vh, 0)`
      cool.current.style.transform = `translate3d(${(45 - page * 65).toFixed(2)}vw, ${(38 + Math.sin(page * 6.28 + 1) * 26).toFixed(2)}vh, 0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(paint) : 0
    }
    const wake = () => {
      raf ||= requestAnimationFrame(paint)
    }

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target, { sheen: e.target.querySelector(':scope > .sheen'), left: 0, top: 0 })
          else visible.delete(e.target)
        }
        measure()
        wake()
      },
      { rootMargin: '120px' }
    )
    document.querySelectorAll('.glass').forEach((el) => seen.observe(el))

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      wake()
    }
    const onResize = () => {
      if (!mouse) {
        tx = window.innerWidth * 0.62
        ty = window.innerHeight * 0.3
      }
      measure()
      wake()
    }
    const size = new ResizeObserver(onResize)
    size.observe(document.body)
    window.addEventListener('scroll', wake, { passive: true })
    if (mouse) window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      seen.disconnect()
      size.disconnect()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={warm} className="ambient-warm" width={96} height={96} data-spot="warm" />
      <canvas ref={cool} className="ambient-cool" width={96} height={96} data-spot="cool" />
      <i className="ambient-grain" />
    </div>
  )
}
