import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUnity, FaCode, FaBolt } from 'react-icons/fa'
import { TbBrandCpp } from 'react-icons/tb'
import { HiLightningBolt, HiCube } from 'react-icons/hi'
import './Skills.css'

const skills = [
  {
    name: 'Unity Engine',
    category: 'Core Engine',
    icon: <FaUnity />,
    level: 95,
    description: '2D/3D/2.5D gameplay systems, architecture, physics, UI, and build pipelines.',
  },
  {
    name: 'C# Programming',
    category: 'Language',
    icon: <FaCode />,
    level: 92,
    description: 'Clean OOP architecture, design patterns, state machines, and scalable tooling.',
  },
  {
    name: 'Photon Fusion',
    category: 'Multiplayer',
    icon: <FaBolt />,
    level: 90,
    description: 'Fusion 2 real-time state sync, lobbies, authoritative gameplay, and matchmaking.',
  },
  {
    name: 'WebGL Optimization',
    category: 'Platform',
    icon: <HiCube />,
    level: 88,
    description: 'Browser performance tuning, memory profiling, asset bundling, and fast load times.',
  },
  {
    name: 'Performance & Profiling',
    category: 'Optimization',
    icon: <HiLightningBolt />,
    level: 85,
    description: 'Draw-call reduction, pooling, garbage-collection control, and cross-platform FPS.',
  },
  {
    name: 'C / C++',
    category: 'Systems',
    icon: <TbBrandCpp />,
    level: 75,
    description: 'Strong low-level programming foundation, data structures, and memory management.',
  },
]

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className="skills section" id="skills" ref={ref}>
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-eyebrow">Capabilities</span>
            <h2 className="section-title">TECH STACK &amp; CORE SKILLS</h2>
          </div>
          <p className="section-subtitle">
            Battle-tested tools and engineering disciplines used across 50+ WebGL, PC, and mobile titles.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="skill-card__top">
                <div className="skill-card__icon">{skill.icon}</div>
                <div className="skill-card__heading">
                  <span className="skill-card__category">{skill.category}</span>
                  <h3 className="skill-card__name">{skill.name}</h3>
                </div>
                <span className="skill-card__percent">{skill.level}%</span>
              </div>

              <p className="skill-card__desc">{skill.description}</p>

              <div className="skill-card__track">
                <motion.div
                  className="skill-card__fill"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 0.9, delay: 0.2 + index * 0.06, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
