import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type HomeDiagramProps = { isDark: boolean }

const callouts = [
  {
    title: 'Solar',
    note: 'Produce clean power at home.',
    marker: 'left-[25%] top-[35%]',
    label: 'left-[5%] top-[12%]',
    line: [22, 22, 25, 35],
  },
  {
    title: 'Energy storage',
    note: 'Save energy for when you need it.',
    marker: 'left-[43%] top-[39%]',
    label: 'left-[34%] top-[7%]',
    line: [43, 18, 43, 39],
  },
  {
    title: 'Windows',
    note: 'Keep indoor comfort inside.',
    marker: 'left-[75%] top-[28%]',
    label: 'right-[4%] top-[7%]',
    line: [80, 18, 75, 28],
  },
  {
    title: 'Insulation',
    note: 'Reduce drafts and energy loss.',
    marker: 'left-[34%] top-[75%]',
    label: 'bottom-[3%] left-[8%]',
    line: [25, 84, 34, 75],
  },
  {
    title: 'HVAC',
    note: 'Efficient heating and cooling.',
    marker: 'left-[59%] top-[59%]',
    label: 'bottom-[4%] left-[45%]',
    line: [55, 84, 59, 59],
  },
  {
    title: 'Roofing',
    note: 'Protection built for every season.',
    marker: 'left-[78%] top-[75%]',
    label: 'bottom-[3%] right-[3%]',
    line: [84, 84, 78, 75],
  },
]

function SunMarker() {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/40 bg-white/15 shadow-lg shadow-black/20 backdrop-blur-md backdrop-saturate-150 ring-1 ring-inset ring-white/15">
      <img src="/images/mayer-sun.png" alt="" className="h-5 w-5 object-contain" />
    </span>
  )
}

export default function HomeDiagram({ isDark }: HomeDiagramProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const media = gsap.matchMedia()

    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top 78%',
          end: 'center 48%',
          scrub: 1,
        },
      })

      timeline
        .from('.diagram-radial', { scale: .35, opacity: 0, duration: 1.2, ease: 'power2.out' })
        .from('.diagram-image', { y: 55, scale: .9, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0)
        .from('.diagram-line', { opacity: 0, duration: .55, stagger: .08, ease: 'power1.out' }, .45)
        .from('.diagram-marker', { scale: 0, rotate: -35, opacity: 0, duration: .5, stagger: .1, ease: 'back.out(1.8)' }, .55)
        .from('.diagram-label', { y: 18, opacity: 0, duration: .55, stagger: .1, ease: 'power2.out' }, .7)
    }, section)

    media.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('.diagram-mobile-note', {
        y: 24,
        opacity: 0,
        duration: .55,
        stagger: .08,
        ease: 'power2.out',
        scrollTrigger: { trigger: section.current, start: 'top 72%', once: true },
      })
    }, section)

    return () => media.revert()
  }, [])

  return (
    <section
      ref={section}
      className={`relative z-10 isolate overflow-hidden px-6 py-24 transition-colors duration-1000 lg:px-12 lg:py-32 ${isDark ? 'bg-night text-white' : 'bg-soft-white text-night'}`}
    >
      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-sky'}`}>
            One connected home
          </p>
          <h2 className="text-xl font-semibold leading-tight tracking-[-.035em] sm:text-2xl lg:text-3xl">
            See how every upgrade works together.
          </h2>
          <a
            href="#appointment"
            className={`group relative mt-5 inline-flex items-center gap-2 text-sm font-medium transition-colors after:absolute after:bottom-[-3px] after:left-0 after:h-px after:w-[calc(100%-25px)] after:origin-left after:scale-x-0 after:bg-sun-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${isDark ? 'text-sun-gold hover:text-white' : 'text-mayer-blue hover:text-sky'}`}
          >
            Book an appointment
            <ArrowRight size={17} className="transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-sun-gold" />
          </a>
        </header>

        <div className="relative mx-auto w-[90%] max-w-3xl cursor-default select-none caret-transparent">
          <div className={`diagram-radial diagram-waves pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[140%] -translate-x-1/2 -translate-y-1/2 ${isDark ? 'diagram-waves-dark' : 'diagram-waves-light'}`} />
          <img
            src="/images/items.webp"
            alt="Solar panel, home battery, window, HVAC unit, insulation, and roofing materials"
            className="diagram-image relative z-[1] block w-full"
            draggable="false"
          />

          <div className="absolute inset-0 z-10 hidden lg:block" aria-label="Home upgrade diagram">
            <svg className={`absolute inset-0 h-full w-full ${isDark ? 'text-white/75' : 'text-night/70'}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {callouts.map((callout) => (
                <line className="diagram-line" key={callout.title} x1={callout.line[0]} y1={callout.line[1]} x2={callout.line[2]} y2={callout.line[3]} stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            {callouts.map((callout) => (
              <div key={callout.title} className="contents">
                <span className={`diagram-marker absolute z-10 -translate-x-1/2 -translate-y-1/2 ${callout.marker}`}><SunMarker /></span>
                <div className={`diagram-label absolute max-w-48 border px-3 py-2.5 shadow-xl backdrop-blur-md backdrop-saturate-150 ${callout.label} ${isDark ? 'border-white/25 bg-night/40 shadow-black/25' : 'border-white/70 bg-white/45 shadow-night/15'}`}>
                  <strong className="block text-sm font-semibold">{callout.title}</strong>
                  <span className={`block text-[.68rem] leading-snug ${isDark ? 'text-cloud/70' : 'text-night/65'}`}>
                    {callout.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`mx-auto grid w-[90%] max-w-3xl border-x border-b sm:grid-cols-2 lg:hidden ${isDark ? 'border-white/20 bg-night' : 'border-night/15 bg-soft-white'}`}>
          {callouts.map((callout) => (
            <div key={callout.title} className={`diagram-mobile-note flex items-center gap-3 border-b p-4 last:border-b-0 sm:odd:border-r ${isDark ? 'border-white/20' : 'border-night/15'}`}>
              <SunMarker />
              <span>
                <strong className="block text-sm font-semibold">{callout.title}</strong>
                <span className={`text-xs ${isDark ? 'text-cloud/70' : 'text-night/65'}`}>{callout.note}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
