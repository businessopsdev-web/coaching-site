export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <span className="navbar-logo">
          Adam <span>Herb</span>
        </span>
        <ul className="navbar-links">
          <li><a href="#topics">Topics</a></li>
          <li><a href="#newsletter">Newsletter</a></li>
          <li><a href="#booking">Book a Call</a></li>
        </ul>
      </div>
    </nav>
  )
}
