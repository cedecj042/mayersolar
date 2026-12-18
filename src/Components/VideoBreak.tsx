type VideoBreakProps = { isDark: boolean }

export default function VideoBreak({ isDark }: VideoBreakProps) {
  return (
    <section className={`relative z-10 px-4 py-4 ${isDark ? 'bg-night' : 'bg-soft-white'}`}>
      <div className="relative mx-auto min-h-[65vh] max-w-[1500px] overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" aria-hidden="true">
          <source src="/images/neighborhood-residential-solar-homes-drone.webm" type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/15 to-transparent" />
        <div className="relative flex min-h-[65vh] items-end p-7 sm:p-12 lg:p-16">
          <div className="max-w-3xl text-white">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-sun-gold">Residential energy</p>
            <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-5xl lg:text-6xl">One home at a time.</h2>
          </div>
        </div>
      </div>
    </section>
  )
}
