import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Confetti from 'react-confetti'
import './FinalWish.css'

function FinalWish({ userData, onReplay }) {
  const navigate = useNavigate()
  const [displayedText, setDisplayedText] = useState('')
  const [showButtons, setShowButtons] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  const fullMessage = `💕 HAPPY BIRTHDAY AKKA 💕\n\nEnga veetoda queen 👑\nAlways smile pannitu iru 💖\nUn dream ellam achieve pannuva 🔥\nLove you loads 😘`

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullMessage.length) {
        setDisplayedText(fullMessage.slice(0, index))
        index++
      } else {
        clearInterval(interval)
        setShowButtons(true)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [userData, fullMessage])

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      className="final-wish-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={200}
        recycle={true}
        gravity={0.15}
      />

      <motion.div className="wish-card" variants={itemVariants}>
        <motion.div
          className="main-emoji"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🎉
        </motion.div>

        <motion.h1 variants={itemVariants} className="wish-title">
          🎉 {userData?.name} 🎉
        </motion.h1>

        <motion.div variants={itemVariants} className="typewriter-message">
          {displayedText}
          <span className={`cursor ${displayedText.length === fullMessage.length ? 'hidden' : ''}`}>|</span>
        </motion.div>

        <div className="floating-hearts">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="float-heart"
              animate={{
                y: [0, -300],
                x: [0, Math.random() * 100 - 50],
                opacity: [1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeOut',
              }}
              style={{
                left: `${Math.random() * 80 + 10}%`,
                fontSize: `${Math.random() * 30 + 20}px`,
              }}
            >
              ❤️
            </motion.div>
          ))}
        </div>

        {showButtons && (
          <motion.div
            className="action-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              className="btn-memories"
              onClick={() => navigate('/memories')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🎁 View Memories
            </motion.button>

            <motion.button
              className="btn-replay"
              onClick={onReplay}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 Replay Surprise
            </motion.button>

            <motion.button
              className="btn-home"
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🏠 Go Home
            </motion.button>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        className="balloon-decoration"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🎈
      </motion.div>

      <motion.div
        className="cake-decoration"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🎂
      </motion.div>

      <motion.div
        className="star-decoration"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        ✨
      </motion.div>
    </motion.div>
  )
}

export default FinalWish
