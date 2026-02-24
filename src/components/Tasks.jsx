import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Tasks.css'

const tasks = [
  {
    id: 1,
    title: 'The Funny Question',
    question: 'What do you think makes a birthday special?',
    options: ['Cake (obviously)', 'The people around you', 'Getting older (yay?)', 'All of the above!'],
    correct: 3,
    messages: {
      wrong: ["Almost! But the best part is having YOU here! 🥺", "Close! But friendship is the real gift! 💝"],
      correct: ["Exactly! Birthdays are about moments with loved ones! 🎉", "You got it! Life is better with people who care! ❤️"]
    }
  },
  {
    id: 2,
    title: 'The Heart Challenge',
    question: '❤️ How many times can you click the heart in 5 seconds? (minimum 10 clicks)',
    type: 'click-challenge',
    target: 10,
    messages: {
      wrong: ["Almost there! Let's try again! Your love is strong but needs more energy! 💪", "Not quite! Click faster! 🚀"],
      correct: ["Amazing! Your heart is FULL OF LOVE! 💖💖💖", "Wow! That's some serious love energy! ✨❤️"]
    }
  },
  {
    id: 3,
    title: 'The Guessing Game',
    question: 'What year were you born? (guess within ±1 year)',
    type: 'number-guess',
    actualYear: 2000,
    tolerance: 1,
    numbers: [1998, 1999, 2000, 2001, 2002],
    messages: {
      wrong: ["Not quite! Try another year! 🎯", "Hmm, that's not it! Think carefully! 🤔"],
      correct: ["BINGO! You remembered! 🎊", "Perfect guess! Your memory is sharp! 🧠✨"]
    }
  },
  {
    id: 4,
    title: 'The Treat Question',
    question: 'What\'s your favorite birthday treat? 🎂',
    options: ['Cake 🎂', 'Ice Cream 🍦', 'Chocolate 🍫', 'All of the above! 😋'],
    correct: 3,
    messages: {
      wrong: ["Good choice! But honestly, all treats are great! 😄", "Nice taste! Though we love everything! 🤤"],
      correct: ["YES! A person of true taste! 🎉", "Perfect answer! You deserve all the treats! 🍰✨"]
    }
  },
  {
    id: 5,
    title: 'The Lucky Number',
    question: 'Pick your lucky number (1-10) 🍀',
    type: 'number-guess',
    actualYear: 7,
    tolerance: 2,
    numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    messages: {
      wrong: ["Ooh, close! But try another number! 🎲", "Not quite! Keep trying! Your luck is coming! ✨"],
      correct: ["JACKPOT! That's your lucky number! 🍀🎊", "Amazing! Lady luck is on your side! 🌟"]
    }
  }
]

function Tasks({ userData, onLogout }) {
  const navigate = useNavigate()
  const [currentTask, setCurrentTask] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showPopup, setShowPopup] = useState(false)
  const [popupMessage, setPopupMessage] = useState('')
  const [popupEmoji, setPopupEmoji] = useState('')
  const [isCorrect, setIsCorrect] = useState(false)

  const task = tasks[currentTask]
  const progressPercentage = ((currentTask + 1) / tasks.length) * 100

  const handleAnswer = (optionIndex) => {
    const correct = optionIndex === task.correct
    const messages = correct ? task.messages.correct : task.messages.wrong
    const randomMessage = messages[Math.floor(Math.random() * messages.length)]
    const emoji = correct ? '✅' : '❌'

    setPopupMessage(randomMessage)
    setPopupEmoji(emoji)
    setIsCorrect(correct)
    setShowPopup(true)

    if (correct) {
      setAnswers({ ...answers, [currentTask]: true })
    }
  }

  const handleClickChallenge = () => {
    const heartButton = document.getElementById('heart-challenge-btn')
    let clicks = 0

    if (!heartButton) return

    const interval = setInterval(() => {
      clicks++
      heartButton.style.transform = `scale(${1 + clicks * 0.02})`
    }, 100)

    setTimeout(() => {
      clearInterval(interval)
      const correct = clicks >= task.target
      const messages = correct ? task.messages.correct : task.messages.wrong
      const randomMessage = messages[Math.floor(Math.random() * messages.length)]
      const emoji = correct ? '✅' : '❌'

      setPopupMessage(`${randomMessage}\n(${clicks} clicks)`)
      setPopupEmoji(emoji)
      setIsCorrect(correct)
      setShowPopup(true)

      if (correct) {
        setAnswers({ ...answers, [currentTask]: true })
      }
    }, 5000)
  }

  const handleNumberGuess = (year) => {
    const difference = Math.abs(year - task.actualYear)
    const correct = difference <= task.tolerance

    const messages = correct ? task.messages.correct : task.messages.wrong
    const randomMessage = messages[Math.floor(Math.random() * messages.length)]
    const emoji = correct ? '✅' : '❌'

    setPopupMessage(randomMessage)
    setPopupEmoji(emoji)
    setIsCorrect(correct)
    setShowPopup(true)

    if (correct) {
      setAnswers({ ...answers, [currentTask]: true })
    }
  }

  const handleNextTask = () => {
    setShowPopup(false)
    if (currentTask < tasks.length - 1) {
      setCurrentTask(currentTask + 1)
    } else {
      navigate('/memories')
    }
  }

  const handleCancel = () => {
    setShowPopup(false)
  }

  return (
    <motion.div
      className="tasks-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <motion.div className="tasks-container" key={currentTask} initial={{ x: 100 }} animate={{ x: 0 }}>
        <motion.div className="task-card">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="progress-indicator"
          >
            Task {currentTask + 1} / {tasks.length}
          </motion.div>

          <motion.h2 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            {task.title}
          </motion.h2>

          <motion.p className="task-question" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            {task.question}
          </motion.p>

          {task.type === undefined && (
            <motion.div className="options" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {task.options.map((option, index) => (
                <motion.button
                  key={index}
                  className="option-btn"
                  onClick={() => handleAnswer(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {option}
                </motion.button>
              ))}
            </motion.div>
          )}

          {task.type === 'click-challenge' && (
            <motion.div className="click-challenge" initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <p className="challenge-timer">Click as fast as you can in 5 seconds!</p>
              <motion.button
                id="heart-challenge-btn"
                className="heart-btn"
                onClick={handleClickChallenge}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ❤️
              </motion.button>
              <p className="challenge-hint">Click the heart to start!</p>
            </motion.div>
          )}

          {task.type === 'number-guess' && (
            <motion.div className="number-guess" initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <div className="year-inputs">
                {task.numbers.map((number) => (
                  <motion.button
                    key={number}
                    className="year-btn"
                    onClick={() => handleNumberGuess(number)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {number}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="popup-content"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              <div className="popup-emoji">{popupEmoji}</div>
              <p>{popupMessage}</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
                <motion.button
                  className="btn-cancel"
                  onClick={handleCancel}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Cancel ✕
                </motion.button>
                <motion.button
                  className="btn-next"
                  onClick={handleNextTask}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next ➜
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Tasks
            