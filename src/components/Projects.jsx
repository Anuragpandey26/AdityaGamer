import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiArrowRight,
  HiX,
  HiExternalLink,
  HiChevronLeft,
  HiChevronRight,
  HiZoomIn,
  HiZoomOut,
} from 'react-icons/hi'
import { FaSteam, FaGooglePlay, FaGlobe, FaItchIo, FaInstagram, FaUsers } from 'react-icons/fa'
import './Projects.css'

const categories = ['All', 'PvP Games', 'Multiplayer', '2D', '3D', 'Platform', 'Unity', 'Steam / PC', 'Mobile']

const projects = [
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
  // ===== Six Online Multiplayer PvP Games =====
  {
    title: 'WAVE WARFARE',
    subtitle: '2D Online Multiplayer PvP',
    categories: ['PvP Games', 'Multiplayer', '2D', 'Unity'],
    badge: '2D PvP',
    badgeType: '2d',
    image: '/images/wave-warfare.jpg',
    gallery: [
      '/images/wave-warfare.jpg',
      '/images/wave-warfare-2.jpg',
      '/images/wave-warfare-3.jpg',
    ],
    shortDesc:
      'A 2D sea-based PvP fighting game where two players battle on the water to eliminate their opponent first.',
    description:
      'A 2D sea-based PvP fighting game where two players battle against each other on the water. The objective is simple: eliminate your opponent before they defeat you. The first player to die loses the match.',
    tags: ['2D', 'Online PvP', 'Unity', 'Multiplayer'],
    link: null,
    ctaText: 'PVP GAME',
    stats: [
      { label: 'Dimension', value: '2D' },
      { label: 'Mode', value: 'Online PvP (1v1)' },
      { label: 'Genre', value: 'Sea Fighting' },
    ],
  },
  {
    title: 'HEAD BALL',
    subtitle: '2D Online Multiplayer PvP',
    categories: ['PvP Games', 'Multiplayer', '2D', 'Unity'],
    badge: '2D PvP',
    badgeType: '2d',
    image: '/images/head-ball.jpg',
    gallery: [
      '/images/head-ball.jpg',
      '/images/head-ball-2.jpg',
      '/images/head-ball-3.jpg',
    ],
    shortDesc:
      'A competitive 2D multiplayer sports game blending volleyball-inspired gameplay with fast head-to-head action.',
    description:
      "A competitive 2D multiplayer sports game where two players face off and try to score the ball in their opponent's court, combining volleyball-inspired gameplay with fast-paced head-to-head action.",
    tags: ['2D', 'Online PvP', 'Sports', 'Unity'],
    link: null,
    ctaText: 'PVP GAME',
    stats: [
      { label: 'Dimension', value: '2D' },
      { label: 'Mode', value: 'Online PvP (1v1)' },
      { label: 'Genre', value: 'Sports / Volleyball' },
    ],
  },
  {
    title: 'CHASE BREAKER',
    subtitle: '2D Online Multiplayer Racing',
    categories: ['PvP Games', 'Multiplayer', '2D', 'Unity'],
    badge: '2D Racing',
    badgeType: '2d',
    image: '/images/chase-breaker.jpg',
    gallery: [
      '/images/chase-breaker.jpg',
      '/images/chase-breaker-2.jpg',
      '/images/chase-breaker-3.jpg',
    ],
    shortDesc:
      'A 2D multiplayer bike racing game where two players race to outrun each other and cross the finish line first.',
    description:
      'A 2D multiplayer bike racing game where two players race against each other to reach the finish line first. The goal is to outrun your opponent and claim victory.',
    tags: ['2D', 'Online PvP', 'Bike Racing', 'Unity'],
    link: null,
    ctaText: 'PVP RACING',
    stats: [
      { label: 'Dimension', value: '2D' },
      { label: 'Mode', value: 'Online PvP (1v1)' },
      { label: 'Genre', value: 'Bike Racing' },
    ],
  },
  {
    title: '3D SNIPER',
    subtitle: '3D Shooting Game',
    categories: ['PvP Games', 'Multiplayer', '3D', 'Unity'],
    badge: '3D Shooter',
    badgeType: '3d',
    image: '/images/3d-sniper.jpg',
    gallery: [
      '/images/3d-sniper.jpg',
      '/images/3d-sniper-2.jpg',
      '/images/3d-sniper-3.jpg',
    ],
    shortDesc:
      'A 3D sniper shooting game focused on precision, aim, and eliminating enemy targets across the battlefield.',
    description:
      'A 3D sniper shooting game where players take on the role of a sniper and aim to eliminate enemy targets with precision and accuracy.',
    tags: ['3D', 'Sniper', 'Online PvP', 'Unity 3D'],
    link: null,
    ctaText: '3D SHOOTER',
    stats: [
      { label: 'Dimension', value: '3D' },
      { label: 'Mode', value: 'Online PvP' },
      { label: 'Genre', value: 'Sniper Shooting' },
    ],
  },
  {
    title: 'TARGETRY',
    subtitle: '3D Archery Game',
    categories: ['PvP Games', 'Multiplayer', '3D', 'Unity'],
    badge: '3D Archery',
    badgeType: '3d',
    image: '/images/targetry.jpg',
    gallery: [
      '/images/targetry.jpg',
      '/images/targetry-2.jpg',
      '/images/targetry-3.jpg',
    ],
    shortDesc:
      'A 3D archery game where players aim for the bullseye and compete on precision, wind reading, and shooting skill.',
    description:
      'A 3D archery game where players take the role of an archer and aim for the bullseye to score points on the target board. Test your precision, aim, and shooting skills.',
    tags: ['3D', 'Archery', 'Online PvP', 'Unity 3D'],
    link: null,
    ctaText: '3D ARCHERY',
    stats: [
      { label: 'Dimension', value: '3D' },
      { label: 'Mode', value: 'Online PvP' },
      { label: 'Genre', value: 'Archery' },
    ],
  },
  {
    title: 'HIGHWAY RIVALS',
    subtitle: '3D FPS Racing / Online Multiplayer PvP',
    categories: ['PvP Games', 'Multiplayer', '3D', 'Unity'],
    badge: '3D PvP',
    badgeType: '3d',
    image: '/images/highway-rivals.jpg',
    gallery: [
      '/images/highway-rivals.jpg',
      '/images/highway-rivals-2.jpg',
      '/images/highway-rivals-3.jpg',
    ],
    shortDesc:
      'A 3D first-person racing game where two players overtake rivals at high speed to reach the finish line first.',
    description:
      'A 3D first-person racing game where two players compete in high-speed car races. The objective is to overtake your opponent and cross the finish line first.',
    tags: ['3D', 'FPS Racing', 'Online PvP', 'Unity 3D'],
    link: null,
    ctaText: '3D RACING',
    stats: [
      { label: 'Dimension', value: '3D (FPS)' },
      { label: 'Mode', value: 'Online PvP (1v1)' },
      { label: 'Genre', value: 'Car Racing' },
    ],
  },
]

