import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/resume'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [active, setActive] = useState('about')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id))
      const scrollPos = window.scrollY + 220
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i]
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_LINKS[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <motion.a
          href="#top"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-surface flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:border-mint-400/40"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-mint-400 to-amber-400 font-mono text-[11px] font-bold text-obsidian-950">
            AK
          </span>
          <span className="font-display tracking-tight hidden sm:inline">
            {PROFILE.firstName}
            <span className="text-mint-400">.</span>
          </span>
        </motion.a>

        {/* Desktop floating pill nav */}
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className={`hidden md:flex items-center gap-1 rounded-full p-1.5 transition-all duration-300 ${
            scrolled
              ? 'glass-surface shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'border border-white/10 bg-obsidian-900/55 backdrop-blur-md'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActive(link.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </motion.nav>

        {/* Desktop CTA + Mobile Toggle */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="flex items-center gap-2"
        >
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-mint-400 px-4 py-2 text-xs font-semibold text-obsidian-950 transition hover:bg-mint-300 shadow-[0_0_24px_rgba(52,211,153,0.28)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-obsidian-950 animate-pulse" />
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="glass-surface flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 md:hidden"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="glass-surface mx-auto mt-3 max-w-sm rounded-2xl p-4 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => {
                    setActive(link.id)
                    setMobileOpen(false)
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active === link.id
                      ? 'bg-mint-400/15 text-mint-300'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-xl bg-mint-400 px-4 py-2.5 text-center text-sm font-semibold text-obsidian-950"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
