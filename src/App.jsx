import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './components/Login'
import Welcome from './components/Welcome'
import Tasks from './components/Tasks'
import Memories from './components/Memories'
import Memors from './components/Memors'
import CardReveal from './components/CardReveal'
import FinalWish from './components/FinalWish'
import './App.css'

function App() {
  const [userData, setUserData] = useState(() => {
    // Try to load from localStorage
    const saved = localStorage.getItem('birthdayUserData')
    return saved ? JSON.parse(saved) : null
  })
  const [isMuted, setIsMuted] = useState(true)

  const handleLogin = (data) => {
    setUserData(data)
    localStorage.setItem('birthdayUserData', JSON.stringify(data))
  }

  const handleLogout = () => {
    setUserData(null)
    localStorage.removeItem('birthdayUserData')
  }

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login onLogin={handleLogin} />} />
          <Route 
            path="/welcome" 
            element={userData ? <Welcome userData={userData} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/tasks" 
            element={userData ? <Tasks userData={userData} isMuted={isMuted} setIsMuted={setIsMuted} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/memories" 
            element={userData ? <Memories userData={userData} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/memors" 
            element={userData ? <Memors userData={userData} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/card-reveal" 
            element={userData ? <CardReveal userName={userData.name} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/final-wish" 
            element={userData ? <FinalWish userData={userData} onReplay={() => handleLogout()} /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
