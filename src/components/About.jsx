import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

const stats = [
  { value: '50+', label: 'WebGL & Multiplayer Games' },
  { value: '3+ Yrs', label: 'Production Experience' },
  { value: '3', label: 'Target Platforms (Web, PC, Mobile)' },
  { value: 'Lead', label: 'Team & Studio Delivery' },
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <div className="about__grid">
          <motion.div
            className="about__media"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <div className="about__photo-card">
              <img
                src="/images/owner.jpg"
                alt="Aditya Chaki"
                className="about__photo"
                loading="lazy"
              />
              <div className="about__photo-overlay" />
              <div className="about__photo-caption">
                <span className="about__photo-name">Aditya Chaki</span>
                <span className="about__photo-role">Unity Game Developer • India</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title about__title">
              ENGINEERING RESPONSIVE, SCALABLE GAME WORLDS
            </h2>

            <p className="about__text">
              I'm a Unity Game Developer specializing in <strong>multiplayer networking</strong> and{' '}
              <strong>WebGL optimization</strong>, with hands-on expertise in{' '}
              <strong>Photon Fusion (Fusion 2)</strong> and C#.
            </p>
            <p className="about__text">
              Over the past three years, I've contributed to <strong>50+ production games</strong>{' '}
              spanning fast-paced prototypes, horror survival titles, puzzle platformers, and
              live multiplayer platforms. My focus is clean gameplay architecture, smooth
              performance across browsers and devices, and mentoring teams from concept to ship.
            </p>

            <div className="about__stats">
              {stats.map((stat) => (
                <div key={stat.label} className="about__stat-card">
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
