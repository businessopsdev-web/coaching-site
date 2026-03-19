const topics = [
  {
    icon: '🧭',
    title: 'Leadership',
    description:
      'Develop the mindset and skills to lead with clarity and confidence—whether you\'re a solo founder or managing a growing team.',
  },
  {
    icon: '🤝',
    title: 'Conflict Resolution',
    description:
      'Turn workplace friction into productive dialogue. Learn frameworks for navigating tough conversations and building stronger teams.',
  },
  {
    icon: '⚙️',
    title: 'Tech Tips for Business',
    description:
      'Practical, no-jargon guidance on the tools and systems that save time, cut costs, and help your business run smarter.',
  },
]

export default function Topics() {
  return (
    <section className="topics" id="topics">
      <div className="container">
        <p className="section-label">What You\'ll Learn</p>
        <h2 className="section-title">Content Built for Entrepreneurs</h2>
        <p className="section-subtitle">
          Every issue and every session is focused on what actually moves the needle for small business owners.
        </p>
        <div className="topics-grid">
          {topics.map((t) => (
            <div className="topic-card" key={t.title}>
              <div className="topic-icon">{t.icon}</div>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
