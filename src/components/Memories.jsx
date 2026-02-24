import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import './Memories.css'

function Memories({ userData, onLogout }) {
  const navigate = useNavigate()
  const [selectedMemory, setSelectedMemory] = useState(null)
  const [imageLoaded, setImageLoaded] = useState({})

  const memories = [
    {
      id: 1,
      name: 'Birthday Cake Moment',
      emoji: '🎂',
      date: 'Every Year',
      caption: 'Birthday cakes and sweet moments together',
      color: '#ffecf0',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop&crop=faces'
    },

    {
      id: 5,
      name: 'Special Gift',
      emoji: '🎁',
      date: 'Special Moments',
      caption: 'The gift of your presence means everything',
      color: '#e6f7ff',
      img: 'https://images.unsplash.com/photo-1549465220-1a2ca22486ff?w=500&h=500&fit=crop&crop=faces'
    },
    {
      id: 6,
      name: 'Dreams Come True',
      emoji: '💫',
      date: 'Dreams Come True',
      caption: 'Making wishes on stars with you forever',
      color: '#e6ccff',
      img: 'https://images.unsplash.com/photo-1450849338144-642f1b1e6d5b?w=500&h=500&fit=crop&crop=faces'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  const handleMemoryClick = (memory) => {
    setSelectedMemory(memory)
  }

  const handleImageLoad = (id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }))
  }

  const handleImageError = (id) => {
    setImageLoaded(prev => ({ ...prev, [id]: false }))
  }

  const handleViewPhotos = () => {
    navigate('/memors')
  }

  const handleContinue = () => {
    navigate('/final-wish')
  }

  return (
    <motion.div
      className="memories-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.h1 className="memories-title" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        Our Memories Together 💝
      </motion.h1>

      <motion.p className="memories-subtitle" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
        Every moment with you is special...
      </motion.p>

      <motion.div
        className="memories-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            className="memory-card"
            style={{ backgroundColor: memory.color }}
            variants={itemVariants}
            whileHover={{ scale: 1.05, rotateZ: 2 }}
            onClick={() => handleMemoryClick(memory)}
            layoutId={`memory-${memory.id}`}
          >
            <div className="memory-image-container">
              {imageLoaded[memory.id] !== false ? (
                <motion.img 
                  src={memory.img} 
                  alt={memory.name}
                  className="memory-image"
                  onLoad={() => handleImageLoad(memory.id)}
                  onError={() => handleImageError(memory.id)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: imageLoaded[memory.id] ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                />
              ) : null}
              <motion.div 
                className="memory-placeholder"
                animate={{ opacity: imageLoaded[memory.id] === false ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {memory.emoji}
              </motion.div>
            </div>
            <motion.div
              className="memory-emoji"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
            >
              {memory.emoji}
            </motion.div>
            <h3 className="memory-name">{memory.name}</h3>
            <h4>{memory.date}</h4>
            <p>{memory.caption}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        className="btn-next"
        onClick={handleViewPhotos}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Next ➜
      </motion.button>

      {selectedMemory && (
        <motion.div
          className="memory-detail-overlay"
          onClick={() => setSelectedMemory(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="memory-detail-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ backgroundColor: selectedMemory.color }}
          >
            <div className="detail-image-container">
              {imageLoaded[selectedMemory.id] !== false ? (
                <motion.img 
                  src={selectedMemory.img} 
                  alt={selectedMemory.name}
                  className="detail-image"
                  onLoad={() => handleImageLoad(selectedMemory.id)}
                  onError={() => handleImageError(selectedMemory.id)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : null}
              <motion.div 
                className="detail-placeholder"
                animate={{ opacity: imageLoaded[selectedMemory.id] === false ? 1 : 0 }}
              >
                {selectedMemory.emoji}
              </motion.div>
            </div>
            <div className="detail-emoji">{selectedMemory.emoji}</div>
            <h2>{selectedMemory.date}</h2>
            <p>{selectedMemory.caption}</p>
            <button onClick={() => setSelectedMemory(null)} className="btn-close">Close ✕</button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Memories
