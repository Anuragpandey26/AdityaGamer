import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUnity, FaGitAlt, FaCode, FaBolt } from 'react-icons/fa'
import { TbBrandCpp } from 'react-icons/tb'
import { HiLightningBolt, HiCube } from 'react-icons/hi'
import './Skills.css'

const skills = [
  { name: 'Unity Engine', icon: <FaUnity />, level: 95, color: 'cyan', rank: 'MASTER', xp: '12,500' },
  { name: 'C# Programming', icon: <FaCode />, level: 92, color: 'purple', rank: 'EXPERT', xp: '10,200' },
  { name: 'Photon Fusion', icon: <FaBolt />, level: 90, color: 'green', rank: 'EXPERT', xp: '8,400' },
  { name: 'WebGL Rendering', icon: <HiCube />, level: 88, color: 'cyan', rank: 'ADVANCED', xp: '7,100' },
  { name: 'Optimization', icon: <HiLightningBolt />, level: 85, color: 'pink', rank: 'ADVANCED', xp: '6,800' },
  { name: 'C / C++', icon: <TbBrandCpp />, level: 75, color: 'purple', rank: 'INTERMEDIATE', xp: '4,200' },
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
          className="skills__header"
        >
          <p className="section-label">Inventory</p>
          <h2 className="section-title">Ability Tree</h2>
          <div className="skills__tech-line" />
        </motion.div>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className={`skill-card skill-card--${skill.color}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            >
              <div className="skill-card__header">
                <div className="skill-card__icon-container">
                  <div className="skill-card__icon">{skill.icon}</div>
                  <div className="skill-card__rank">{skill.rank}</div>
                </div>
                <div className="skill-card__meta">
                  <h4 className="skill-card__name">{skill.name}</h4>
                  <div className="skill-card__xp">XP: {skill.xp}</div>
                </div>
              </div>

              <div className="skill-card__body">
                <div className="skill-card__bar-container">
                  <div className="skill-card__bar-bg">
                    <motion.div
                      className="skill-card__bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1.5, delay: 0.8 + index * 0.1, ease: 'circOut' }}
                    />
                    <div className="skill-card__bar-glimmer" />
                  </div>
                </div>
                <div className="skill-card__footer">
                  <span className="skill-card__percent">{skill.level}%</span>
                  <span className="skill-card__status">LEVEL_MAXED</span>
                </div>
              </div>
              <div className="skill-card__hex-bg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
