import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData
    const mailtoLink = `mailto:adityachaki000@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
    window.open(mailtoLink, '_blank')
  }

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="contact__header"
        >
          <p className="section-label">COMMUNICATIONS</p>
          <h2 className="section-title">Open Transmission</h2>
          <div className="contact__status">
            <span className="contact__status-dot" />
            SECURE_CONNECTION_ESTABLISHED
          </div>
        </motion.div>

        <div className="contact__content">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact__brief">
              <span className="contact__brief-label">{">>"} BRIEFING:</span>
              <p className="contact__description">
                I'm always open to discussing new game projects, creative ideas, or 
                opportunities to collaborate on something amazing. Let's build the next 
                great game together!
              </p>
            </div>

            <div className="contact__details">
              <a href="mailto:adityachaki000@gmail.com" className="contact__detail-panel">
                <div className="contact__detail-icon">
                  <HiMail />
                </div>
                <div className="contact__detail-text">
                  <p className="contact__detail-label">LINK_EMAIL</p>
                  <p className="contact__detail-value">adityachaki000@gmail.com</p>
                </div>
              </a>

              <a href="tel:+916386021332" className="contact__detail-panel">
                <div className="contact__detail-icon">
                  <HiPhone />
                </div>
                <div className="contact__detail-text">
                  <p className="contact__detail-label">VOICE_LINK</p>
                  <p className="contact__detail-value">(+91) 6386021332</p>
                </div>
              </a>
            </div>

            <div className="contact__socials-hud">
              <div className="contact__socials-label">EXT_NETWORKS</div>
              <div className="contact__socials-list">
                <a href="https://github.com/Aditya-chaki" className="contact__social-btn" target="_blank" rel="noopener noreferrer">
                  <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/aditya-chaki-b1908a230" className="contact__social-btn" target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact__terminal"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="contact__terminal-header">
              <div className="contact__terminal-dots">
                <span /> <span /> <span />
              </div>
              <div className="contact__terminal-title">MESSAGE_ENCRYPTOR_V2</div>
            </div>

            <div className="contact__form-body">
              <div className="contact__input-wrapper">
                <span className="contact__input-prompt">NAME_ID {">"}</span>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input-field"
                  placeholder="Enter identification..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="contact__input-wrapper">
                <span className="contact__input-prompt">EMAIL_ADDR {">"}</span>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input-field"
                  placeholder="Enter return address..."
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="contact__input-wrapper">
                <span className="contact__input-prompt">DATA_STREAM {">"}</span>
                <textarea
                  id="contact-message"
                  className="contact__input-field contact__textarea"
                  placeholder="Type your transmission here..."
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="contact__submit-btn" disabled={sending}>
                <FaPaperPlane />
                <span>{sending ? 'UPLOADING...' : 'SEND_TRANSMISSION'}</span>
                <div className="contact__btn-glow" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
