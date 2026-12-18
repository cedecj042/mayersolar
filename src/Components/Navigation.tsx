import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Company', href: '#company' },
  { label: 'Commercial', href: '#commercial' },
  { label: 'Residential', href: '#residential' },
  { label: 'Dealers', href: '#dealers' },
]

type NavigationProps = {
  isDark: boolean
  onToggleTheme: () => void
}

export default function Navigation({ isDark, onToggleTheme }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScroll = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      setVisible(current < 80 || current < lastScroll.current)
      lastScroll.current = current
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`fixed inset-x-0 top-0 z-50 px-4 pt-5 transition-all duration-500 sm:px-6 lg:pt-7 ${visible || menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
      <div className="mx-auto max-w-[1180px]">
        <div className={`flex items-center justify-between rounded-full border px-5 py-3 shadow-2xl shadow-night/20 backdrop-blur-xl transition-colors sm:px-7 ${isDark ? 'border-white/20 bg-night/55 text-white' : 'border-night/10 bg-white/80 text-night'}`}>
          <a href="#" aria-label="Mayer home"><img src={isDark ? '/images/mayer-logo-white.png' : '/images/mayer-logo-horizontal.png'} alt="Mayer" className="h-8 w-auto sm:h-9" /></a>
          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex" aria-label="Main navigation">{links.map((link) => <a key={link.label} href={link.href} className="transition-colors hover:text-sun-gold">{link.label}</a>)}</nav>
          <div className="hidden items-center gap-3 lg:flex">
            <button type="button" onClick={onToggleTheme} className={`grid h-10 w-10 place-items-center rounded-full border transition ${isDark ? 'border-white/20 bg-white/10 hover:bg-white/20' : 'border-mayer-blue bg-mayer-blue hover:bg-sky'}`} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}><img src="/images/mayer-sun.png" alt="" className="h-7 w-7" /></button>
            <a href="#appointment" className="rounded-full bg-sun-gold px-5 py-2.5 text-sm font-bold text-night">Get a quote</a>
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <button type="button" onClick={onToggleTheme} className={`grid h-10 w-10 place-items-center rounded-full ${isDark ? 'bg-white/10' : 'bg-mayer-blue'}`} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}><img src="/images/mayer-sun.png" alt="" className="h-7 w-7" /></button>
            <button type="button" className="rounded-full p-2" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && <nav className="mt-3 flex flex-col gap-1 rounded-3xl bg-white p-3 font-semibold text-night shadow-2xl lg:hidden" aria-label="Mobile navigation">{links.map((link) => <a key={link.label} href={link.href} className="rounded-2xl px-4 py-3 hover:bg-cloud" onClick={() => setMenuOpen(false)}>{link.label}</a>)}</nav>}
      </div>
    </div>
  )
}
