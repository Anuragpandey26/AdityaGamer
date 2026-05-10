import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUnity, FaGamepad, FaGlobe, FaMobileAlt, FaBolt } from 'react-icons/fa'
import './About.css'

const highlights = [
  { icon: <FaUnity />, label: 'Unity Expert', desc: 'Multiplayer & WebGL' },
  { icon: <FaBolt />, label: 'Photon Fusion', desc: 'Fusion 2 Specialist' },
  { icon: <FaGlobe />, label: '50+ Games', desc: 'WebGL Platform' },
  { icon: <FaMobileAlt />, label: 'Cross-Platform', desc: 'PC, Mobile, Web' },
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">Who I Am</h2>
        </motion.div>

        <div className="about__content">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="about__paragraph">
              I'm a <span className="about__accent">Unity Game Developer</span> specializing in 
              multiplayer and WebGL games. With deep expertise in{' '}
              <span className="about__accent">Photon Fusion (Fusion 2)</span>, I craft seamless 
              networked gameplay experiences that run across multiple platforms.
            </p>
            <p className="about__paragraph">
              I've built and contributed to{' '}
              <span className="about__accent">50+ WebGL multiplayer games</span> on live platforms, 
              blending performance optimization with polished gameplay. My experience spans 
              complete game development cycles — from prototyping game mechanics to shipping 
              production-ready titles.
            </p>
            <p className="about__paragraph">
              With a strong foundation in{' '}
              <span className="about__accent">gameplay systems, optimization, and cross-platform development</span>{' '}
              (PC, Mobile, WebGL), I thrive in both individual and lead roles. I've managed 
              teams, designed core game architectures, and delivered projects from concept to 
              release across multiple studios.
            </p>

            <div className="about__code-block">
              <div className="about__code-header">
                <span className="about__code-dot about__code-dot--red" />
                <span className="about__code-dot about__code-dot--yellow" />
                <span className="about__code-dot about__code-dot--green" />
                <span className="about__code-filename">developer.cs</span>
              </div>
              <pre className="about__code">
{`public class AdityaChaki : GameDeveloper
{
    public string[] Platforms = { "PC", "Mobile", "WebGL" };
    public string Specialty = "Multiplayer Systems";
    public int GamesBuilt = 50;
    
    public void BuildNextGame() => StartCoroutine(CreateMagic());
}`}
              </pre>
            </div>
          </motion.div>

          <motion.div
            className="about__highlights"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                className="about__highlight-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="about__highlight-icon">{item.icon}</div>
                <div className="about__highlight-info">
                  <h4 className="about__highlight-label">{item.label}</h4>
                  <p className="about__highlight-desc">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
