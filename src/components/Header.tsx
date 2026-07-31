import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigation } from '../data/site'
import { BrandMark } from './BrandMark'
import { ButtonLink } from './ui'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }

      if (event.key === 'Tab' && mobileNavRef.current) {
        const focusable = Array.from(
          mobileNavRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <BrandMark />

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        <ButtonLink className="nav-cta" href="#book" size="sm">Book now</ButtonLink>
      </nav>

      <button
        ref={menuButtonRef}
        className="menu-button"
        type="button"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="hamburger" aria-hidden="true">
          <motion.i animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }} transition={{ duration: reduceMotion ? 0 : .25 }} />
          <motion.i animate={{ opacity: isOpen ? 0 : 1, x: isOpen ? 8 : 0 }} transition={{ duration: reduceMotion ? 0 : .2 }} />
          <motion.i animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }} transition={{ duration: reduceMotion ? 0 : .25 }} />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              className="nav-backdrop"
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : .2 }}
              onClick={closeMenu}
            />
            <motion.nav
              ref={mobileNavRef}
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: '100%' }}
              transition={{ duration: reduceMotion ? 0 : .38, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>Navigate</p>
              {navigation.map((item, index) => (
                <motion.a
                  ref={index === 0 ? firstLinkRef : undefined}
                  key={item.href}
                  href={item.href}
                  initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : .08 + index * .035 }}
                  onClick={closeMenu}
                >
                  <span>0{index + 1}</span>{item.label}
                </motion.a>
              ))}
              <ButtonLink className="mobile-book-button" href="#book" size="lg" onClick={closeMenu}>Book now</ButtonLink>
              <a className="mobile-phone" href="tel:+919876543210"><Phone aria-hidden="true" />+91 98765 43210</a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
