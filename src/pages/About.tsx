import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import site from '../content/site.json'

const PHOTOS = {
  office: 'https://images.unsplash.com/photo-1770626894265-bdb99db109f1?w=800&q=80&auto=format',
  building: 'https://images.unsplash.com/photo-1621831337128-35676ca30868?w=800&q=80&auto=format',
}

const values = [
  {
    title: 'Fiduciary Standard',
    body: 'We act in your interest, not ours. Every recommendation is held to a fiduciary standard. If an option benefits us more than you, we disclose it and find a better path.',
  },
  {
    title: 'Local Knowledge',
    body: 'Big Island real estate cycles, Hawaii tax implications, cost-of-living projections for Kona. We factor these into every plan because they directly affect your numbers.',
  },
  {
    title: 'Face-to-Face Planning',
    body: 'Complex financial decisions deserve more than a phone call. We schedule in-person meetings at our Kauhola Street office and give each client the time the conversation requires.',
  },
  {
    title: 'Plain Language',
    body: 'No jargon walls. We explain the mechanics of every strategy, the fees attached to every product, and the tradeoffs in every decision. You leave informed, not confused.',
  },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Financial Institution</title>
        <meta name="description" content="Learn about Financial Institution's approach to financial planning in Kailua-Kona, Hawaii. Fiduciary standard, local expertise, face-to-face planning." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            About Us
          </p>
          <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            Built for the Big Island
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
            Financial Institution was established in Kailua-Kona to serve families and professionals who live and invest on the Big Island. Our practice is local, our advice is personal, and our commitment is to your financial clarity.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                A practice shaped by this place
              </h2>
              <div className="space-y-4 text-[var(--color-text-muted)] leading-relaxed">
                <p>
                  We chose Kailua-Kona for a reason. The Big Island has a specific economic rhythm. Tourism, agriculture, military, healthcare, and small business drive the local economy in ways that national models often miss.
                </p>
                <p>
                  That context matters when you are planning retirement, structuring an estate, or deciding where to allocate your investments. Hawaii housing costs, state tax rates, and market access patterns are distinct. Your plan should reflect them.
                </p>
                <p>
                  Our office sits at {site.address.street}. Walk-ins are welcome during business hours. Most clients start with a complimentary planning session.
                </p>
              </div>
            </div>
            <img
              src={PHOTOS.office}
              alt="Professional working at desk with laptop in modern office"
              width={800}
              height={600}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            How We Work
          </p>
          <h2 className="text-[var(--text-h2)] font-bold mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
            Principles that guide every engagement.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.title} className="border-l-2 border-[var(--color-accent)] pl-6 py-2">
                <h3 className="text-[var(--text-h3)] font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {v.title}
                </h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Ready to talk through your plan?
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg mb-8">
            First consultations are complimentary. No obligation, no sales pitch.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
