import { useState, useEffect } from 'react'
import './Loader.css'

const Loader = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-icon">
          <svg viewBox="0 0 100 100" className="loader-hexagon">
            <polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" />
          </svg>
          <span className="loader-text-inner">AC</span>
        </div>
        <div className="loader-bar-container">
          <div className="loader-bar" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <p className="loader-status">
          <span className="loader-bracket">[</span>
          INITIALIZING
          <span className="loader-bracket">]</span>
          <span className="loader-dots">...</span>
        </p>
      </div>
    </div>
  )
}

export default Loader
