import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Login3DBackground from './Login3DBackground'
import './Login.css'

function Login({ onLogin }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [showHint, setShowHint] = useState(false)
  const navigate = useNavigate()

  // Vite exposes env vars on import.meta.env (not process.env)
  const correctCode = (import.meta.env.VITE_SECRET_CODE || '123456789').toLowerCase().trim()

  const funnyErrors = [
    "Oops! That's not the secret code. Try '123456789' 🤔",
    "Nope! You sure you remember our secret? 😄",
    "Wrong code! Hint: Check your credentials! 🔐",
    "Nice try! But that's not it! 😉",
    "Close, but not quite! Think carefully! 🎉"
  ]

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError("Don't be shy! Tell me your name! 😊")
      return
    }

    if (code.toLowerCase().trim() !== correctCode) {
      setError(funnyErrors[Math.floor(Math.random() * funnyErrors.length)])
      return
    }

    // Success
    onLogin({ name: name.trim(), loginTime: new Date() })
    navigate('/welcome')
  }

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
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      className="login-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Login3DBackground />
      
      <motion.div className="login-container">
        <motion.div className="login-card" variants={itemVariants}>
          <motion.div
            className="emoji-header"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            🎂
          </motion.div>

          <motion.h1 variants={itemVariants} className="title">
            Birthday Surprise 🎉
          </motion.h1>

          <motion.p variants={itemVariants} className="subtitle">
            Welcome! Ready for something special?
          </motion.p>

          <form onSubmit={handleLogin}>
            <motion.div variants={itemVariants} className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                placeholder="Tell me your name..."
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setError('')
                }}
                className={error ? 'error' : ''}
              />
            </motion.div>

            <motion.div variants={itemVariants} className="form-group">
              <label htmlFor="code">Secret Code</label>
              <input
                id="code"
                type="password"
                placeholder="What's the secret?"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value)
                  setError('')
                }}
                className={error ? 'error' : ''}
              />
            </motion.div>

            {error && (
              <motion.p
                variants={itemVariants}
                className="error-message"
                animate={{ x: [-10, 10, -10, 0] }}
                transition={{ duration: 0.3 }}
              >
                {error}
              </motion.p>
            )}

            <motion.button
              variants={itemVariants}
              type="submit"
              className="btn-login"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255, 107, 157, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Enter the Surprise 🎁
            </motion.button>
          </form>

          <motion.p variants={itemVariants} className="hint">
            <motion.span 
              className="hint-bulb"
              onClick={() => setShowHint(!showHint)}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              💡
            </motion.span>
            Hint: Click the bulb to reveal the code
            {showHint && (
              <motion.span 
                className="hint-close"
                onClick={() => setShowHint(false)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.span>
            )}
          </motion.p>
        </motion.div>

        <motion.div 
          className="password-hint-card"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: showHint ? 1 : 0, scale: showHint ? 1 : 0.8 }}
          transition={{ duration: 0.4 }}
          style={{ pointerEvents: showHint ? 'auto' : 'none' }}
        >
          <motion.div
            className="hint-decoration"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            🔑
          </motion.div>
          
          <h3>Secret Hint 🎯</h3>
          <p className="hint-text">Need a little help?</p>
          
          <motion.div 
            className="password-display"
            whileHover={{ scale: 1.05 }}
          >
            <span className="password-label">Password:</span>
            <code className="password-code">123456789</code>
          </motion.div>

          <p className="hint-footer">✨ Pro tip: Copy & Paste!</p>
        </motion.div>
      </motion.div>

      <div className="floating-emojis">
        {['🎈', '🎂', '🎉', '💝', '🌟', '❤️'].map((emoji, i) => (
          <motion.div
            key={i}
            className="float-emoji"
            animate={{
              y: [0, -20, 0],
              x: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${(i / 6) * 100}%`,
              top: `${Math.random() * 60}%`,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Login
