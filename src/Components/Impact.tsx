import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type ImpactProps = { isDark: boolean }

const stats = [
  { value: 90, label: 'Reduction in electricity bills' },
  { value: 10, label: 'Increase in home value' },
  { value: 70, label: 'Reduction in carbon emissions' },
]

export default function Impact({ isDark }: ImpactProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top 72%', once: true },
      })

      timeline
        .from('.impact-heading > *', { y: 20, opacity: 0, duration: .6, stagger: .1, ease: 'power2.out' })
        .from('.impact-row', { y: 24, opacity: 0, duration: .55, stagger: .12, ease: 'power2.out' }, '-=.2')
        .from('.impact-arc', { strokeDashoffset: 100, duration: 1, stagger: .12, ease: 'power2.out' }, '<')
        .from('.impact-value', { textContent: 0, duration: .9, stagger: .12, snap: { textContent: 1 }, ease: 'power2.out' }, '<')
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={section}
      className={`relative z-10 overflow-hidden px-6 py-24 transition-colors duration-700 lg:px-12 lg:py-28 ${isDark ? 'bg-mayer-blue text-white' : 'bg-cloud text-night'}`}
    >
      <div className={`pointer-events-none absolute -right-8 top-6 text-[clamp(8rem,22vw,22rem)] font-bold leading-none tracking-[-.1em] ${isDark ? 'text-white/[.025]' : 'text-mayer-blue/[.035]'}`}>90</div>
      <div className={`pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${isDark ? 'bg-sky/10' : 'bg-white/50'}`} />
      <div className="relative mx-auto max-w-7xl">
        <header className="impact-heading">
          <p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>
            Solar impact
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-4xl lg:text-5xl">
            Three measurable benefits.
          </h2>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className={`impact-row px-5 py-8 text-center backdrop-blur-sm sm:[&:nth-child(2)]:translate-y-8 ${isDark ? 'bg-white/[.055]' : 'bg-white/55'}`}
            >
              <div className="relative mx-auto h-36 w-full max-w-64">
                <svg viewBox="0 0 120 68" className="absolute inset-x-0 top-0 w-full" aria-hidden="true">
                  <path
                    d="M 10 60 A 50 50 0 0 1 110 60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength="100"
                    className={isDark ? 'text-white/12' : 'text-night/10'}
                  />
                  <path
                    d="M 10 60 A 50 50 0 0 1 110 60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset={100 - stat.value}
                    className={`impact-arc ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}
                  />
                </svg>
                <p className={`absolute inset-x-0 bottom-0 text-5xl font-semibold tracking-[-.06em] sm:text-6xl ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>
                  <span className="impact-value">{stat.value}</span>%
                </p>
              </div>
              <h3 className={`mx-auto mt-3 max-w-48 text-sm font-medium leading-6 ${isDark ? 'text-cloud/70' : 'text-night/65'}`}>{stat.label}</h3>
            </article>
          ))}
        </div>
      </div>

      <p className={`mx-auto mt-8 max-w-7xl text-[.65rem] leading-5 ${isDark ? 'text-cloud/40' : 'text-night/40'}`}>
        Estimates only. Actual results vary by home and system.
      </p>
    </section>
  )
}
