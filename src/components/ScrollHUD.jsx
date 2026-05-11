import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import './ScrollHUD.css'

const ScrollHUD = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })
  
  const [level, setLevel] = useState(1)
  const [hp, setHp] = useState(100)

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange(v => {
      setLevel(Math.floor(v * 99) + 1)
      setHp(100 - Math.floor(v * 20)) // Just for flavor
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  return (
    <div className="scroll-hud">
      <div className="scroll-hud__left">
        <div className="scroll-hud__player-info">
          <div className="scroll-hud__avatar">
            <img src="/favicon.svg" alt="Avatar" />
          </div>
          <div className="scroll-hud__stats">
            <div className="scroll-hud__name">PLAYER_ADITYA</div>
            <div className="scroll-hud__hp-bar">
              <div className="scroll-hud__hp-fill" style={{ width: `${hp}%` }} />
              <div className="scroll-hud__hp-text">HP {hp}/100</div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-hud__right">
        <div className="scroll-hud__level-box">
          <span className="scroll-hud__level-label">LVL</span>
          <span className="scroll-hud__level-value">{level.toString().padStart(2, '0')}</span>
        </div>
      </div>

      <motion.div className="scroll-hud__progress" style={{ scaleX }} />
    </div>
  )
}

export default ScrollHUD
