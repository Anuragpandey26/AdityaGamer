import { motion } from 'framer-motion'
import { FaPlay } from 'react-icons/fa'
import { HiDownload } from 'react-icons/hi'
import { IoSparkles } from 'react-icons/io5'
import './Hero.css'

const techPills = ['C#', 'Unity Engine', 'Photon Fusion', 'WebGL', 'Gameplay AI', 'Physics']

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero__ambient-glow hero__ambient-glow--left" />
      <div className="hero__ambient-glow hero__ambient-glow--right" />

      <div className="container hero__container">
        <motion.div
          className="hero__left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="status-pill hero__availability">
            <span className="status-pill__dot" />
            <span>AVAILABLE FOR FULL-TIME & CONTRACT</span>
          </div>

          <h1 className="hero__headline">
            BUILDING SCALABLE
            <br />
            MULTIPLAYER &amp; GAMES
          </h1>

          <p className="hero__description">
            Unity Game Developer specializing in C#, Photon Fusion (Fusion 2), WebGL
            optimization, and gameplay architecture. Crafting responsive mechanics and
            high-performance experiences for WebGL, PC &amp; Mobile.
          </p>

          <div className="hero__pills">
            {techPills.map((pill) => (
              <span key={pill} className="hero__pill">
                {pill}
              </span>
            ))}
          </div>

          <div className="hero__actions">
            <button className="btn-primary hero__btn-play" onClick={scrollToProjects}>
              <FaPlay className="hero__btn-icon-sm" />
              <span>VIEW PROJECTS</span>
            </button>

            <a
              href="/Aditya updated resume 2026.pdf"
              className="btn-secondary"
              download="Aditya_Chaki_Resume.pdf"
            >
              <HiDownload />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>

          <div className="hero__meta-row">
            <span>2+ Years Exp</span>
            <span className="hero__meta-dot">•</span>
            <span>50+ Games Built</span>
            <span className="hero__meta-dot">•</span>
            <span>Unity &amp; Photon Fusion</span>
            <span className="hero__meta-dot">•</span>
            <span>WebGL / PC / Mobile</span>
          </div>
        </motion.div>

        <motion.div
          className="hero__right"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <div className="hero__showcase-card">
            <img
              src="/images/owner.jpg"
              alt="Aditya Chaki - Unity & Multiplayer Game Developer"
              className="hero__owner-photo"
            />
            <div className="hero__showcase-vignette" />

            <div className="hero__showcase-badge">
              <div className="hero__showcase-badge-icon">
                <IoSparkles />
              </div>
              <div className="hero__showcase-badge-text">
                <span className="hero__showcase-badge-title">ADITYA CHAKI</span>
                <span className="hero__showcase-badge-sub">
                  UNITY • PHOTON FUSION • MULTIPLAYER SYSTEMS
                </span>
              </div>
            </div>

            <div className="hero__showcase-footer">
              <div className="hero__showcase-role">
                <span className="hero__showcase-status-dot" />
                <span>Lead Unity Developer &amp; Gameplay Engineer</span>
              </div>
              <button
                className="hero__showcase-action"
                onClick={scrollToProjects}
                aria-label="Explore projects"
              >
                <FaPlay />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
