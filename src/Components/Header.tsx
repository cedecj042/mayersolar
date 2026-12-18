import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type HeaderProps = { isDark: boolean }

export default function Header({ isDark }: HeaderProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.to('.hero-inner', {
        y: -70,
        scale: .94,
        opacity: .25,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, section)
    return () => context.revert()
  }, [])

  return (
    <header ref={section} className="sticky top-0 z-0 flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 lg:px-12">
      <video className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${isDark ? 'opacity-80' : 'opacity-95'}`} autoPlay muted loop playsInline aria-hidden="true">
        <source src="/images/modern-home-solar-installation-drone.webm" type="video/webm" />
      </video>
      <div className={`vignette-layer hero-vignette-dark pointer-events-none absolute inset-0 ${isDark ? 'vignette-active' : ''}`} />
      <div className={`vignette-layer hero-vignette-light pointer-events-none absolute inset-0 ${isDark ? '' : 'vignette-active'}`} />

      <div className="hero-inner relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="mx-auto max-w-5xl text-center">
          <p className="hero-eyebrow mb-4 uppercase text-sun-gold">Your partner in energy efficiency</p>
          <h1 className="text-[clamp(2.75rem,5vw,3.5rem)] font-bold leading-[1.12] tracking-wide text-white">Better living starts with smart home upgrades.</h1>
          <a id="appointment" href="#services" className="group relative mx-auto mt-7 flex w-fit items-center gap-0 overflow-hidden rounded-full border border-sky bg-sky px-7 py-3.5 font-bold text-white shadow-lg shadow-night/20 transition-colors duration-300 hover:border-sun-gold hover:shadow-xl">
            <span className="absolute inset-0 origin-left scale-x-0 bg-sun-gold transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
            <span className="relative z-10">Book your appointment</span>
            <span className="relative z-10 ml-0 grid w-0 place-items-center overflow-hidden text-sun-gold opacity-0 transition-all duration-500 group-hover:ml-4 group-hover:w-5 group-hover:text-night group-hover:opacity-100"><ArrowRight size={18} className="-translate-x-4 transition-transform duration-500 group-hover:translate-x-0" /></span>
          </a>
        </div>
      </div>
    </header>
  )
}
