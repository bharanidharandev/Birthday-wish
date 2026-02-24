import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import img1 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.20 PM.jpeg'
import img2 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.21 PM (1).jpeg'
import img3 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.21 PM.jpeg'
import img4 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.23 PM.jpeg'
import img5 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.24 PM.jpeg'
import img6 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.25 PM.jpeg'
import img7 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.26 PM.jpeg'
import img8 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.25 PM (1).jpeg'
import img9 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.26 PM (1).jpeg'
import img10 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.26 PM (2).jpeg'
import img11 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.27 PM (1).jpeg'
import img12 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.27 PM (2).jpeg'
import img13 from '../../Images/WhatsApp Image 2026-02-23 at 9.05.27 PM.jpeg'
import img14 from '../../Images/WhatsApp Image 2026-02-23 at 9.06.34 PM.jpeg'
import './Memors.css'

function Memors() {
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [translate, setTranslate] = useState({ x: 0, y: 0 })
  const gestureRef = useRef({
    pinching: false,
    dragging: false,
    initialDistance: 0,
    initialScale: 1,
    startMidpoint: { x: 0, y: 0 },
    startTranslate: { x: 0, y: 0 },
    dragStart: { x: 0, y: 0 },
  })

  const [photos] = useState([
    { id: 1, src: img1 },
    { id: 2, src: img2 },
    { id: 3, src: img3 },
    { id: 4, src: img4 },
    { id: 5, src: img5 },
    { id: 6, src: img6 },
    { id: 7, src: img7 },
    { id: 8, src: img8 },
    { id: 9, src: img9 },
    { id: 10, src: img10 },
    { id: 11, src: img11 },
    { id: 12, src: img12 },
    { id: 13, src: img13 },
    { id: 14, src: img14 },
  ])

  const handleBack = () => {
    navigate('/memories')
  }

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

  const clampTranslate = (nextX, nextY, scaleValue) => {
    if (scaleValue <= 1) return { x: 0, y: 0 }
    const maxX = ((window.innerWidth * scaleValue) - window.innerWidth) / 2
    const maxY = ((window.innerHeight * scaleValue) - window.innerHeight) / 2
    return {
      x: clamp(nextX, -maxX, maxX),
      y: clamp(nextY, -maxY, maxY),
    }
  }

  const getDistance = (touches) => {
    const [t1, t2] = touches
    const dx = t2.clientX - t1.clientX
    const dy = t2.clientY - t1.clientY
    return Math.hypot(dx, dy)
  }

  const getMidpoint = (touches) => ({
    x: (touches[0].clientX + touches[1].clientX) / 2,
    y: (touches[0].clientY + touches[1].clientY) / 2,
  })

  const resetZoom = () => {
    setZoom(1)
    setTranslate({ x: 0, y: 0 })
    gestureRef.current.pinching = false
    gestureRef.current.dragging = false
  }

  const openImage = (src) => {
    setSelectedImage(src)
    resetZoom()
  }

  const closeImage = () => {
    setSelectedImage(null)
    resetZoom()
  }

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const midpoint = getMidpoint(e.touches)
      gestureRef.current.pinching = true
      gestureRef.current.dragging = false
      gestureRef.current.initialDistance = getDistance(e.touches)
      gestureRef.current.initialScale = zoom
      gestureRef.current.startMidpoint = midpoint
      gestureRef.current.startTranslate = { ...translate }
      return
    }

    if (e.touches.length === 1 && zoom > 1) {
      gestureRef.current.dragging = true
      gestureRef.current.dragStart = {
        x: e.touches[0].clientX - translate.x,
        y: e.touches[0].clientY - translate.y,
      }
    }
  }

  const handleTouchMove = (e) => {
    if (gestureRef.current.pinching && e.touches.length === 2) {
      e.preventDefault()
      const distance = getDistance(e.touches)
      const scaleFactor = distance / gestureRef.current.initialDistance
      const nextScale = clamp(gestureRef.current.initialScale * scaleFactor, 1, 4)

      const midpoint = getMidpoint(e.touches)
      const deltaX = midpoint.x - gestureRef.current.startMidpoint.x
      const deltaY = midpoint.y - gestureRef.current.startMidpoint.y
      const nextX = gestureRef.current.startTranslate.x + deltaX
      const nextY = gestureRef.current.startTranslate.y + deltaY
      const clamped = clampTranslate(nextX, nextY, nextScale)

      setZoom(nextScale)
      setTranslate(clamped)
      return
    }

    if (gestureRef.current.dragging && e.touches.length === 1 && zoom > 1) {
      e.preventDefault()
      const nextX = e.touches[0].clientX - gestureRef.current.dragStart.x
      const nextY = e.touches[0].clientY - gestureRef.current.dragStart.y
      setTranslate(clampTranslate(nextX, nextY, zoom))
    }
  }

  const handleTouchEnd = (e) => {
    if (e.touches.length < 2) {
      gestureRef.current.pinching = false
    }
    if (e.touches.length === 0) {
      gestureRef.current.dragging = false
      if (zoom <= 1.01) {
        resetZoom()
      }
    }
  }

  return (
    <div className="memors-page">
      <div className="memors-header">
        <button className="btn-back" onClick={handleBack}>
          {'<- Back'}
        </button>
        <h1 className="memors-title">Our Memories Together</h1>
        <div style={{ width: '60px' }}></div>
      </div>

      <p className="memors-subtitle">Tap any photo to open it in full screen</p>

      <div className="memors-grid">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="memor-photo-card"
            onClick={() => openImage(photo.src)}
          >
            <div className="photo-image-wrapper">
              <img
                src={photo.src}
                alt={`memory-${photo.id}`}
                className="photo-image"
                onError={(e) => {
                  e.target.src = img14
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="fullscreen-image-overlay" onClick={closeImage}>
          <button
            className="fullscreen-close-side"
            onClick={closeImage}
            aria-label="Close full screen image"
          >
            Close x
          </button>
          <img
            src={selectedImage}
            alt="Full screen memory"
            className="fullscreen-image"
            style={{
              transform: `translate3d(${translate.x}px, ${translate.y}px, 0) scale(${zoom})`,
            }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          />
        </div>
      )}

      <div className="birthday-quotes-section">
        <h2 className="quotes-title">Birthday Wishes</h2>
        <div className="quotes-container">
          <div className="quote-card">
            <p className="quote-text">"Birthdays are a new start, a fresh beginning, and a chance to pursue new endeavors with new aims."</p>
          </div>
          <div className="quote-card">
            <p className="quote-text">"Another year older, another year wiser, another year to make your dreams come true!"</p>
          </div>
          <div className="quote-card">
            <p className="quote-text">"Your life is a gift. Your story is a blessing. Your journey is inspiring. Have the happiest of birthdays!"</p>
          </div>
        </div>
      </div>

      <div className="memors-footer">
        <button className="btn-next-reveal" onClick={() => navigate('/card-reveal')}>
          Special Birthday Card Reveal
        </button>
        <button className="btn-skip-to-tasks" onClick={() => navigate('/tasks')}>
          {'Skip to Challenges ->'}
        </button>
      </div>
    </div>
  )
}

export default Memors