const getGallery = (project) =>
  project.gallery?.length ? project.gallery : project.image ? [project.image] : []

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeImage, setActiveImage] = useState(null)
  const [cardSlides, setCardSlides] = useState({})
  const [lightbox, setLightbox] = useState(null) // { title, images, index }
  const [isZoomed, setIsZoomed] = useState(false)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory))

  const openModal = (project, startIdx = 0) => {
    const imgs = getGallery(project)
    setSelectedProject(project)
    setActiveImage(imgs[startIdx] || project.image || null)
  }

  const closeModal = () => {
    setSelectedProject(null)
    setActiveImage(null)
  }

  const openLightbox = (project, startIdx = 0) => {
    const imgs = getGallery(project)
    if (!imgs.length) return
    setIsZoomed(false)
    setLightbox({
      title: project.title,
      subtitle: project.subtitle,
      images: imgs,
      index: startIdx,
    })
  }

  const closeLightbox = () => {
    setLightbox(null)
    setIsZoomed(false)
  }

  const stepLightbox = useCallback((delta) => {
    setIsZoomed(false)
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev
      const next = (prev.index + delta + prev.images.length) % prev.images.length
      return { ...prev, index: next }
    })
  }, [])

  const stepCardSlide = (e, project, delta) => {
    e.stopPropagation()
    const imgs = getGallery(project)
    if (imgs.length <= 1) return
    setCardSlides((prev) => {
      const current = prev[project.title] || 0
      const next = (current + delta + imgs.length) % imgs.length
      return { ...prev, [project.title]: next }
    })
  }

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) closeLightbox()
        else if (selectedProject) closeModal()
      } else if (lightbox && e.key === 'ArrowRight') {
        stepLightbox(1)
      } else if (lightbox && e.key === 'ArrowLeft') {
        stepLightbox(-1)
      }
    }
    if (selectedProject || lightbox) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedProject, lightbox, stepLightbox])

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
            {filteredProjects.map((project, index) => {
              const gallery = getGallery(project)
              const slideIndex = cardSlides[project.title] || 0
              const currentImg = gallery[slideIndex] || project.image

              return (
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
                    onClick={() => openLightbox(project, slideIndex)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Zoom ${project.title} screenshot`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') openLightbox(project, slideIndex)
                    }}
                  >
                    {currentImg ? (
                      <img
                        src={currentImg}
                        alt={`${project.title} gameplay screenshot ${slideIndex + 1}`}
                        className="project-card__img"
                        style={
                          project.imagePosition ? { objectPosition: project.imagePosition } : undefined
                        }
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
                      <span
                        className={`project-card__badge ${
                          project.badgeType ? `project-card__badge--${project.badgeType}` : ''
                        }`}
                      >
                        {project.badge}
                      </span>
                    )}

                    {currentImg && (
                      <span className="project-card__zoom-hint" aria-hidden="true">
                        <HiZoomIn />
                      </span>
                    )}

                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="project-card__nav project-card__nav--prev"
                          onClick={(e) => stepCardSlide(e, project, -1)}
                          aria-label="Previous screenshot"
                        >
                          <HiChevronLeft />
                        </button>
                        <button
                          type="button"
                          className="project-card__nav project-card__nav--next"
                          onClick={(e) => stepCardSlide(e, project, 1)}
                          aria-label="Next screenshot"
                        >
                          <HiChevronRight />
                        </button>
                        <div className="project-card__dots">
                          {gallery.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              type="button"
                              className={`project-card__dot ${
                                dotIdx === slideIndex ? 'project-card__dot--active' : ''
                              }`}
                              onClick={(e) => {
                                e.stopPropagation()
                                setCardSlides((prev) => ({ ...prev, [project.title]: dotIdx }))
                              }}
                              aria-label={`View screenshot ${dotIdx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    <div className="project-card__media-overlay" />
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__info">
                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__subtitle">{project.subtitle}</p>
                      {project.shortDesc && (
                        <p className="project-card__short-desc">{project.shortDesc}</p>
                      )}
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
                        onClick={() => openModal(project, slideIndex)}
                      >
                        TECH BREAKDOWN
                      </button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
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
                <div
                  className="project-modal__media project-modal__media--zoomable"
                  onClick={() => {
                    const imgs = getGallery(selectedProject)
                    const idx = Math.max(0, imgs.indexOf(activeImage))
                    openLightbox(selectedProject, idx)
                  }}
                >
                  <img src={activeImage} alt={selectedProject.title} />
                  <span className="project-card__zoom-hint" aria-hidden="true">
                    <HiZoomIn />
                  </span>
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

      {/* Lightbox Image Preview */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <div className="lightbox__topbar" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox__info">
                <span className="lightbox__title">{lightbox.title}</span>
                <span className="lightbox__counter">
                  {lightbox.index + 1} / {lightbox.images.length}
                </span>
              </div>

              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                  title={isZoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {isZoomed ? <HiZoomOut /> : <HiZoomIn />}
                </button>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  title="Close"
                >
                  <HiX />
                </button>
              </div>
            </div>

            <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous image"
                >
                  <HiChevronLeft />
                </button>
              )}

              <motion.img
                key={lightbox.images[lightbox.index]}
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} screenshot ${lightbox.index + 1}`}
                className={`lightbox__img ${isZoomed ? 'lightbox__img--zoomed' : ''}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsZoomed((z) => !z)}
              />

              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next image"
                >
                  <HiChevronRight />
                </button>
              )}
            </div>

            {lightbox.images.length > 1 && (
              <div className="lightbox__thumbs" onClick={(e) => e.stopPropagation()}>
                {lightbox.images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    className={`lightbox__thumb ${
                      idx === lightbox.index ? 'lightbox__thumb--active' : ''
                    }`}
                    onClick={() => {
                      setIsZoomed(false)
                      setLightbox((prev) => ({ ...prev, index: idx }))
                    }}
                  >
                    <img src={imgUrl} alt="" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
