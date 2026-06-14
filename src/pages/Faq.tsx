import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What does the first meeting cost?',
    answer: 'Nothing. The discovery meeting is complimentary. We use it to understand your situation and determine whether our services are a good fit. No obligation and no follow-up pressure.',
  },
  {
    question: 'How are your fees structured?',
    answer: 'We charge either a flat advisory fee or a percentage of assets under management, depending on your engagement scope. Both are disclosed in writing before work begins. We do not earn commissions on product sales.',
  },
  {
    question: 'Do I need a minimum amount of investable assets?',
    answer: 'We work best with clients who have $150K or more in investable assets, but there is no hard minimum for a planning conversation. If your needs are straightforward, we may refer you to a resource that is a better value for your situation.',
  },
  {
    question: 'Are you a fiduciary?',
    answer: 'Yes. We are held to a fiduciary standard, which means we are legally obligated to act in your best interest. If a recommendation benefits us more than you, we disclose it and find a better path.',
  },
  {
    question: 'How do Hawaii-specific taxes affect my plan?',
    answer: 'Hawaii has one of the highest state income tax rates in the country, no favorable treatment for capital gains, and unique real estate considerations like the HARPTA withholding requirement. We factor these into every plan because they directly affect your net returns and estate outcomes.',
  },
  {
    question: 'Will you work with my CPA or attorney?',
    answer: 'Yes. Financial planning, tax strategy, and estate law overlap significantly. We coordinate with your existing advisors to make sure everyone is working from the same numbers and the same goals. If you need a referral, we have local professionals we trust.',
  },
  {
    question: 'How often will we meet?',
    answer: 'Quarterly check-ins are standard. We also schedule a comprehensive annual review. Between meetings, you can call or email with questions anytime. If something changes in your life, we adjust the plan accordingly.',
  },
  {
    question: 'Can I move my existing accounts to you?',
    answer: 'In most cases, yes. We handle the transfer process for IRAs, brokerage accounts, and employer-plan rollovers. We review your current holdings before making any changes and only recommend moves that improve your position.',
  },
]

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-base font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors pr-4" style={{ fontFamily: 'var(--font-heading)' }}>
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`text-[var(--color-text-muted)] flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-[var(--color-text-muted)] leading-relaxed pr-8">
          {answer}
        </p>
      </div>
    </div>
  )
}

export default function Faq() {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Financial Institution</title>
        <meta name="description" content="Answers to common questions about financial planning services, fees, fiduciary standards, and working with Financial Institution in Kailua-Kona." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
            FAQ
          </p>
          <h1 className="text-[var(--text-hero)] font-bold leading-[1.08] mb-6 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            Questions We Hear Often
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
            If your question is not here, bring it to your discovery meeting or{' '}
            <Link to="/contact" className="text-[var(--color-accent)] underline">reach out directly</Link>.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-3xl px-6">
          {faqs.map((f) => (
            <FaqItem key={f.question} question={f.question} answer={f.answer} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[var(--text-h2)] font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Still have questions?
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg mb-8">
            The best way to get answers is to sit down together. First meeting is complimentary.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            Schedule a Meeting <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
