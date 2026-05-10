import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiAcademicCap } from 'react-icons/hi'
import './Education.css'

const Education = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="education section" id="education" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Education</p>
          <h2 className="section-title">Academic Background</h2>
        </motion.div>

        <motion.div
          className="education__card"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ y: -4 }}
        >
          <div className="education__icon-wrapper">
            <HiAcademicCap />
          </div>

          <div className="education__info">
            <h3 className="education__degree">B.Tech in Computer Science & Engineering</h3>
            <p className="education__university">MMMUT Gorakhpur</p>
            <div className="education__meta">
              <span className="education__cgpa">
                CGPA: <strong>7.0</strong>
              </span>
            </div>
          </div>

          <div className="education__decoration">
            <div className="education__hex education__hex--1" />
            <div className="education__hex education__hex--2" />
            <div className="education__hex education__hex--3" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
