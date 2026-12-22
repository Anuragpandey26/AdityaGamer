import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowRight, HiX, HiExternalLink } from 'react-icons/hi'
import { FaSteam, FaGooglePlay, FaGlobe, FaItchIo, FaInstagram, FaUsers } from 'react-icons/fa'
import './Projects.css'

const categories = ['All', 'Multiplayer', 'Platform', 'Unity', 'Steam / PC', 'Mobile']

const projects = [
  {
    title: 'WINKASINO',
    subtitle: 'Online Gaming Platform • Poker, 8 Ball & Cricket',
    categories: ['Platform', 'Multiplayer', 'Unity'],
    image: '/images/eightball.jpg',
    gallery: [
      '/images/eightball.jpg',
      '/images/poker-cover.jpg',
      '/images/poker-gameplay.jpg',
      '/images/cricket-gameplay.jpg',
    ],
    description:
      'A gaming platform featuring multiple interactive games, including Cricket Slot Game, Poker, and Eight Ball Pool. Focuses on engaging gameplay, smooth interactions, and an enjoyable gaming experience.',
    gamesDeveloped: ['Cricket Slot Game', 'Poker', 'Eight Ball Pool'],
    tags: ['Unity', 'WebGL', 'Multiplayer', 'Platform'],
    link: 'https://winkasino.bet/',
    linkLabel: 'View Project',
    ctaText: 'VIEW PROJECT',
    linkIcon: <FaGlobe />,
    stats: [
      { label: 'Type', value: 'Gaming Platform' },
      { label: 'Games Built', value: '3 Core Titles' },
      { label: 'Focus', value: 'Smooth Gameplay' },
    ],
  },
  {
    title: 'LEGENDS OF HEARTS',
    subtitle: 'Online Multiplayer Co-op • Gamescom Asia 2026',
    categories: ['Multiplayer', 'Steam / PC', 'Unity'],
    image: '/images/legends-of-hearts.jpg',
    badge: 'Gamescom Asia 2026',
    description:
      'An online multiplayer cooperative game where players team up and experience gameplay together. The project was recently showcased at Gamescom Asia 2026, highlighting its development and multiplayer experience.',
    tags: ['Unity', 'Co-op Multiplayer', 'Steam', 'Gamescom Asia 2026'],
    link: 'https://store.steampowered.com/app/5203690/Legends_of_Hearts/',
    linkLabel: 'View on Steam',
    ctaText: 'VIEW ON STEAM',
    linkIcon: <FaSteam />,
    stats: [
      { label: 'Type', value: 'Co-op Multiplayer' },
      { label: 'Showcase', value: 'Gamescom Asia 2026' },
      { label: 'Platform', value: 'Steam (PC)' },
    ],
  },
  {
    title: 'AUREALONE',
    subtitle: 'Crypto-Based Multiplayer Matching • WebGL',
    categories: ['Platform', 'Multiplayer', 'Unity'],
    image: '/images/AUREALONE.jpeg',
    description:
      'An online multiplayer matching game built around a crypto-based gaming concept featuring 50+ WebGL multiplayer games. Players can interact through both Multiplayer and Single Player experiences.',
    tags: ['WebGL', 'Photon Fusion', 'Crypto Matchmaking', '50+ Games'],
    link: 'https://aurealone.com/',
    linkLabel: 'Visit Website',
    ctaText: 'VISIT WEBSITE',
    linkIcon: <FaGlobe />,
    secondaryLink: 'https://www.instagram.com/aureal_one/',
    secondaryLabel: 'Instagram',
    secondaryIcon: <FaInstagram />,
    stats: [
      { label: 'Type', value: 'Crypto Matchmaking' },
      { label: 'Games', value: '50+ WebGL Titles' },
      { label: 'Modes', value: 'Multi & Single' },
    ],
  },
  {
    title: 'POKER (RAISE POKER)',
    subtitle: 'Unity • Card Game • Winkasino',
    categories: ['Platform', 'Multiplayer', 'Unity'],
    image: '/images/poker-cover.jpg',
    imagePosition: 'center 25%',
    gallery: ['/images/poker-cover.jpg', '/images/poker-gameplay.jpg'],
    description:
      'A rich, interactive poker game developed for the Winkasino platform. Features smooth Raise, Check, Call, and Fold mechanics, multi-seat table UI, and real-time win probability feedback.',
    tags: ['Unity', 'C#', 'Card Game', 'Winkasino'],
    link: 'https://winkasino.bet/',
    linkLabel: 'View on Winkasino',
    ctaText: 'VIEW PROJECT',
    linkIcon: <FaGlobe />,
    stats: [
      { label: 'Platform', value: 'Winkasino' },
      { label: 'Genre', value: 'Poker / Card Game' },
      { label: 'Engine', value: 'Unity' },
    ],
  },
  {
    title: '8 BALL',
    subtitle: '8 Ball Scratch • Winkasino',
    categories: ['Platform', 'Unity'],
    image: '/images/eightball.jpg',
    description:
      'Fast-paced 8 Ball pool/scratch game built for the Winkasino gaming platform with tiered bet amounts (100 to 10,000), sharp table visuals, and responsive player controls.',
    tags: ['Unity', 'C#', '8 Ball Pool', 'Winkasino'],
    link: 'https://winkasino.bet/',
    linkLabel: 'View on Winkasino',
    ctaText: 'VIEW PROJECT',
    linkIcon: <FaGlobe />,
    stats: [
      { label: 'Platform', value: 'Winkasino' },
      { label: 'Genre', value: '8 Ball Pool' },
      { label: 'Bet Tiers', value: '100 – 10,000' },
    ],
  },
  {
    title: 'CRICKET',
    subtitle: 'Cricket Slot Game • Hybrid Casual',
    categories: ['Platform', 'Unity', 'Steam / PC'],
    image: '/images/cricket-gameplay.jpg',
    gallery: ['/images/cricket-gameplay.jpg', '/images/SLOTCRICKET.jpeg'],
    description:
      'A unique hybrid game combining fast-paced 2D cricket action with slot-machine mechanics. Features target chases, wickets & balls tracking, scatter/bonus triggers, and reward progression.',
    tags: ['Unity', 'C#', '2D Gameplay', 'Winkasino'],
    link: 'https://ralph-the-watcher.itch.io/cricket-slot-game',
    linkLabel: 'Play on Itch.io',
    ctaText: 'PLAY ON ITCH.IO',
    linkIcon: <FaItchIo />,
    secondaryLink: 'https://winkasino.bet/',
    secondaryLabel: 'Winkasino',
    secondaryIcon: <FaGlobe />,
    stats: [
      { label: 'Platform', value: 'Web / Winkasino' },
      { label: 'Genre', value: 'Cricket Slot Hybrid' },
      { label: 'Publisher', value: 'Itch.io' },
    ],
  },
  {
    title: 'THE CODEBREAKER',
    subtitle: 'Unity • C# • Stealth AI & Mobile',
    categories: ['Unity', 'Mobile'],
    image: '/images/CODEBERAKER.jpeg',
    description:
      'A 2D top-down stealth strategy game where players infiltrate high-security facilities using stealth mechanics and time manipulation abilities. Developed engaging AI behavior, level progression, and player interactions.',
    tags: ['Unity', 'C#', 'AI Systems', 'Mobile'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.TheCodeBreaker&pcampaignid=web_share',
    linkLabel: 'Play Store',
    ctaText: 'PLAY STORE',
    linkIcon: <FaGooglePlay />,
    stats: [
      { label: 'Platform', value: 'Android' },
      { label: 'Genre', value: 'Stealth Strategy' },
      { label: 'Systems', value: 'AI & Time' },
    ],
  },
  {
    title: 'INVERTA',
    subtitle: 'Unity 3D • C# • Anti-Gravity Puzzle',
    categories: ['Unity', 'Steam / PC'],
    image: '/images/INVERTA.jpeg',
    description:
      'Developed a 3D puzzle game where players use anti-gravity to solve puzzles and escape the city. Each level features a unique design with distinct sets of traps and enemies. Released on Steam.',
    tags: ['Unity 3D', 'C#', 'Anti-Gravity', 'Steam'],
    link: 'https://store.steampowered.com/app/3550930/INVERTA/',
    linkLabel: 'View on Steam',
    ctaText: 'VIEW ON STEAM',
    linkIcon: <FaSteam />,
    stats: [
      { label: 'Platform', value: 'Steam (PC)' },
      { label: 'Date', value: 'Mar – May 2025' },
      { label: 'Mechanics', value: 'Anti-Gravity' },
    ],
  },
  {
    title: 'BEYOND SLEEP',
    subtitle: 'Unity • C# • First-Person Horror AI',
    categories: ['Unity', 'Mobile'],
    image: '/images/BEYONDSLEEP.jpeg',
    description:
      'A horror survival game based on the Russian Sleep Experiment, released on Google Play Store. Led development efforts using C# and Unity including gameplay systems, AI interactions, and atmospheric design.',
    tags: ['Unity', 'C#', 'First-Person', 'Horror AI'],
    link: 'https://play.google.com/store/apps/details?id=com.JabszGamingStudios.BeyondSleep&pcampaignid=web_share',
    linkLabel: 'Play Store',
    ctaText: 'PLAY STORE',
    linkIcon: <FaGooglePlay />,
    stats: [
      { label: 'Role', value: 'Lead Developer' },
      { label: 'Date', value: 'October 2024' },
      { label: 'Platform', value: 'Play Store' },
    ],
  },
]

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeImage, setActiveImage] = useState(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory))

  const openModal = (project) => {
    setSelectedProject(project)
    setActiveImage(project.gallery?.[0] || project.image || null)
  }

  const closeModal = () => {
    setSelectedProject(null)
    setActiveImage(null)
  }

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal()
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
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
                className="project-card"
              >
                <div
                  className="project-card__media"
                  onClick={() => openModal(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openModal(project)
                  }}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-card__img"
                      style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-card__placeholder">
                      <FaUsers className="project-card__placeholder-icon" />
                      <span className="project-card__placeholder-title">{project.title}</span>
                      <span className="project-card__placeholder-sub">
                        Online Multiplayer Co-op
                      </span>
                    </div>
                  )}

                  {project.badge && (
                    <span className="project-card__badge">{project.badge}</span>
                  )}

                  <div className="project-card__media-overlay" />
                </div>

                <div className="project-card__body">
                  <div className="project-card__info">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__subtitle">{project.subtitle}</p>
                  </div>

                  <div className="project-card__footer">
                    <div className="project-card__links">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link-primary"
                        >
                          <span>{project.ctaText}</span>
                          <HiArrowRight />
                        </a>
                      ) : (
                        <span className="project-card__link-disabled">
                          {project.ctaText}
                        </span>
                      )}

                      {project.secondaryLink && (
                        <a
                          href={project.secondaryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link-icon"
                          title={project.secondaryLabel}
                          aria-label={`${project.title} ${project.secondaryLabel}`}
                        >
                          {project.secondaryIcon}
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="project-card__link-secondary"
                      onClick={() => openModal(project)}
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
            onClick={closeModal}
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
                onClick={closeModal}
                aria-label="Close modal"
              >
                <HiX />
              </button>

              {activeImage ? (
                <div className="project-modal__media">
                  <img src={activeImage} alt={selectedProject.title} />
                  <div className="project-modal__media-fade" />
                </div>
              ) : (
                <div className="project-modal__media project-modal__media--placeholder">
                  <FaUsers className="project-card__placeholder-icon" />
                  <span className="project-card__placeholder-title">
                    {selectedProject.title}
                  </span>
                </div>
              )}

              {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                <div className="project-modal__gallery">
                  {selectedProject.gallery.map((imgUrl) => (
                    <button
                      key={imgUrl}
                      type="button"
                      className={`project-modal__thumb ${
                        activeImage === imgUrl ? 'project-modal__thumb--active' : ''
                      }`}
                      onClick={() => setActiveImage(imgUrl)}
                    >
                      <img src={imgUrl} alt="" />
                    </button>
                  ))}
                </div>
              )}

              <div className="project-modal__content">
                <p className="section-eyebrow">Tech Breakdown</p>
                <h3 className="project-modal__title">{selectedProject.title}</h3>
                <p className="project-modal__subtitle">{selectedProject.subtitle}</p>
                <p className="project-modal__desc">{selectedProject.description}</p>

                {selectedProject.gamesDeveloped && (
                  <div className="project-modal__games">
                    <span className="project-modal__games-label">Games Developed</span>
                    <div className="project-modal__tags" style={{ marginBottom: 0 }}>
                      {selectedProject.gamesDeveloped.map((g) => (
                        <span key={g} className="project-modal__game-chip">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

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
                  {selectedProject.link && (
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
                  )}
                  {selectedProject.secondaryLink && (
                    <a
                      href={selectedProject.secondaryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      {selectedProject.secondaryIcon}
                      <span>{selectedProject.secondaryLabel}</span>
                      <HiExternalLink />
                    </a>
                  )}
                  <button className="btn-secondary" onClick={closeModal}>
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
