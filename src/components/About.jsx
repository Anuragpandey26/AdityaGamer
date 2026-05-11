import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUnity, FaGamepad, FaGlobe, FaMobileAlt, FaBolt } from 'react-icons/fa'
import './About.css'

const highlights = [
  { label: 'LOGIC', value: 98, color: 'cyan' },
  { label: 'CREATIVITY', value: 92, color: 'purple' },
  { label: 'SPEED', value: 85, color: 'green' },
  { label: 'TEAMWORK', value: 95, color: 'pink' },
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="about__header"
        >
          <p className="section-label">Profile</p>
          <h2 className="section-title">Character Sheet</h2>
        </motion.div>

        <div className="about__content">
          <motion.div
            className="about__profile-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="about__avatar-wrapper">
              <div className="about__avatar-bg" />
              <div className="about__avatar-frame" />
              <img src="/favicon.svg" alt="Profile" className="about__avatar" />
              <div className="about__rank-tag">RANK: MASTER</div>
            </div>

            <div className="about__stats">
              <h3 className="about__stats-title">BASE_STATS</h3>
              {highlights.map((stat, index) => (
                <div key={index} className="about__stat-row">
                  <div className="about__stat-info">
                    <span className="about__stat-label">{stat.label}</span>
                    <span className="about__stat-value">{stat.value}</span>
                  </div>
                  <div className="about__stat-bar-bg">
                    <motion.div
                      className={`about__stat-bar-fill about__stat-bar-fill--${stat.color}`}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${stat.value}%` } : {}}
                      transition={{ duration: 1.5, delay: 0.6 + index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about__data-logs"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="about__log-header">
              <span className="about__log-title">PERSISTENT_DATA_LOGS</span>
              <span className="about__log-status">DECRYPTED_SUCCESS</span>
            </div>
            
            <div className="about__log-body">
              <div className="about__log-entry">
                <span className="about__log-timestamp">[01:42:09]</span>
                <p className="about__log-text">
                  System Initialized. I'm a <span className="about__accent">Unity Game Developer</span> specializing in 
                  multiplayer and WebGL games. Deep expertise in <span className="about__accent">Photon Fusion (Fusion 2)</span> confirmed.
                </p>
              </div>

              <div className="about__log-entry">
                <span className="about__log-timestamp">[05:12:44]</span>
                <p className="about__log-text">
                  Asset Audit: Contributed to <span className="about__accent">50+ WebGL multiplayer games</span>. 
                  Experience spans full dev cycles from prototyping to global production deployment.
                </p>
              </div>

              <div className="about__log-entry">
                <span className="about__log-timestamp">[09:55:21]</span>
                <p className="about__log-text">
                  Skillset Validation: Gameplay systems, optimization, and cross-platform architecture 
                  (PC, Mobile, WebGL) are core attributes. Team leadership and studio-level project management verified.
                </p>
              </div>
            </div>

            <div className="about__terminal-line">
              <span className="about__terminal-prompt">{">"}</span>
              <span className="about__terminal-cursor" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
