import { Link } from 'react-router-dom'
import site from '../content/site.json'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-[var(--font-heading)] text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Financial Institution
            </p>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed max-w-xs">
              Personalized financial planning for Big Island families and professionals since day one in Kailua-Kona.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] mb-4">Pages</p>
            <div className="space-y-2">
              <Link to="/about" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">About</Link>
              <Link to="/services" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">Services</Link>
              <Link to="/approach" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">Our Approach</Link>
              <Link to="/faq" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">FAQ</Link>
              <Link to="/contact" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">Contact</Link>
              <Link to="/legal" className="block text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] no-underline">Privacy & Terms</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] mb-4">Visit</p>
            <address className="not-italic text-sm text-[var(--color-text-muted)] space-y-1">
              <p>{site.address.street}</p>
              <p>{site.address.city}, {site.address.state} {site.address.zip}</p>
            </address>
            <div className="mt-4 text-sm text-[var(--color-text-muted)] space-y-1">
              <p>{site.hours.weekday}</p>
              <p>{site.hours.saturday}</p>
              <p>{site.hours.sunday}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; {year} Financial Institution. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            Kailua-Kona, Hawaii
          </p>
        </div>
      </div>
    </footer>
  )
}
