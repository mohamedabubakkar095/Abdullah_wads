import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Couple', href: '#couple' },
  { label: 'Duas', href: '#duas' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Nikah', href: '#nikah' },
  { label: 'Reception', href: '#reception' },
  { label: 'Share', href: '#share' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-navy border-b border-gold/25 py-3 shadow-lg'
          : 'bg-gradient-to-b from-navy-deep/85 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-gold-light hover:text-gold-pale transition-colors"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-navy-rich font-serif text-sm font-semibold tracking-wider text-gold-light">
            M&amp;S
          </span>
          <span className="hidden sm:inline font-serif text-base tracking-wide text-ivory">
            {weddingData.couple.groom.name}{' '}
            <span className="text-gold">&amp;</span>{' '}
            {weddingData.couple.bride.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] text-ivory/80 hover:text-gold-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-navy-rich/80 text-gold-light md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile Navigation"
            className="md:hidden glass-navy border-b border-gold/25 px-6 pb-6 pt-3"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-2.5 text-sm uppercase tracking-[0.16em] text-ivory/90 hover:bg-gold/10 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

