import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Financial Institution</title>
        <meta name="description" content="Privacy policy and terms of service for Financial Institution, Kailua-Kona, Hawaii." />
      </Helmet>

      <div className="pt-12 pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[var(--color-accent)] text-sm font-semibold uppercase tracking-[0.08em] mb-8 no-underline hover:text-[var(--color-accent-hover)]"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <h1 className="text-[var(--text-h2)] font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            Privacy & Terms
          </h1>

          <div className="space-y-10 text-[var(--color-text-muted)] leading-relaxed text-sm">
            <section>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Privacy Policy
              </h2>
              <p className="mb-3">
                Financial Institution ("we," "our") respects your privacy. This policy explains how we collect, use, and protect personal information submitted through this website.
              </p>
              <p className="mb-3">
                <strong className="text-[var(--color-text)]">Information we collect:</strong> Name, email address, phone number, and any details you provide through our contact form. We also collect anonymized analytics data through Google Analytics 4 with your consent.
              </p>
              <p className="mb-3">
                <strong className="text-[var(--color-text)]">How we use it:</strong> To respond to your inquiry, schedule consultations, and improve our website. We do not sell or share your personal information with third parties for marketing purposes.
              </p>
              <p className="mb-3">
                <strong className="text-[var(--color-text)]">Cookies:</strong> This site uses essential cookies and optional analytics cookies. You can manage your cookie preferences through the cookie banner displayed on your first visit.
              </p>
              <p>
                <strong className="text-[var(--color-text)]">Your rights:</strong> You may request access to, correction of, or deletion of your personal data at any time by contacting us at info@financialinstitution-kona.com.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Terms of Service
              </h2>
              <p className="mb-3">
                This website is provided by Financial Institution for informational purposes only. The content on this site does not constitute financial, legal, or tax advice.
              </p>
              <p className="mb-3">
                No advisory relationship is established by visiting this website or submitting a contact form. A formal engagement requires a signed advisory agreement.
              </p>
              <p>
                All information on this site is provided "as is" without warranty. Financial Institution reserves the right to modify these terms at any time.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Disclaimer
              </h2>
              <p>
                Investment advisory services involve risk. Past performance is not a guarantee of future results. The information presented on this website is not a solicitation to buy or sell any security or investment product.
              </p>
            </section>
          </div>

          <p className="text-xs text-[var(--color-text-muted)] mt-12 border-t border-[var(--color-border)] pt-6">
            Last updated: June 2026. Financial Institution, {' '}
            73-5583 Kauhola St BLDG 2, Kailua-Kona, HI 96740.
          </p>
        </div>
      </div>
    </>
  )
}
