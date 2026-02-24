import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import './Welcome.css'

function Welcome({ userData, onLogout }) {
  const navigate = useNavigate()
  const [displayedText, setDisplayedText] = useState('')
  const fullText = `Hey ${userData?.name || 'Friend'}! Are you ready for a small surprise? ✨`

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [userData, fullText])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const handleStartSurprise = () => {
    navigate('/tasks')
  }

  return (
    <motion.div
      className="welcome-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="welcome-card" variants={itemVariants}>
        <motion.div
          className="welcome-emoji"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎉
        </motion.div>

        <motion.h1 variants={itemVariants} className="welcome-title">
          Welcome! 
        </motion.h1>

        <motion.p variants={itemVariants} className="welcome-text">
          {displayedText}
          <span className="cursor">|</span>
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="heart-decoration"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ❤️
        </motion.div>

        <motion.button
          variants={itemVariants}
          className="btn-start"
          onClick={handleStartSurprise}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start the Surprise 🎁
        </motion.button>

        <motion.p variants={itemVariants} className="suspense-text">
          (Good things are coming...)
        </motion.p>
      </motion.div>

      <div className="confetti-bg">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="confetti-piece"
            animate={{
              y: [0, Math.random() * 200 + 100],
              x: [0, Math.random() * 100 - 50],
              rotate: [0, 360],
              opacity: [1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              background: ['#ff1493', '#ff69b4', '#ffb6c1', '#ffc0cb'][i % 4],
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default Welcome
