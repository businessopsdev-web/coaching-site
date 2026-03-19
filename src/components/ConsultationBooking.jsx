import { useEffect } from 'react'

const bullets = [
  'Leadership strategy and team development',
  'Conflict resolution and difficult conversations',
  'Tech stack and tools for your business',
  'Growth planning and accountability',
]

export default function ConsultationBooking() {
  useEffect(() => {
    // Load the Cal.com embed script
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    script.onload = () => {
      if (window.Cal) {
        window.Cal('init', { origin: 'https://cal.com' })
        window.Cal('inline', {
          elementOrSelector: '#cal-embed',
          calLink: 'adamherb',
        })
        window.Cal('ui', {
          theme: 'light',
          styles: { branding: { brandColor: '#C9A84C' } },
        })
      }
    }
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <section className="booking" id="booking">
      <div className="container">
        <div className="booking-inner">
          <div className="booking-info">
            <p className="section-label">1-on-1 Consultation</p>
            <h2 className="section-title">Book a Strategy Session</h2>
            <p className="section-subtitle">
              Get personalized guidance tailored to your business challenges. Sessions are
              focused, practical, and action-oriented.
            </p>
            <ul className="booking-bullets">
              {bullets.map((b) => (
                <li key={b}>
                  <span className="bullet-check">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="cal-embed-wrapper">
            <div id="cal-embed" style={{ width: '100%', height: '100%', minHeight: '600px' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
