import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiExternalLink, HiStar, HiArrowDown, HiCode } from 'react-icons/hi'
import { FaSteam, FaGooglePlay, FaGlobe } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    title: 'AurealOne Platform',
    image: '/images/project-1.png',
    description: 'A live gaming platform hosting 50+ WebGL multiplayer games with crypto-based matchmaking. Supports both multiplayer and single-player modes.',
    tags: ['Unity', 'WebGL', 'Photon Fusion', 'Multiplayer'],
    link: 'https://aurealone.com/',
    linkLabel: 'Visit Platform',
    linkIcon: <FaGlobe />,
    featured: true,
    color: 'cyan',
    stats: { games: '50+', players: 'Live', mode: 'Multi/Solo' },
  },
  {
    title: 'Beyond Sleep',
    image: '/images/project-2.png',
    description: 'A horror survival game inspired by the Russian Sleep Experiment. Features immersive story mode, meta systems, and atmospheric gameplay.',
    tags: ['Unity', 'C#', 'Mobile', 'Horror', 'Story'],
    link: 'https://play.google.com/store',
    linkLabel: 'Play Store',
    linkIcon: <FaGooglePlay />,
    featured: true,
    color: 'purple',
    stats: { role: 'Lead Dev', platform: 'Mobile', genre: 'Horror' },
  },
  {
    title: 'INVERTA',
    image: '/images/project-1.png',
    description: 'A 3D puzzle game featuring anti-gravity mechanics where each level introduces unique traps and mind-bending spatial challenges.',
    tags: ['Unity', '3D', 'Puzzle', 'Steam', 'Physics'],
    link: 'https://store.steampowered.com/app/3550930/INVERTA/',
    linkLabel: 'View on Steam',
    linkIcon: <FaSteam />,
    featured: false,
    color: 'green',
    stats: { platform: 'Steam', type: '3D Puzzle', mechanic: 'Gravity' },
  },
  {
    title: 'Multiplayer Orb Click',
    image: '/images/project-2.png',
    description: 'A multiplayer orb-clicking game built with Photon Fusion, focusing on robust rejoin systems and real-time synchronization.',
    tags: ['Unity', 'Photon Fusion', 'Multiplayer', 'Sync'],
    link: null,
    linkLabel: null,
    linkIcon: null,
    featured: false,
    color: 'cyan',
    stats: { framework: 'Fusion', focus: 'Rejoin', type: 'Multiplayer' },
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
