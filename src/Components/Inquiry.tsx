import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'

type InquiryProps = { isDark: boolean }

export default function Inquiry({ isDark }: InquiryProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="inquiry" className={`relative z-10 px-6 py-24 transition-colors duration-700 lg:px-12 lg:py-32 ${isDark ? 'bg-mayer-blue text-white' : 'bg-cloud text-night'}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1fr_.9fr] lg:gap-20">
          <div>
            <p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>Contact Mayer</p>
            <h2 className="max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-4xl lg:text-5xl">Start with your home.</h2>

            {submitted ? (
              <div className={`mt-12 p-8 ${isDark ? 'bg-white/10' : 'bg-white/70'}`}>
                <p className="text-xl font-semibold">Your inquiry is ready.</p>
                <p className={`mt-2 text-sm ${isDark ? 'text-cloud/65' : 'text-night/60'}`}>Connect this form to your CRM or email service to deliver submissions.</p>
              </div>
            ) : (
              <form className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2" onSubmit={handleSubmit}>
                <label><span>First name</span><input name="firstName" required /></label>
                <label><span>Last name</span><input name="lastName" required /></label>
                <label><span>Email</span><input name="email" type="email" required /></label>
                <label><span>Phone</span><input name="phone" type="tel" required /></label>
                <label><span>Monthly electric bill</span><input name="bill" type="number" min="0" /></label>
                <label><span>Home address</span><input name="address" autoComplete="street-address" /></label>
                <label className="sm:col-span-2">
                  <span>How can we help?</span>
                  <textarea name="message" rows={3} className={`w-full resize-none border-0 border-b bg-transparent py-3 text-base outline-none ${isDark ? 'border-white/25 focus:border-sun-gold' : 'border-night/20 focus:border-sky'}`} />
                </label>
                <button type="submit" className={`mt-2 w-fit px-6 py-3.5 text-sm font-bold transition-colors sm:col-span-2 ${isDark ? 'bg-sun-gold text-night hover:bg-white' : 'bg-mayer-blue text-white hover:bg-sky'}`}>Send inquiry</button>
              </form>
            )}
          </div>

          <aside>
            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              <a href="tel:+19722659860" className="flex items-center gap-4"><Phone size={18} className={isDark ? 'text-sun-gold' : 'text-mayer-blue'} /><span className="text-sm">972-265-9860</span></a>
              <a href="mailto:info@mayersolar.com" className="flex items-center gap-4"><Mail size={18} className={isDark ? 'text-sun-gold' : 'text-mayer-blue'} /><span className="text-sm">info@mayersolar.com</span></a>
              <div className="flex items-start gap-4"><MapPin size={18} className={`mt-0.5 shrink-0 ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`} /><span className="text-sm leading-6">800 Jupiter Rd, Suite 175<br />Plano, TX 75074</span></div>
            </div>

            <iframe
              title="Mayer office location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13383.268430291484!2d-96.68194!3d33.008597!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c239770255555%3A0x46a55e1ce9f6b5c1!2sMayer!5e0!3m2!1sen!2sus!4v1797566447144!5m2!1sen!2sus"
              width="600"
              height="450"
              className="mt-10 h-[360px] w-full border-0 grayscale-[.2]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </aside>
        </div>

        <footer className={`mt-16 flex flex-col justify-between gap-4 border-t pt-7 text-xs sm:flex-row ${isDark ? 'border-white/20 text-cloud/45' : 'border-night/15 text-night/45'}`}>
          <span>© {new Date().getFullYear()} Mayer. All rights reserved.</span>
          <span>Solar · Storage · Roofing · Windows · HVAC · Insulation</span>
        </footer>
      </div>
    </section>
  )
}
