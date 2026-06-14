import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Discovery Meeting',
    body: 'A complimentary 60-minute session. We listen. You share your goals, concerns, current financial picture, and timeline. No forms to fill out in advance, no pressure to commit.',
  },
  {
    number: '02',
    title: 'Analysis and Strategy',
    body: 'We review your accounts, insurance, tax returns, and estate documents. Within two weeks, we present a written plan with projections, options, and clear recommendations.',
  },
  {
    number: '03',
    title: 'Implementation',
    body: 'Once you approve the plan, we execute. Account transfers, investment allocations, beneficiary updates, insurance adjustments. We coordinate with your CPA and attorney as needed.',
  },
  {
    number: '04',
    title: 'Ongoing Review',
    body: 'Quarterly check-ins. Annual comprehensive review. Adjustments when life changes: new job, home purchase, inheritance, market shifts, retirement date updates. The plan evolves with you.',
  },
]

const selfQualifiers = [
  'Individuals or families with $150K+ in investable assets',
  'Professionals within 15 years of retirement',
  'Business owners planning succession or exit',
  'Families with complex estate or multi-generational planning needs',
  'Hawaii residents navigating state-specific tax and real estate considerations',
]

export default function Approach() {
  return (
    <>
      <Helmet>
        <title>Our Approach | Financial Institution</title>
        <meta name="description" content="How Financial Institution works with clients: a four-step process from discovery to ongoing review, grounded in fiduciary principles." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Our Approach
          </p>
          <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            How We Work Together
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
            A clear four-step process. No ambiguity about what happens next, what it costs, or who is responsible for what.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="space-y-16">
            {steps.map((step) => (
              <div key={step.number} className="grid md:grid-cols-[80px_1fr] gap-6 md:gap-8">
                <p className="text-4xl font-bold text-[var(--color-accent)] opacity-40" style={{ fontFamily: 'var(--font-heading)' }}>
                  {step.number}
                </p>
                <div>
                  <h2 className="text-[var(--text-h3)] font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                    {step.title}
                  </h2>
                  <p className="text-[var(--color-text-muted)] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Fit */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Best Fit
          </p>
          <h2 className="text-[var(--text-h2)] font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            We work best with clients who need:
          </h2>
          <ul className="space-y-4">
            {selfQualifiers.map((q) => (
              <li key={q} className="flex gap-4 items-start">
                <span className="text-[var(--color-accent)] font-bold text-lg mt-0.5 flex-shrink-0">+</span>
                <p className="text-[var(--color-text-muted)] leading-relaxed">{q}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-[var(--color-text-muted)] mt-8 border-t border-[var(--color-border)] pt-6">
            Not sure if you are a fit? Start with a complimentary discovery meeting. There is no minimum to have a conversation.
          </p>
        </div>
      </section>

      {/* Fees Transparency */}
      <section className="py-[var(--space-section)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Fees
          </p>
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Transparent pricing. No hidden costs.
          </h2>
          <div className="space-y-4 text-[var(--color-text-muted)] leading-relaxed">
            <p>
              We charge a flat advisory fee or a percentage of assets under management, depending on the engagement scope. Both are disclosed in writing before any work begins.
            </p>
            <p>
              We do not earn commissions on product sales. If we recommend an insurance policy or investment fund, we explain why it fits your situation and disclose any fees attached to it.
            </p>
            <p>
              Specific fee details are discussed during your discovery meeting and formalized in a written agreement before we proceed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            The first meeting is on us.
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg mb-8">
            60 minutes to talk about your goals. No cost, no commitment. Schedule below or drop by our Kailua-Kona office.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            Request Your Discovery Meeting <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
