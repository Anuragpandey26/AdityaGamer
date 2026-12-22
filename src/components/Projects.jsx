import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowRight, HiX, HiExternalLink } from 'react-icons/hi'
import { FaSteam, FaGooglePlay, FaGlobe, FaItchIo } from 'react-icons/fa'
import './Projects.css'

const categories = ['All', 'Multiplayer', 'Unity', 'Steam / PC', 'Mobile']

const projects = [
  {
    title: 'AUREALONE',
    subtitle: 'WebGL • Photon Fusion • UI & Systems',
    categories: ['Multiplayer', 'Unity'],
    image: '/images/AUREALONE.jpeg',
    description:
      'Built and contributed to a scalable gaming platform experience with a focus on interactive systems, responsive UI, and smooth user engagement. Delivered polished gameplay features and optimized overall performance across WebGL browsers.',
    tags: ['React', 'WebGL', 'Photon Fusion', 'UI Optimization'],
    link: 'https://aurealone.com/',
    linkLabel: 'Visit Platform',
    linkIcon: <FaGlobe />,
    stats: [
      { label: 'Platform', value: 'Web / WebGL' },
      { label: 'Focus', value: 'UI & Systems' },
      { label: 'Networking', value: 'Photon Fusion' },
    ],
  },
  {
    title: 'THE CODEBREAKER',
    subtitle: 'Unity • C# • Stealth AI & Mobile',
    categories: ['Unity', 'Mobile'],
    image: '/images/CODEBERAKER.jpeg',
    description:
      'A 2D top-down stealth strategy game where players infiltrate high-security facilities using stealth mechanics and time manipulation abilities. Developed engaging gameplay systems including AI behavior, level progression, and immersive player interactions.',
    tags: ['Unity', 'C#', 'AI Systems', 'Mobile'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.TheCodeBreaker&pcampaignid=web_share',
    linkLabel: 'Play Store',
    linkIcon: <FaGooglePlay />,
    stats: [
      { label: 'Platform', value: 'Android' },
      { label: 'Genre', value: 'Stealth Strategy' },
      { label: 'Systems', value: 'AI & Time' },
    ],
  },
  {
    title: 'INVERTA',
    subtitle: 'Unity • C# • 2.5D Gravity Puzzle',
    categories: ['Unity', 'Steam / PC'],
    image: '/images/INVERTA.jpeg',
    description:
      'A 2.5D puzzle-platformer set in a post-apocalyptic world where players manipulate gravity to navigate environments and solve complex puzzles. Contributed to gameplay programming, puzzle mechanics, and creating immersive player experiences.',
    tags: ['Unity', 'C#', '2.5D Puzzle', 'Physics'],
    link: 'https://store.steampowered.com/app/3550930/INVERTA/',
    linkLabel: 'View on Steam',
    linkIcon: <FaSteam />,
    stats: [
      { label: 'Platform', value: 'Steam (PC)' },
      { label: 'Genre', value: 'Puzzle Platformer' },
      { label: 'Mechanics', value: 'Gravity Physics' },
    ],
  },
  {
    title: 'BEYOND SLEEP',
    subtitle: 'Unity • C# • First-Person Horror AI',
    categories: ['Unity', 'Mobile'],
    image: '/images/BEYONDSLEEP.jpeg',
    description:
      'A first-person survival horror game set in an abandoned hospital, combining exploration, puzzle-solving, and stealth-based survival mechanics. Led development efforts including gameplay systems, AI interactions, and atmospheric design.',
    tags: ['Unity', 'C#', 'First-Person', 'Horror AI'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.BeyondSleep&pcampaignid=web_share',
    linkLabel: 'Play Store',
    linkIcon: <FaGooglePlay />,
    stats: [
      { label: 'Role', value: 'Lead Developer' },
      { label: 'Platform', value: 'Android' },
      { label: 'Genre', value: 'Survival Horror' },
    ],
  },
  {
    title: 'CRICKET SLOT GAME',
    subtitle: 'Unity • C# • 2D Hybrid Gameplay',
    categories: ['Unity', 'Steam / PC'],
    image: '/images/SLOTCRICKET.jpeg',
    description:
      'A unique hybrid game combining fast-paced 2D cricket gameplay with slot-machine mechanics to create an engaging casual gaming experience. Developed gameplay flow, reward systems, and progression mechanics.',
    tags: ['Unity', 'C#', '2D Gameplay', 'Casual Slot'],
    link: 'https://ralph-the-watcher.itch.io/cricket-slot-game',
    linkLabel: 'Play on Itch.io',
    linkIcon: <FaItchIo />,
    stats: [
      { label: 'Platform', value: 'Web / PC' },
      { label: 'Genre', value: 'Casual Hybrid' },
      { label: 'Publisher', value: 'Itch.io' },
    ],
  },
]

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory))

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEsc)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [selectedProject])

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects__header">
          <h2 className="section-title">SELECTED PROJECTS</h2>

          <div className="projects__filters" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`projects__filter-pill ${
                  activeCategory === cat ? 'projects__filter-pill--active' : ''
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="project-card"
              >
                <div
                  className="project-card__media"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project)
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-card__img"
                    loading="lazy"
                  />
                  <div className="project-card__media-overlay" />
                </div>

                <div className="project-card__body">
                  <div className="project-card__info">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__subtitle">{project.subtitle}</p>
                  </div>

                  <div className="project-card__footer">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link-primary"
                    >
                      <span>VIEW GAME</span>
                      <HiArrowRight />
                    </a>

                    <button
                      type="button"
                      className="project-card__link-secondary"
                      onClick={() => setSelectedProject(project)}
                    >
                      TECH BREAKDOWN
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tech Breakdown Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-modal__close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <HiX />
              </button>

              <div className="project-modal__media">
                <img src={selectedProject.image} alt={selectedProject.title} />
                <div className="project-modal__media-fade" />
              </div>

              <div className="project-modal__content">
                <p className="section-eyebrow">Tech Breakdown</p>
                <h3 className="project-modal__title">{selectedProject.title}</h3>
                <p className="project-modal__subtitle">{selectedProject.subtitle}</p>
                <p className="project-modal__desc">{selectedProject.description}</p>

                <div className="project-modal__stats">
                  {selectedProject.stats.map((stat) => (
                    <div key={stat.label} className="project-modal__stat">
                      <span className="project-modal__stat-label">{stat.label}</span>
                      <span className="project-modal__stat-value">{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="project-modal__tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="project-modal__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-modal__actions">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {selectedProject.linkIcon}
                    <span>{selectedProject.linkLabel}</span>
                    <HiExternalLink />
                  </a>
                  <button
                    className="btn-secondary"
                    onClick={() => setSelectedProject(null)}
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
