import { Link } from 'react-router-dom'
import '../styles/HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2 className="hero-heading">Hi, I'm a React Developer</h2>
        <p className="hero-tagline">
          Passionate guy about building clean, modular, and user friendly web applications.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">About Me</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Me</Link>
        </div>
      </div>
    </section>
  )
}
