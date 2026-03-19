import { useState } from 'react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')

    // TODO: Replace this with your email service integration
    // e.g., fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) })
    console.log('New subscriber:', email)
    setSubmitted(true)
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="container">
        <p className="section-label">Free Newsletter</p>
        <h2 className="section-title">Stay Ahead of the Curve</h2>
        <p className="section-subtitle">
          Join entrepreneurs and business owners getting actionable insights on leadership,
          conflict resolution, and technology—delivered to your inbox.
        </p>

        {submitted ? (
          <div className="newsletter-success">
            <span>✓</span> You're in! Check your inbox for a confirmation.
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              aria-label="Email address"
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        )}

        {error && <p style={{ color: '#f87171', marginTop: '8px', fontSize: '0.9rem' }}>{error}</p>}
        <p className="newsletter-note">No spam, ever. Unsubscribe at any time.</p>
      </div>
    </section>
  )
}
