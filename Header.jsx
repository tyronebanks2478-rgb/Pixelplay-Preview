import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'בית' },
    { href: '/about', label: 'אודות' },
    { href: '#features', label: 'יתרונות' },
    { href: '#download', label: 'הורדה' },
    { href: '#faq', label: 'שאלות' },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display font-black text-ink-950 text-lg shadow-glow">
              P
            </div>
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Pixel<span className="gold-text">Play</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href.startsWith('#') ? l.href : undefined}
              {...(l.href.startsWith('/') && { as: Link })}
              onClick={(e) => {
                if (l.href.startsWith('/')) {
                  e.preventDefault()
                  window.location.href = l.href
                }
              }}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href ? 'text-gold-400' : 'text-slate-300 hover:text-gold-400'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#download" className="btn-gold text-sm hidden sm:inline-flex">
            הורדה עכשיו
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg border border-white/10"
            aria-label="תפריט"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/5 bg-ink-900/95 backdrop-blur-xl">
          <nav className="container-x py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-gold-400 text-sm font-medium"
              >
                {l.label}
              </a>
            ))}
            <a href="#download" onClick={() => setOpen(false)} className="btn-gold mt-2 text-sm">
              הורדה עכשיו
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
