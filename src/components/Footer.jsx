import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiMail, HiHeart } from 'react-icons/hi'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="glow-line" style={{ maxWidth: '600px' }} />
      <div className="footer__content container">
        <div className="footer__socials">
          <a href="https://github.com/Aditya-chaki" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/aditya-chaki-b1908a230" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="mailto:adityachaki000@gmail.com" aria-label="Email">
            <HiMail />
          </a>
        </div>

        <p className="footer__credit">
          Designed & Built by <span className="footer__name">Aditya Chaki</span>
        </p>

        <p className="footer__copyright">
          © {new Date().getFullYear()} — All rights reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer
