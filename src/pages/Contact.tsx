import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { MapPin, Clock, Mail } from 'lucide-react'
import site from '../content/site.json'

const serviceOptions = [
  'Retirement Planning',
  'Investment Management',
  'Estate Planning',
  'Tax Strategy',
  'Insurance Review',
  'Education Funding',
  'General Inquiry',
]

const serviceHints: Record<string, string> = {
  'Retirement Planning': 'Helpful to mention: current age, target retirement age, and whether you have existing retirement accounts (401k, IRA, pension).',
  'Investment Management': 'Helpful to mention: approximate investable assets and whether accounts are currently managed or self-directed.',
  'Estate Planning': 'Helpful to mention: type of assets (real estate, business, investments) and number of beneficiaries.',
  'Tax Strategy': 'Helpful to mention: whether you own rental property, have business income, or experienced a major life change this year.',
  'Insurance Review': 'Helpful to mention: types of existing coverage and when you last reviewed your policies.',
  'Education Funding': 'Helpful to mention: children\'s ages and whether you have existing 529 plans or education savings.',
  'General Inquiry': 'Tell us what brings you in. We will determine the best starting point together.',
}

export default function Contact() {
  const [service, setService] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement)?.value
    if (honeypot) return

    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact | Financial Institution</title>
        <meta name="description" content="Schedule a complimentary consultation with Financial Institution in Kailua-Kona. Visit our office at 73-5583 Kauhola St BLDG 2." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Contact
          </p>
          <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            Let's Talk About Your Plan
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
            First consultations are complimentary. Fill out the form below or visit our office in Kailua-Kona.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-5 gap-12">
            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <div role="status" aria-live="polite" className="border border-[var(--color-accent)] p-8 text-center">
                  <p className="text-xl font-bold mb-3 text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-heading)' }}>
                    Thank you.
                  </p>
                  <p className="text-[var(--color-text-muted)]">
                    We received your message and will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute -left-[9999px] opacity-0 h-0 w-0"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)] mb-2">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        className="w-full bg-transparent border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)] mb-2">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        className="w-full bg-transparent border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)] mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full bg-transparent border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)] mb-2">
                      What Can We Help With?
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                    >
                      <option value="">Select a service area</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {service && serviceHints[service] && (
                      <p className="text-xs text-[var(--color-text-muted)] mt-2 italic">
                        {serviceHints[service]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)] mb-2">
                      Tell Us More
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full bg-transparent border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Info sidebar */}
            <div className="md:col-span-2 space-y-8">
              <div className="border border-[var(--color-border)] p-6">
                <div className="flex gap-3 mb-3">
                  <MapPin size={20} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)]">Office</p>
                    <address className="not-italic text-sm text-[var(--color-text-muted)] mt-1">
                      {site.address.street}<br />
                      {site.address.city}, {site.address.state} {site.address.zip}
                    </address>
                  </div>
                </div>
              </div>

              <div className="border border-[var(--color-border)] p-6">
                <div className="flex gap-3 mb-3">
                  <Clock size={20} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)]">Hours</p>
                    <div className="text-sm text-[var(--color-text-muted)] mt-1 space-y-1">
                      <p>{site.hours.weekday}</p>
                      <p>{site.hours.saturday}</p>
                      <p>{site.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[var(--color-border)] p-6">
                <div className="flex gap-3">
                  <Mail size={20} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)]">Email</p>
                    <a href={`mailto:${site.email}`} className="text-sm text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] no-underline">
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="aspect-video border border-[var(--color-border)]">
                <iframe
                  src={site.mapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Financial Institution office location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
