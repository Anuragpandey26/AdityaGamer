import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiMail, HiPhone } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData
    const mailtoLink = `mailto:adityachaki000@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
    window.open(mailtoLink, '_blank')
  }

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="section-title">LET&apos;S WORK TOGETHER</h2>
          </div>
          <div className="status-pill">
            <span className="status-pill__dot" />
            <span>OPEN FOR OPPORTUNITIES</span>
          </div>
        </div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="contact__description">
              I&apos;m available for full-time Unity roles, contract gameplay engineering, and
              multiplayer game development collaborations. Feel free to reach out directly or
              send a message using the form.
            </p>

            <div className="contact__cards">
              <a href="mailto:adityachaki000@gmail.com" className="contact__card">
                <div className="contact__card-icon">
                  <HiMail />
                </div>
                <div>
                  <span className="contact__card-label">Email</span>
                  <span className="contact__card-value">adityachaki000@gmail.com</span>
                </div>
              </a>

              <a href="tel:+916386021332" className="contact__card">
                <div className="contact__card-icon">
                  <HiPhone />
                </div>
                <div>
                  <span className="contact__card-label">Phone</span>
                  <span className="contact__card-value">(+91) 6386021332</span>
                </div>
              </a>
            </div>

            <div className="contact__socials">
              <a
                href="https://github.com/Aditya-chaki"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-chaki-b1908a230"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
              >
                <FaLinkedinIn />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="contact__field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@studio.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Tell me about your project or role..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn-primary contact__submit">
              <FaPaperPlane />
              <span>SEND MESSAGE</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
