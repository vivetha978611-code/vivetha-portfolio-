import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileDown, Menu, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'

export function Navbar({ onResumeClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = navLinks
        .map((link) => link.href.replace('#', ''))
        .map((id) => document.getElementById(id))
        .filter(Boolean)

      let current = ''
      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 160 && rect.bottom >= 160) {
          current = `#${section.id}`
          break
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#050814]/82 backdrop-blur-xl shadow-lg shadow-black/25'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-display text-sm font-bold text-white shadow-md shadow-violet-600/30 transition group-hover:scale-105">
            {personalInfo.shortName}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white">
            Vivetha<span className="text-sky-400">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-indigo-400/30 bg-indigo-500/12"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Desktop action */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onResumeClick}
            className="gradient-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer"
          >
            <FileDown className="h-4 w-4" />
            Resume
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 transition hover:border-violet-400/50 hover:text-white lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-b border-slate-800/80 bg-[#060a18]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    activeSection === link.href
                      ? 'bg-violet-500/15 text-white border border-violet-500/25'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  closeMenu()
                  onResumeClick()
                }}
                className="gradient-btn mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
