import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiAcademicCap } from 'react-icons/hi'
import './Education.css'

const Education = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="education section" id="education" ref={ref}>
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-eyebrow">Education</span>
            <h2 className="section-title">ACADEMIC BACKGROUND</h2>
          </div>
        </div>

        <motion.div
          className="edu-card"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="edu-card__icon">
            <HiAcademicCap />
          </div>

          <div className="edu-card__info">
            <h3 className="edu-card__degree">B.Tech in Computer Science &amp; Engineering</h3>
            <p className="edu-card__school">
              Madan Mohan Malviya University of Technology, Gorakhpur &bull; December 2021 – June 2025
            </p>
          </div>

          <div className="edu-card__badge">
            CGPA: <strong>7.0</strong>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
