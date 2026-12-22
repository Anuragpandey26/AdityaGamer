import { useState, useEffect } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaItchIo } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import './Navbar.css'

const navLinks = [
  { id: 'projects', label: 'WORK' },
  { id: 'skills', label: 'TECH STACK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'resume', label: 'RESUME' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = navLinks.map(l => document.getElementById(l.id))
      const scrollPos = window.scrollY + 180

      let current = ''
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          current = navLinks[i].id
          break
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container container">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setMenuOpen(false)
          }}
        >
          <span className="navbar__brand-name">ADITYA CHAKI</span>
          <span className="navbar__brand-badge">
            <span className="navbar__brand-dot" />
            UNITY & MULTIPLAYER DEVELOPER
          </span>
        </a>

        <div className={`navbar__nav-group ${menuOpen ? 'navbar__nav-group--open' : ''}`}>
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
                  onClick={() => scrollToSection(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <button
              className="btn-primary navbar__cta"
              onClick={() => scrollToSection('contact')}
            >
              HIRE ME / CONTACT
            </button>

            <div className="navbar__socials">
              <a
                href="https://github.com/Aditya-chaki"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-chaki-b1908a230"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://ralph-the-watcher.itch.io/cricket-slot-game"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Itch.io"
              >
                <FaItchIo />
              </a>
              <a href="mailto:adityachaki000@gmail.com" aria-label="Email">
                <HiMail />
              </a>
            </div>
          </div>
        </div>

        <button
          className="navbar__menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {menuOpen && <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />}
    </nav>
  )
}

export default Navbar
