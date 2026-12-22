import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiDownload, HiExternalLink, HiDocumentText } from 'react-icons/hi'
import './Resume.css'

const RESUME_URL = '/Aditya updated resume 2026.pdf'

const highlights = [
  { label: 'Role', value: 'Unity & Multiplayer Developer' },
  { label: 'Experience', value: '2+ Years (5 Studios)' },
  { label: 'Specialization', value: 'Photon Fusion 2 • WebGL • C#' },
  { label: 'Education', value: 'B.Tech CSE, MMMUT Gorakhpur' },
]

const Resume = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="resume section" id="resume" ref={ref}>
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-eyebrow">Curriculum Vitae</span>
            <h2 className="section-title">RESUME</h2>
          </div>

          <div className="resume__actions">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <HiExternalLink />
              <span>OPEN IN NEW TAB</span>
            </a>
            <a
              href={RESUME_URL}
              download="Aditya_Chaki_Resume.pdf"
              className="btn-primary"
            >
              <HiDownload />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>
        </div>

        <motion.div
          className="resume__summary"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          {highlights.map((item) => (
            <div key={item.label} className="resume__summary-item">
              <span className="resume__summary-label">{item.label}</span>
              <span className="resume__summary-value">{item.value}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="resume__viewer-card"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="resume__viewer-bar">
            <div className="resume__viewer-file">
              <HiDocumentText />
              <span>Aditya_Chaki_Resume.pdf</span>
            </div>
            <a
              href={RESUME_URL}
              download="Aditya_Chaki_Resume.pdf"
              className="resume__viewer-dl"
            >
              <HiDownload />
              <span>Save PDF</span>
            </a>
          </div>

          <div className="resume__frame-wrapper">
            <iframe
              src={`${RESUME_URL}#toolbar=0&navpanes=0&view=FitH`}
              title="Aditya Chaki Resume"
              className="resume__iframe"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
