import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './CardReveal.css'
import birthdayVideo from '../../Videos/videoplayback.mp4'

const CardReveal = ({ userName }) => {
  const navigate = useNavigate()
  const [showCracks, setShowCracks] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const [showPanda, setShowPanda] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    // Sequence of animations
    const timer1 = setTimeout(() => setShowCracks(true), 500)
    const timer2 = setTimeout(() => setShowPanda(true), 1500)
    const timer3 = setTimeout(() => setShowCard(true), 2500)
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  // Generate random cracks
  const cracks = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    angle: Math.random() * 360,
    length: 200 + Math.random() * 200,
  }))

  // Generate light rays
  const lightRays = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * 360,
    duration: 2 + Math.random() * 1,
  }))

  return (
    <motion.div 
      className="card-reveal-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Stage background gradient */}
      <motion.div className="stage-background" />

      {/* Spotlight effects */}
      <div className="spotlights">
        {lightRays.map(ray => (
          <motion.div
            key={`ray-${ray.id}`}
            className="light-ray"
            style={{ 
              transform: `rotate(${ray.angle}deg)`,
              opacity: 0
            }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scaleY: [0.5, 1.5, 0.5]
            }}
            transition={{
              duration: ray.duration,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Cracks animation */}
      {showCracks && (
        <svg className="cracks-svg" viewBox="0 0 1200 800">
          {cracks.map((crack, idx) => {
            const endX = crack.length * Math.cos((crack.angle * Math.PI) / 180)
            const endY = crack.length * Math.sin((crack.angle * Math.PI) / 180)
            const centerX = window.innerWidth / 2
            const centerY = window.innerHeight / 2

            return (
              <motion.line
                key={`crack-${idx}`}
                x1={crack.startX * 10}
                y1={crack.startY * 10}
                x2={crack.startX * 10 + endX}
                y2={crack.startY * 10 + endY}
                stroke="url(#crackGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              />
            )
          })}

          {/* Crack gradient */}
          <defs>
            <linearGradient id="crackGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="1" />
              <stop offset="50%" stopColor="#FFA500" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF6347" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Panda animation */}
      {showPanda && (
        <motion.div
          className="panda-presenter"
          initial={{ y: 200, opacity: 0, scale: 0.5 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring', stiffness: 80 }}
        >
          <motion.div
            className="panda-body"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🐼
          </motion.div>
        </motion.div>
      )}

      {/* Birthday Card */}
      {showCard && (
        <motion.div
          className="birthday-card"
          initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.5, type: 'spring', stiffness: 60 }}
        >
          {/* Card Front */}
          <motion.div 
            className="card-content"
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-glow" />
            
            <motion.div 
              className="card-decoration top-left"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              🎂
            </motion.div>

            <motion.div 
              className="card-decoration top-right"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.div>

            <motion.div 
              className="card-decoration bottom-left"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              🎈
            </motion.div>

            <motion.div 
              className="card-decoration bottom-right"
              animate={{ rotate: -360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              💝
            </motion.div>

            <motion.h2 
              className="card-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              🌟 Happy Birthday! 🌟
            </motion.h2>

            <motion.p 
              className="card-name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Dear {userName}
            </motion.p>

            <motion.div 
              className="card-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <p>This special day is all about celebrating YOU! 💕</p>
              <p>Get ready for more surprises inside... 🎁</p>
              
              <motion.div
                className="gift-box-trigger"
                onClick={() => setShowVideo(true)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                🎁
              </motion.div>
            </motion.div>

            <motion.div 
              className="card-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              ✨ Let's celebrate! ✨
            </motion.div>
          </motion.div>
        </motion.div>
      )}

      {/* Action buttons */}
      {showCard && (
        <motion.div
          className="card-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.button
            className="btn-continue"
            onClick={() => navigate('/tasks')}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255, 105, 180, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            Continue to Challenges 🎯
          </motion.button>
          
          <motion.button
            className="btn-memories"
            onClick={() => navigate('/memories')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to Memories 📸
          </motion.button>
        </motion.div>
      )}

      {/* Floating particles */}
      {showCard && (
        <div className="particles">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="particle"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
                opacity: 1,
              }}
              animate={{
                y: -100,
                opacity: 0,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 0.5,
                repeat: Infinity,
              }}
            >
              {['✨', '💝', '🌟', '💖'][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}
        </div>
      )}

      {/* Video Modal */}
      {showVideo && (
        <motion.div
          className="video-modal-overlay"
          onClick={() => setShowVideo(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <button
              className="video-close-btn"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>
            
            <div className="video-container">
              <video
                width="100%"
                height="100%"
                controls
                autoPlay
                playsInline
              >
                <source src={birthdayVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default CardReveal
