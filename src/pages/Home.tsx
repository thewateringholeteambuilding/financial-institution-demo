import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, TrendingUp, Users } from 'lucide-react'
import site from '../content/site.json'

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=800&q=80&auto=format',
  consultation: 'https://images.unsplash.com/photo-1573496267526-08a69e46a409?w=800&q=80&auto=format',
  office: 'https://images.unsplash.com/photo-1762341121210-6bd877d766b0?w=800&q=80&auto=format',
}

const outcomes = [
  {
    icon: Shield,
    title: 'Protect What You Built',
    body: 'Insurance audits, estate structuring, and risk management designed around your family and your assets.',
  },
  {
    icon: TrendingUp,
    title: 'Grow With a Plan',
    body: 'Investment strategies calibrated for the Big Island economy, from real estate to retirement accounts.',
  },
  {
    icon: Users,
    title: 'Plan Across Generations',
    body: 'Multi-generational planning that keeps wealth in the family and decisions in your hands.',
  },
]

const testimonials = [
  {
    quote: 'They walked us through every option without rushing. We left the first meeting with a clear retirement date for the first time.',
    name: 'David K.',
    detail: 'Retired educator, Kona',
    date: 'March 2025',
  },
  {
    quote: 'After 18 months of working together, our investment portfolio outperformed our previous advisor by a meaningful margin. More importantly, we actually understand the strategy now.',
    name: 'Rachel & Tom M.',
    detail: 'Small business owners, Waikoloa',
    date: 'November 2024',
  },
  {
    quote: 'Straightforward advice. No pressure to buy products. Just a solid plan.',
    name: 'James L.',
    detail: 'Physician, Kailua-Kona',
    date: 'January 2025',
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Financial Institution | Kailua-Kona Financial Advisor</title>
        <meta name="description" content="Personalized financial planning, investment management, and retirement strategies for Big Island families and professionals." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-6">
                Kailua-Kona, Hawaii
              </p>
              <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Your Money.<br />Your Future.<br />One Conversation.
              </h1>
              <p className="text-lg text-[var(--color-text-muted)] max-w-md mb-8 leading-relaxed">
                Financial planning built around your life on the Big Island. Retirement, investments, estate strategy. We sit across the table and make a plan together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
                >
                  Schedule a Consultation <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[var(--color-border)] text-[var(--color-text-muted)] font-semibold text-sm uppercase tracking-[0.08em] hover:text-[var(--color-text)] hover:border-[var(--color-text)] transition-colors no-underline"
                >
                  View Services
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={PHOTOS.hero}
                alt="Two financial professionals reviewing client portfolio documents"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-[var(--color-surface)]/90 backdrop-blur-sm border border-[var(--color-border)] px-4 py-3">
                <p className="text-xs text-[var(--color-accent)] font-semibold uppercase tracking-[0.1em]">
                  73-5583 Kauhola St, Kailua-Kona
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome Pillars */}
      <section className="py-[var(--space-section)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            What We Focus On
          </p>
          <h2 className="text-[var(--text-h2)] font-bold mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
            Three outcomes. Every client.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {outcomes.map((item) => (
              <div
                key={item.title}
                className="border-t-2 border-[var(--color-accent)] pt-6 hover:bg-[var(--color-accent-subtle)] transition-colors duration-300 p-6 -m-6 mt-0"
              >
                <item.icon size={28} className="text-[var(--color-accent)] mb-4" strokeWidth={1.5} />
                <h3 className="text-[var(--text-h3)] font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={PHOTOS.consultation}
              alt="Two colleagues discussing financial documents at a table"
              width={800}
              height={600}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
                Who We Are
              </p>
              <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                A Local Practice, Not a National Branch
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Financial Institution is based in Kailua-Kona because our clients are here. We know the Big Island economy, from Waikoloa resort development to Kealakekua coffee farms. That local context shapes every recommendation we make.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
                Every meeting happens across a real table, in our office at {site.address.street}. We believe complex financial decisions deserve face-to-face conversation.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm uppercase tracking-[0.08em] hover:text-[var(--color-accent-hover)] no-underline"
              >
                Learn About Our Team <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-[var(--space-section)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Client Voices
          </p>
          <h2 className="text-[var(--text-h2)] font-bold mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
            Heard from clients we work with.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="border-l-2 border-[var(--color-accent)] pl-6 py-2"
              >
                <p className="text-[var(--color-text)] leading-relaxed mb-4 italic" style={{ fontFamily: 'var(--font-heading)' }}>
                  "{t.quote}"
                </p>
                <footer className="text-sm">
                  <p className="text-[var(--color-accent)] font-semibold">{t.name}</p>
                  <p className="text-[var(--color-text-muted)]">{t.detail}</p>
                  <p className="text-[var(--color-text-muted)] text-xs mt-1">{t.date}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Start with a conversation.
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg mb-8 max-w-xl mx-auto">
            No commitment required. Sit down with us, share your goals, and we will map out the options. First meetings are complimentary.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            Book Your Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Map */}
      <section className="py-[var(--space-section)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
                Visit Our Office
              </p>
              <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Kailua-Kona, Big Island
              </h2>
              <address className="not-italic text-[var(--color-text-muted)] leading-relaxed mb-4">
                <p>{site.address.street}</p>
                <p>{site.address.city}, {site.address.state} {site.address.zip}</p>
              </address>
              <div className="text-[var(--color-text-muted)] text-sm space-y-1 mb-6">
                <p>{site.hours.weekday}</p>
                <p>{site.hours.saturday}</p>
                <p>{site.hours.sunday}</p>
              </div>
              <a
                href={site.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm uppercase tracking-[0.08em] hover:text-[var(--color-accent-hover)] no-underline"
              >
                Get Directions <ArrowRight size={16} />
              </a>
            </div>
            <div className="aspect-video">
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
      </section>
    </>
  )
}
