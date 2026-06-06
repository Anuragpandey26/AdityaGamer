import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiExternalLink, HiStar, HiArrowDown, HiCode } from 'react-icons/hi'
import { FaSteam, FaGooglePlay, FaGlobe, FaItchIo } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    title: 'Aurealone',
    image: '/images/AUREALONE.jpeg',
    description: 'Built and contributed to a scalable gaming platform experience with a focus on interactive systems, responsive UI, and smooth user engagement. Worked on delivering polished gameplay features and optimizing overall performance across platforms.',
    tags: ['React', 'WebGL', 'Photon Fusion', 'UI Optimization'],
    link: 'https://aurealone.com/',
    linkLabel: 'Visit Platform',
    linkIcon: <FaGlobe />,
    featured: true,
    color: 'cyan',
    stats: { platform: 'Web/WebGL', focus: 'UI & Systems', performance: 'Optimized' },
  },
  {
    title: 'The CodeBreaker',
    image: '/images/CODEBERAKER.jpeg',
    description: 'A 2D top-down stealth strategy game where players infiltrate high-security facilities using stealth mechanics and time manipulation abilities. Developed engaging gameplay systems including AI behavior, level progression, and immersive player interactions.',
    tags: ['Unity', 'C#', 'AI Systems', 'Mobile'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.TheCodeBreaker&pcampaignid=web_share',
    linkLabel: 'Play Store',
    linkIcon: <FaGooglePlay />,
    featured: true,
    color: 'purple',
    stats: { platform: 'Android', genre: 'Stealth Strategy', systems: 'AI & Time' },
  },
  {
    title: 'INVERTA',
    image: '/images/INVERTA.jpeg',
    description: 'A 2.5D puzzle-platformer set in a post-apocalyptic world where players manipulate gravity to navigate environments and solve complex puzzles. Contributed to gameplay programming, puzzle mechanics, and creating immersive player experiences.',
    tags: ['Unity', 'C#', '2.5D Puzzle', 'Physics'],
    link: 'https://store.steampowered.com/app/3550930/INVERTA/',
    linkLabel: 'View on Steam',
    linkIcon: <FaSteam />,
    featured: false,
    color: 'green',
    stats: { platform: 'Steam', genre: 'Puzzle Platformer', mechanics: 'Gravity' },
  },
  {
    title: 'Beyond Sleep',
    image: '/images/BEYONDSLEEP.jpeg',
    description: 'A first-person survival horror game set in an abandoned hospital, combining exploration, puzzle-solving, and stealth-based survival mechanics. Led development efforts including gameplay systems, AI interactions, and atmospheric design to create a tense horror experience.',
    tags: ['Unity', 'C#', 'First-Person', 'Horror AI'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.BeyondSleep&pcampaignid=web_share',
    linkLabel: 'Play Store',
    linkIcon: <FaGooglePlay />,
    featured: true,
    color: 'blue',
    stats: { role: 'Lead Dev', platform: 'Android', genre: 'Horror' },
  },
  {
    title: 'Cricket Slot Game',
    image: '/images/SLOTCRICKET.jpeg',
    description: 'A unique hybrid game combining fast-paced 2D cricket gameplay with slot-machine mechanics to create an engaging casual gaming experience. Developed gameplay flow, reward systems, and game mechanics to blend sports action with chance-based progression.',
    tags: ['Unity', 'C#', '2D Gameplay', 'Casual Slot'],
    link: 'https://ralph-the-watcher.itch.io/cricket-slot-game',
    linkLabel: 'Itch.io',
    linkIcon: <FaItchIo />,
    featured: false,
    color: 'cyan',
    stats: { platform: 'Web/PC', genre: 'Casual Hybrid', publisher: 'Itch.io' },
  },
]

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -12, y: x * 12 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      className={`project-card project-card--${project.color} ${project.featured ? 'project-card--featured' : ''}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? 'none' : 'transform 0.5s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div className="project-card__visual">
        <img src={project.image} alt={project.title} className="project-card__image" />
        <div className="project-card__image-overlay" />
        <div className="project-card__corner project-card__corner--tl" />
        <div className="project-card__corner project-card__corner--tr" />
        
        {project.featured && (
          <div className="project-card__badge">
            <HiStar />
            <span>MISSION: CRITICAL</span>
          </div>
        )}
      </div>

      <div className="project-card__content">
        <div className="project-card__header">
          <div className="project-card__id">MISSION_ID: 0{index + 1}</div>
          {project.link && (
            <a 
              href={project.link} 
              className="project-card__ext-link" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <HiExternalLink />
            </a>
          )}
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__stats">
          {Object.entries(project.stats).map(([key, value]) => (
            <div key={key} className="project-card__stat">
              <span className="project-card__stat-label">{key}</span>
              <span className="project-card__stat-value">{value}</span>
            </div>
          ))}
        </div>

        <div className="project-card__tags">
          {project.tags.map((tag, i) => (
            <span key={i} className="project-card__tag">[{tag}]</span>
          ))}
        </div>

        {project.link && (
          <a 
            href={project.link} 
            className="project-card__btn" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>LAUNCH_GAME</span>
            <HiArrowDown style={{ transform: 'rotate(-135deg)' }} />
          </a>
        )}
      </div>
      
      <div className="project-card__scanline" />
    </motion.div>
  )
}

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="projects section" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">What I've Built</h2>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
