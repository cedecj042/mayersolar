import { Star } from 'lucide-react'

type TestimonialsProps = { isDark: boolean }

const reviews = [
  {
    name: 'Nasrin Sahak',
    date: 'A year ago',
    quote: 'The panels look great, the system is running perfectly, and I’m already seeing the benefits of switching to clean, renewable solar energy.',
    url: 'https://www.google.com/maps/contrib/113076822802482384919/place/ChIJVVUlcJcjTIYRwbX26RxepUY',
  },
  {
    name: 'Younus S',
    date: '5 months ago',
    quote: 'The guys here at Mayer made it a very easy and seamless process. They cut my electric by 40%.',
    url: 'https://www.google.com/maps/contrib/105794853559683247564/place/ChIJVVUlcJcjTIYRwbX26RxepUY',
  },
  {
    name: 'Carolyn Kirsch',
    date: '2 months ago',
    quote: 'She was wonderful at her job and worked really hard to answer my questions. If I didn’t understand, she would break it down.',
    url: 'https://www.google.com/maps/contrib/102837967757720763477/place/ChIJVVUlcJcjTIYRwbX26RxepUY',
  },
  {
    name: 'Krys Yarnery',
    date: '5 months ago',
    quote: 'They were hard workers, efficient and fast. They went above and beyond helping us and our older home.',
    url: 'https://www.google.com/maps/contrib/115261737729100672678/place/ChIJVVUlcJcjTIYRwbX26RxepUY',
  },
]

export default function Testimonials({ isDark }: TestimonialsProps) {
  return (
    <section className={`relative z-10 px-6 py-24 transition-colors duration-700 lg:px-12 lg:py-32 ${isDark ? 'bg-night text-white' : 'bg-soft-white text-night'}`}>
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <div>
            <p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>Customer reviews</p>
            <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-4xl lg:text-5xl">Homeowners on Mayer.</h2>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review, index) => (
            <a
              key={review.name}
              href={review.url}
              target="_blank"
              rel="noreferrer"
              className={`group flex min-h-64 flex-col justify-between border p-7 transition-transform duration-300 hover:-translate-y-1 ${index === 0 && 'md:translate-y-6 md:hover:translate-y-5'} ${index === 3 && 'md:-translate-y-6 md:hover:-translate-y-7'} ${isDark ? 'border-white/20 bg-white/[.06] hover:bg-white/[.09]' : 'border-night/15 bg-white hover:shadow-xl hover:shadow-night/10'}`}
            >
              <div>
                <div className="mb-7 flex text-sun-gold">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={15} fill="currentColor" />)}</div>
                <blockquote className="text-lg font-medium leading-8 sm:text-xl">“{review.quote}”</blockquote>
              </div>
              <footer className={`mt-8 flex items-center justify-between text-xs ${isDark ? 'text-cloud/50' : 'text-night/50'}`}>
                <span className="font-semibold">{review.name}</span>
                <span>{review.date} · Google</span>
              </footer>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
