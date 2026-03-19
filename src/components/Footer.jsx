export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {year} Adam Herb. All rights reserved.</p>
    </footer>
  )
}
