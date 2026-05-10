import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUnity, FaGitAlt, FaCode, FaBolt } from 'react-icons/fa'
import { TbBrandCpp } from 'react-icons/tb'
import { HiLightningBolt, HiCube } from 'react-icons/hi'
import './Skills.css'

const skills = [
  { name: 'Unity 3D / 2D', icon: <FaUnity />, level: 95, color: 'blue' },
  { name: 'C#', icon: <FaCode />, level: 92, color: 'purple' },
  { name: 'Photon Fusion', icon: <FaBolt />, level: 90, color: 'green' },
  { name: 'WebGL Development', icon: <HiCube />, level: 88, color: 'cyan' },
  { name: 'Game Optimization', icon: <HiLightningBolt />, level: 85, color: 'pink' },
  { name: 'Git', icon: <FaGitAlt />, level: 82, color: 'blue' },
  { name: 'C / C++', icon: <TbBrandCpp />, level: 75, color: 'purple' },
]

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="skills section" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">My Toolkit</h2>
        </motion.div>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className={`skill-card skill-card--${skill.color}`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="skill-card__icon-wrapper">
                <div className="skill-card__icon">{skill.icon}</div>
              </div>
              <h4 className="skill-card__name">{skill.name}</h4>
              <div className="skill-card__bar-bg">
                <motion.div
                  className="skill-card__bar-fill"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
                />
              </div>
              <span className="skill-card__level">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
