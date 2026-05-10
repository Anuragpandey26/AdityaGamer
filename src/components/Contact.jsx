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
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        <div className="contact__content">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="contact__description">
              I'm always open to discussing new game projects, creative ideas, or 
              opportunities to collaborate on something amazing. Let's build the next 
              great game together!
            </p>

            <div className="contact__details">
              <a href="mailto:adityachaki000@gmail.com" className="contact__detail">
                <div className="contact__detail-icon contact__detail-icon--blue">
                  <HiMail />
                </div>
                <div>
                  <p className="contact__detail-label">Email</p>
                  <p className="contact__detail-value">adityachaki000@gmail.com</p>
                </div>
              </a>

              <a href="tel:+916386021332" className="contact__detail">
                <div className="contact__detail-icon contact__detail-icon--green">
                  <HiPhone />
                </div>
                <div>
                  <p className="contact__detail-label">Phone</p>
                  <p className="contact__detail-value">(+91) 6386021332</p>
                </div>
              </a>
            </div>

            <div className="contact__socials">
              <a
                href="https://github.com/Aditya-chaki"
                className="contact__social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-chaki-b1908a230"
                className="contact__social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="mailto:adityachaki000@gmail.com"
                className="contact__social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
              >
                <HiMail />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                className="contact__form-input"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                className="contact__form-input"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                className="contact__form-input contact__form-textarea"
                placeholder="Tell me about your project..."
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="contact__form-submit" disabled={sending}>
              <FaPaperPlane />
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
