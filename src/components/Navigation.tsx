import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'motion/react'
import { ArrowUp, Menu, X } from 'lucide-react'
import { nav } from '../data/profile'
import { Logo, Resume, Socials } from './Common'

export function Header({ archive }: { archive: boolean }) {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const close = (event: Event) => {
      if (event.type === 'resize' && window.innerWidth < 1080) return
      if (event.type === 'keydown') {
        if ((event as KeyboardEvent).key !== 'Escape') return
        trigger.current?.focus()
      }
      if (event.type === 'pointerdown' && header.current?.contains(event.target as Node)) return
      setOpen(false)
    }
    if (open)
      ['keydown', 'pointerdown', 'resize', 'hashchange'].forEach((type) =>
        window.addEventListener(type, close),
      )
    return () =>
      ['keydown', 'pointerdown', 'resize', 'hashchange'].forEach((type) =>
        window.removeEventListener(type, close),
      )
  }, [open])
  useEffect(() => {
    if (archive) {
      setActive('Projects')
      return
    }
    const sections = nav.map((n) => [n, document.getElementById(n.toLowerCase())] as const)
    function update() {
      let current = 'Home'
      for (const [n, el] of sections)
        if (el && el.getBoundingClientRect().top < Math.max(130, innerHeight * 0.28)) current = n
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3)
        current = 'Contact'
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [archive])
  const links = nav.map((n) => (
    <a
      key={n}
      aria-current={active === n ? 'location' : undefined}
      href={'#' + n.toLowerCase()}
      onClick={() => setOpen(false)}
    >
      {n}
    </a>
  ))
  return (
    <header
      ref={header}
      className="site-header"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap topbar flex items-center justify-between">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary">
          {links}
        </nav>
        <div className="flex items-center gap-4">
          <Resume small />
          <button
            ref={trigger}
            type="button"
            className="menu-button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={open ? 'mobile-nav' : undefined}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
            >
              {links}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="flex items-center gap-5">
            <Logo />
            <div>
              <strong>Jayanto Choudhury</strong>
              <p>DevOps · Cloud support · Infrastructure</p>
            </div>
          </div>
          <Socials />
        </div>
        <nav aria-label="Footer" className="flex flex-wrap">
          {nav.map((n) => (
            <a key={n} href={'#' + n.toLowerCase()}>
              {n}
            </a>
          ))}
          <a href="#/projects">All projects</a>
        </nav>
        <div className="footer-line flex justify-between items-center gap-4">
          <span>© {new Date().getFullYear()} Jayanto Choudhury</span>
          <a
            href={location.hash.startsWith('#/') ? '#/projects' : '#home'}
            className="inline-link"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
