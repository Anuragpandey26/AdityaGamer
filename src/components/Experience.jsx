import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiBriefcase, HiCalendar } from 'react-icons/hi'
import './Experience.css'

const experiences = [
  {
    company: 'Ravant Media',
    role: 'Unity Game Developer (Multiplayer)',
    period: 'June 2025 – March 2026',
    tags: ['Photon Fusion 2', 'WebGL', 'Multiplayer'],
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
    tags: ['Lead Role', 'PC & Mobile', 'Architecture'],
    points: [
      'Lead developer for "Beyond Sleep" — a first-person horror survival game',
      'Managed and led multiple game projects simultaneously',
      'Developed cross-platform solutions for both PC and Mobile platforms',
      'Designed game systems architecture and mentored team members',
    ],
  },
  {
    company: 'Zerazura Gaming Studios',
    role: 'Unity Game Developer',
    period: 'April 2024 – Sept 2024',
    tags: ['Unity', 'C#', 'Gameplay'],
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
    tags: ['Rapid Prototyping', '10+ Prototypes'],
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
    tags: ['Physics', 'AI Integration'],
    points: [
      'Worked on an 8 Ball Pool clone with realistic physics simulation',
      'Built AI-based Talking Tom using ChatGPT integration in Unity',
      'Implemented AI-driven character interaction systems',
    ],
  },
]

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section className="experience section" id="experience" ref={ref}>
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-eyebrow">Career Timeline</span>
            <h2 className="section-title">WORK EXPERIENCE</h2>
          </div>
          <p className="section-subtitle">
            {experiences.length} studios and roles spanning multiplayer platforms, lead development, and rapid prototyping.
          </p>
        </div>

        <div className="exp__timeline">
          <div className="exp__line" />
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              className="exp__item"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <div className="exp__dot">
                <HiBriefcase />
              </div>

              <div className="exp__card">
                <div className="exp__card-header">
                  <div>
                    <h3 className="exp__company">{exp.company}</h3>
                    <p className="exp__role">{exp.role}</p>
                  </div>
                  <span className="exp__period">
                    <HiCalendar />
                    {exp.period}
                  </span>
                </div>

                <ul className="exp__points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="exp__tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="exp__tag">
                      {tag}
                    </span>
                  ))}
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
