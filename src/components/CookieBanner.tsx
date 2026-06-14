import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'twh-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY)
    if (!stored) {
      setVisible(true)
    }
  }, [])

  function accept() {
    localStorage.setItem(CONSENT_KEY, 'all')
    setVisible(false)
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
      })
    }
  }

  function necessary() {
    localStorage.setItem(CONSENT_KEY, 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-[var(--color-surface)] border-t border-[var(--color-border)] px-6 py-4">
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-[var(--color-text-muted)] flex-1">
          We use cookies to analyze site traffic and improve your experience.{' '}
          <Link to="/legal" className="underline text-[var(--color-accent)]">Learn more</Link>
        </p>
        <div className="flex gap-3">
          <button
            onClick={necessary}
            className="text-sm px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            Necessary Only
          </button>
          <button
            onClick={accept}
            className="text-sm px-4 py-2 bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
