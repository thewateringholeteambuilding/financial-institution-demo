import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    id: 'retirement',
    title: 'Retirement Planning',
    description: 'A custom retirement timeline built around your actual numbers: current savings, expected Social Security, pension or 401(k) distributions, Hawaii cost-of-living projections, and healthcare costs after 65.',
    idealFor: 'Professionals within 15 years of retirement, business owners planning exit strategies, couples aligning two different retirement timelines.',
    details: [
      '401(k), IRA, Roth conversion strategy',
      'Social Security timing optimization',
      'Medicare supplement planning',
      'Hawaii-specific cost projections',
    ],
  },
  {
    id: 'investment',
    title: 'Investment Management',
    description: 'Portfolio construction based on your risk tolerance, time horizon, and goals. We use a mix of low-cost index funds, bonds, and strategic allocations reviewed quarterly.',
    idealFor: 'Individuals or families with $150K+ in investable assets looking for hands-on management with transparent fees.',
    details: [
      'Diversified portfolio construction',
      'Quarterly rebalancing and review',
      'Tax-loss harvesting when applicable',
      'Transparent fee structure, no hidden commissions',
    ],
  },
  {
    id: 'estate',
    title: 'Estate Planning',
    description: 'Structuring your assets so they transfer efficiently and according to your wishes. We work with local attorneys and CPAs to coordinate trusts, beneficiary designations, and tax-efficient transfer strategies.',
    idealFor: 'Families with real estate holdings, business owners, anyone coordinating inheritance across multiple beneficiaries.',
    details: [
      'Trust and beneficiary coordination',
      'Hawaii probate avoidance strategies',
      'Charitable giving and legacy planning',
      'Business succession frameworks',
    ],
  },
  {
    id: 'tax',
    title: 'Tax Strategy',
    description: 'Year-round tax planning, not just April preparation. We identify deductions, structure income, and time capital gains to reduce your overall tax burden within Hawaii and federal tax frameworks.',
    idealFor: 'High-income professionals, rental property owners, small business owners with complex income streams.',
    details: [
      'Hawaii state tax optimization',
      'Capital gains timing and harvesting',
      'Rental income structuring',
      'Quarterly estimated tax planning',
    ],
  },
  {
    id: 'insurance',
    title: 'Insurance Review',
    description: 'We audit your existing coverage to identify gaps, overlaps, and overspending. Life, disability, long-term care, umbrella policies. We recommend, not sell.',
    idealFor: 'Anyone who has not reviewed their coverage in 3+ years, new homeowners, business owners needing key-person coverage.',
    details: [
      'Life and disability gap analysis',
      'Long-term care planning',
      'Umbrella liability assessment',
      'Policy comparison and optimization',
    ],
  },
  {
    id: 'education',
    title: 'Education Funding',
    description: '529 plans, custodial accounts, and savings strategies for families planning ahead for tuition. We project costs by enrollment year and work backward to a monthly savings target.',
    idealFor: 'Parents with children under 12, grandparents establishing education trusts, families considering private school or out-of-state universities.',
    details: [
      '529 plan selection and management',
      'Projected tuition cost modeling',
      'Financial aid strategy (FAFSA optimization)',
      'Custodial account structuring',
    ],
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services | Financial Institution</title>
        <meta name="description" content="Financial planning services including retirement planning, investment management, estate planning, tax strategy, and more in Kailua-Kona, Hawaii." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            Services
          </p>
          <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            What We Help You Build
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
            Six core service areas. Each one is tailored to your situation, not sold as a package. We build the scope of engagement around what you actually need.
          </p>
        </div>
      </section>

      {/* Service quicknav */}
      <div className="sticky top-16 md:top-20 z-40 bg-[var(--color-bg)]/95 backdrop-blur-sm border-b border-[var(--color-border)] py-3 overflow-x-auto">
        <div className="mx-auto max-w-6xl px-6 flex gap-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Service sections */}
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`py-[var(--space-section)] ${i % 2 === 1 ? 'bg-[var(--color-surface)]' : ''} scroll-mt-32`}
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid md:grid-cols-5 gap-8">
              <div className="md:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-3">
                  0{i + 1}
                </p>
                <h2 className="text-[var(--text-h2)] font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  {s.title}
                </h2>
                <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
                  {s.description}
                </p>
                <div className="border-l-2 border-[var(--color-accent)] pl-4 mb-6">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-accent)] font-semibold">Ideal for:</span> {s.idealFor}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm uppercase tracking-[0.08em] hover:text-[var(--color-accent-hover)] no-underline"
                >
                  Discuss {s.title} <ArrowRight size={16} />
                </Link>
              </div>
              <div className="md:col-span-2">
                <div className="border border-[var(--color-border)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] mb-4">
                    Includes
                  </p>
                  <ul className="space-y-3">
                    {s.details.map((d) => (
                      <li key={d} className="flex gap-3 text-sm text-[var(--color-text-muted)]">
                        <span className="text-[var(--color-accent)] mt-0.5 flex-shrink-0">+</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Not sure which service fits?
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg mb-8">
            Most clients start with a broad planning conversation. We identify the priorities together and build a scope from there.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            Start the Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
