import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiBriefcase, HiCalendar } from 'react-icons/hi'
import './Experience.css'

const experiences = [
  {
    company: 'Ravant Media',
    role: 'Unity Game Developer (Multiplayer)',
    period: 'June 2025 – March 2026',
    color: 'blue',
    points: [
      'Worked on WebGL multiplayer games for a live gaming platform',
      'Contributed to 50+ games on a production-grade platform',
      'Used Unity Fusion 2 (Photon) for robust multiplayer networking systems',
      'Optimized game performance for WebGL targets across browsers',
    ],
  },
  {
    company: 'Jabsz Gaming Studios',
    role: 'Unity Game Developer (Lead)',
    period: 'Oct 2024 – June 2025',
    color: 'purple',
    points: [
      'Lead developer for "Beyond Sleep" — a horror survival game',
      'Managed and led multiple game projects simultaneously',
      'Developed cross-platform solutions for both PC and Mobile platforms',
      'Designed game systems architecture and mentored team members',
    ],
  },
  {
    company: 'Zerazura Gaming Studios',
    role: 'Unity Game Developer',
    period: 'April 2024 – Sept 2024',
    color: 'green',
    points: [
      'Developed game mechanics and gameplay systems using Unity',
      'Collaborated with cross-functional teams on game design and development',
      'Implemented optimized game logic for smooth performance',
    ],
  },
  {
    company: 'IDZ Digital Pvt Ltd',
    role: 'Unity Game Developer',
    period: 'Nov 2023 – Jan 2024',
    color: 'pink',
    points: [
      'Built 10+ game prototypes for diverse game concepts',
      'Rapid prototyping and iteration on gameplay mechanics',
      'Worked across multiple game genres and platforms',
    ],
  },
  {
    company: 'DwarfAI',
    role: 'Unity Game Developer',
    period: 'Nov 2023',
    color: 'cyan',
    points: [
      'Worked on 8 Ball Pool clone with realistic physics simulation',
      'Built AI-based Talking Tom using ChatGPT integration in Unity',
      'Implemented AI-driven character interaction systems',
    ],
  },
]

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="experience section" id="experience" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="experience__header"
        >
          <p className="section-label">Timeline</p>
          <h2 className="section-title">Quest Log</h2>
          <div className="experience__subtitle">COMPLETED_CAMPAIGNS: {experiences.length}</div>
        </motion.div>

        <div className="experience__timeline">
          <div className="experience__line" />
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`experience__quest experience__quest--${exp.color}`}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <div className="experience__quest-marker">
                <div className="experience__quest-icon"><HiBriefcase /></div>
                <div className="experience__quest-status">COMPLETED</div>
              </div>

              <div className="experience__quest-card">
                <div className="experience__quest-header">
                  <div className="experience__quest-main">
                    <h3 className="experience__quest-title">QUEST: {exp.company}</h3>
                    <p className="experience__quest-role">{exp.role}</p>
                  </div>
                  <div className="experience__quest-time">
                    <HiCalendar />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="experience__objectives">
                  <span className="experience__objectives-label">OBJECTIVES:</span>
                  <ul className="experience__points">
                    {exp.points.map((point, i) => (
                      <li key={i} className="experience__point">
                        <span className="experience__point-box" />
                        <span className="experience__point-text">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="experience__quest-footer">
                  <span className="experience__loot-label">LOOT_DROPS:</span>
                  <div className="experience__loot-tags">
                    {index === 0 && <span>+Photon_Fusion_Expertise</span>}
                    {index === 1 && <span>+Leadership_Buff</span>}
                    {index === 2 && <span>+System_Architecture</span>}
                    <span>+Unity_XP</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
