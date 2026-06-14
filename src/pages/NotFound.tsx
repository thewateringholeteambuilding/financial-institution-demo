import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Financial Institution</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p className="text-6xl font-bold text-[var(--color-accent)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            404
          </p>
          <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Page Not Found
          </h1>
          <p className="text-[var(--color-text-muted)] mb-8">
            The page you are looking for may have been moved or does not exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold text-sm uppercase tracking-[0.08em] hover:bg-[var(--color-accent-hover)] transition-colors no-underline"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
