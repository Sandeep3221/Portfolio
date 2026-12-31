'use client'

import { useEffect, useRef, useState } from 'react'
import { sections } from '../data/portfolio'

export default function Navigation({ children }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const button = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -55% 0px' }
    )
    sections.forEach((s) => seen.observe(document.getElementById(s.id)))
    return () => seen.disconnect()
  }, [])

  // The lit part of the glass slides to the current section.
  useEffect(() => {
    const place = () => {
      const link = bar.current.querySelector(`a[href="#${active}"]`)
      if (!link) return
      bar.current.style.setProperty('--at', `${link.offsetLeft}px`)
      bar.current.style.setProperty('--wide', `${link.offsetWidth}px`)
    }
    place()
    document.fonts.ready.then(place)
  }, [active])

  useEffect(() => {
    if (!open) return
    const main = document.querySelector('main')
    main.inert = true
    document.documentElement.style.overflow = 'hidden'
    menu.current.querySelector('a').focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    const wide = window.matchMedia('(min-width: 900px)')
    const close = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      main.inert = false
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <>
      <header className="top">
        <a className="top-home frost" href="#home" aria-label="Go to top">SA</a>
        <nav ref={bar} className="top-links frost" aria-label="Main navigation">
          <span className="top-here" aria-hidden="true" />
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
              {s.name}
            </a>
          ))}
        </nav>
        <button ref={button} type="button" className="top-menu frost" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      <div ref={menu} id="menu" className="menu" data-open={open} {...(!open && { inert: '' })}>
        <nav aria-label="Menu">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} style={{ '--i': i }} aria-current={active === s.id ? 'true' : undefined} onClick={() => setOpen(false)}>
              {s.name}
            </a>
          ))}
        </nav>
        {children}
      </div>
    </>
  )
}
