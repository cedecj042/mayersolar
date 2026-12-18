import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type ServicesProps = { isDark: boolean }
type IconProps = { children: ReactNode }

function ServiceIcon({ children }: IconProps) {
  return (
    <svg viewBox="0 0 25 25" aria-hidden="true" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const services = [
  {
    title: 'Solar & Storage',
    description: 'Generate clean energy, store the power you produce, and stay in control of how your home uses it.',
    icon: <ServiceIcon><path d="M8.1 13.9h3.1v7.2c0 1.1 1.3 1.6 2 .8l7.6-8.6c.7-.8.1-1.9-.9-1.9h-3.1V4.2c0-1.1-1.3-1.6-2-.8L7.2 12c-.7.8-.1 1.9.9 1.9Z" /><path d="M1.5 6.1h6M1.5 13.9h3M1.5 21.7h6" /></ServiceIcon>,
  },
  {
    title: 'Roofing',
    description: 'Protect your home from the elements while supporting its structure, efficiency, and long-term value.',
    icon: <ServiceIcon><path d="M3.5 22.5h19" /><path d="M4.3 22.5V11.4c0-.6.3-1.2.8-1.6l6.5-5.1a2 2 0 0 1 2.5 0l6.5 5.1c.5.4.8 1 .8 1.6v11.1" /><path d="M10.5 22.5V18c0-.8.7-1.5 1.5-1.5h1.8c.8 0 1.5.7 1.5 1.5v4.5M7.5 12h4v3.5h-4zM14.5 12h4v3.5h-4zM16 5.5h4v3" /></ServiceIcon>,
  },
  {
    title: 'Windows',
    description: 'Brighten your space, improve curb appeal, and keep heating and cooling where they belong.',
    icon: <ServiceIcon><path d="M7.8 4h6c2.5 0 4 1.8 4 4v5.3c0 2.2-1.5 4-4 4h-6c-2.5 0-4-1.8-4-4V8c0-2.2 1.5-4 4-4Z" /><path d="M3.8 15.5h14M.8 3.5v16M20.8 3.5v16" /></ServiceIcon>,
  },
  {
    title: 'HVAC',
    description: 'Create consistent, year-round indoor comfort with smarter heating, cooling, and airflow.',
    icon: <ServiceIcon><path d="M3.8 15.6h16.5a3.5 3.5 0 1 1-3.5 3.5" /><path d="M3.8 12.1h16.5a3.5 3.5 0 1 0-3.5-3.5" /><path d="M3.8 9.1h7.3a2.7 2.7 0 1 0-2.7-2.7" /></ServiceIcon>,
  },
  {
    title: 'Insulation',
    description: 'Seal out drafts, reduce energy loss, and maintain a more comfortable home in every season.',
    icon: <ServiceIcon><path d="m3.8 12.7 2.5-1.5a5 5 0 0 1 5 0 5 5 0 0 0 5 0 5 5 0 0 1 5 0l2.5 1.5M3.8 3.8l2.5 1.5a5 5 0 0 0 5 0 5 5 0 0 1 5 0 5 5 0 0 0 5 0l2.5-1.5M3.8 19.7l2.5-1.5a5 5 0 0 1 5 0 5 5 0 0 0 5 0 5 5 0 0 1 5 0l2.5 1.5" /></ServiceIcon>,
  },
]

export default function Services({ isDark }: ServicesProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.service-card', {
        y: -55,
        scale: .96,
        opacity: 0,
        duration: .8,
        stagger: .14,
        ease: 'power3.out',
        transformOrigin: 'top center',
        scrollTrigger: { trigger: '.services-grid', start: 'top 82%', once: true },
      })
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section
      ref={section}
      id="services"
      className={`relative z-10 px-6 py-32 transition-colors duration-700 lg:px-12 lg:py-32 
        ${isDark ? 'bg-night text-white' : 'bg-soft-white text-night'}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <p className={`mb-2 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-sky'}`}>Whole-home efficiency</p>
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-4xl lg:text-5xl capitalize">Every upgrade, working together.</h2>
        </div>

        <div className="services-grid grid sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <article
              key={service.title}
              className={`service-card -ml-px -mt-px grid min-h-72 grid-rows-[5rem_2.5rem_1fr] justify-items-start border p-6 text-center will-change-transform first:ml-0 sm:[&:nth-child(2)]:mt-0 lg:mt-0 lg:first:ml-0
              ${isDark ? 'border-white/20' : 'border-night/15'}`}
            >
              <span className={`grid place-items-center ${isDark ? 'text-sun-gold' : 'text-sky'}`}>{service.icon}</span>
              <h3 className="self-center text-xl font-medium">{service.title}</h3>
              <p className={`text-sm text-left leading-relaxed ${isDark ? 'text-cloud/60' : 'text-night/70'}`}>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
