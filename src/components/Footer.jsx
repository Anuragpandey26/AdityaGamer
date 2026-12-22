import { FaGithub, FaLinkedinIn, FaItchIo } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__brand">
          <span className="footer__name">ADITYA CHAKI</span>
          <span className="footer__role">Unity &amp; Multiplayer Game Developer</span>
        </div>

        <div className="footer__socials">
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

        <p className="footer__copyright">
          © {new Date().getFullYear()} Aditya Chaki. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
