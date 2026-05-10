import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown, HiDownload, HiMail } from 'react-icons/hi'
import { FaGamepad } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const [typedText, setTypedText] = useState('')
  const fullText = 'Unity Game Developer (Multiplayer)'
  
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero__grid-overlay" />
      
      <div className="hero__content container">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.p 
            className="hero__greeting"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <FaGamepad className="hero__greeting-icon" />
            <span>Hello, I'm</span>
          </motion.p>

          <motion.h1 
            className="hero__name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Aditya
            <br />
            <span className="hero__name-highlight">Chaki</span>
            <span className="hero__name-dot">.</span>
          </motion.h1>

          <motion.div 
            className="hero__title-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <span className="hero__title">
              {typedText}
              <span className="hero__cursor">|</span>
            </span>
          </motion.div>

          <motion.p 
            className="hero__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            Building scalable multiplayer games and immersive gameplay
            experiences with Unity
          </motion.p>

          <motion.div 
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <div className="hero__stat">
              <span className="hero__stat-number">50+</span>
              <span className="hero__stat-label">Games Built</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">2+</span>
              <span className="hero__stat-label">Years Exp</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">3</span>
              <span className="hero__stat-label">Platforms</span>
            </div>
          </motion.div>

          <motion.div 
            className="hero__buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <button className="hero__btn hero__btn--primary" onClick={scrollToProjects}>
              <span>View Projects</span>
              <HiArrowDown />
            </button>
            <a href="/Aditya updated resume 2026.pdf" className="hero__btn hero__btn--secondary" download="Aditya_Chaki_Resume.pdf">
              <HiDownload />
              <span>Download Resume</span>
            </a>
            <button className="hero__btn hero__btn--ghost" onClick={scrollToContact}>
              <HiMail />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="hero__orb">
            <div className="hero__orb-ring hero__orb-ring--1" />
            <div className="hero__orb-ring hero__orb-ring--2" />
            <div className="hero__orb-ring hero__orb-ring--3" />
            <div className="hero__orb-core">
              <FaGamepad />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="hero__scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span>Scroll Down</span>
        <div className="hero__scroll-line" />
      </motion.div>
    </section>
  )
}

export default Hero
