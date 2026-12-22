import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiBriefcase, HiCalendar, HiExternalLink } from 'react-icons/hi'
import { FaItchIo } from 'react-icons/fa'
import { SiUpwork } from 'react-icons/si'
import './Experience.css'

const experiences = [
  {
    company: 'Upwork',
    role: 'Freelance Unity Developer',
    employmentType: 'Freelance',
    current: true,
    period: 'March 2026 – Present • Remote',
    description:
      'Working as a freelance Unity Developer, developing 2D and 3D games for mobile, PC, and WebGL platforms. Responsible for gameplay programming, multiplayer implementation, game mechanics, optimization, and deployment.',
    tags: ['Freelance', '2D & 3D Games', 'Multiplayer', 'WebGL / PC / Mobile'],
    points: [
      'Developing 2D and 3D games for mobile, PC, and WebGL platforms',
      'Gameplay programming, multiplayer implementation, and game mechanics',
      'Optimization, polishing co-op multiplayer titles, and deployment',
    ],
    links: [
      {
        label: 'Upwork Profile',
        url: 'https://www.upwork.com/freelancers/~0146c48fce2e816911',
        icon: <SiUpwork />,
      },
      {
        label: 'itch.io Portfolio',
        url: 'https://ralph-the-watcher.itch.io/',
        icon: <FaItchIo />,
      },
    ],
  },
  {
    company: 'Ravant Media',
    role: 'Unity Game Developer (Multiplayer)',
    period: 'June 2025 – March 2026 • Remote',
    tags: ['Photon Fusion 2', 'WebGL', 'Multiplayer'],
    points: [
      'Working on WebGL multiplayer games for a live gaming platform',
      'Contributed to 50+ games on the website',
      'Using Unity Fusion 2 (Photon) for real-time multiplayer systems',
    ],
  },
  {
    company: 'Jabsz Gaming Studios',
    role: 'Unity Game Developer',
    period: 'Oct 2024 – June 2025 • Remote',
    tags: ['Lead Role', 'PC & Mobile', 'Beyond Sleep'],
    points: [
      'Worked as the Lead Game Developer on "Beyond Sleep"',
      'Leading multiple game projects in the company simultaneously',
      'Worked on both PC and mobile game releases',
    ],
  },
  {
    company: 'Zerazura Gaming Studios',
    role: 'Unity Game Developer',
    period: 'April 2024 – Sept 2024 • Remote',
    tags: ['Lead Programmer', 'Tile-Match', 'Meta & Story'],
    points: [
      'Worked as Lead Game Programmer on a Tile-Match game',
      'Designed and implemented a meta feature for the game',
      'Added a Story-mode progression system to the game',
    ],
  },
  {
    company: 'IDZ Digital Pvt Ltd',
    role: 'Unity Game Developer',
    period: 'Nov 2023 – Jan 2024 • Remote',
    tags: ['Rapid Prototyping', '10+ Prototypes'],
    points: [
      'Worked as a game developer to create 10+ prototypes during tenure',
      'Rapidly built and iterated on core gameplay mechanics using Unity',
    ],
  },
  {
    company: 'DwarfAI',
    role: 'Unity Game Designer & Developer',
    period: 'November 2023 • Remote',
    tags: ['Unity 3D', 'Physics', 'AI Integration'],
    points: [
      'Worked on an 8 Ball Pool game in Unity 3D',
      'Also worked on Talking Tom using ChatGPT integration in Unity',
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
            {experiences.length} studios and roles spanning freelance delivery, multiplayer platforms, lead development, and rapid prototyping.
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
              <div className={`exp__dot ${exp.current ? 'exp__dot--current' : ''}`}>
                <HiBriefcase />
              </div>

              <div className={`exp__card ${exp.current ? 'exp__card--current' : ''}`}>
                <div className="exp__card-header">
                  <div>
                    <div className="exp__title-row">
                      <h3 className="exp__company">{exp.company}</h3>
                      {exp.current && <span className="exp__current-badge">Current</span>}
                    </div>
                    <p className="exp__role">
                      {exp.role}
                      {exp.employmentType ? ` • ${exp.employmentType}` : ''}
                    </p>
                  </div>
                  <span className="exp__period">
                    <HiCalendar />
                    {exp.period}
                  </span>
                </div>

                {exp.description && <p className="exp__description">{exp.description}</p>}

                <ul className="exp__points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {exp.links && (
                  <div className="exp__links">
                    {exp.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp__link-btn"
                      >
                        {link.icon}
                        <span>{link.label}</span>
                        <HiExternalLink />
                      </a>
                    ))}
                  </div>
                )}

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
