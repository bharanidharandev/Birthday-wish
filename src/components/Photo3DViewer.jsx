import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'

function Photo3DViewer({ photo, onClose }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0.9)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 2.5

    // Create plane with photo
    const textureLoader = new THREE.TextureLoader()
    const texture = textureLoader.load(
      photo.url,
      undefined,
      undefined,
      () => {
        // Fallback texture if image fails
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 256
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ff1493'
        ctx.fillRect(0, 0, 256, 256)
        ctx.fillStyle = 'white'
        ctx.font = '20px Arial'
        ctx.fillText(photo.title, 50, 128)
        return new THREE.CanvasTexture(canvas)
      }
    )

    const geometry = new THREE.PlaneGeometry(2, 2)
    const material = new THREE.MeshPhongMaterial({ map: texture })
    const photoMesh = new THREE.Mesh(geometry, material)
    scene.add(photoMesh)

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xff1493, 0.6)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    // Animation
    let animationId
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      photoMesh.rotation.x += 0.003
      photoMesh.rotation.y += 0.005
      photoMesh.scale.x = 0.95 + Math.sin(Date.now() * 0.001) * 0.05
      photoMesh.scale.y = 0.95 + Math.cos(Date.now() * 0.001) * 0.05
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
      containerRef.current?.removeChild(renderer.domElement)
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    }
  }, [photo])

  return (
    <motion.div
      className="photo-3d-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div ref={containerRef} className="photo-3d-viewer" />
      
      <motion.button
        className="close-3d-btn"
        onClick={onClose}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ✕
      </motion.button>

      <motion.div
        className="photo-3d-info"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2>{photo.title}</h2>
        <p>{photo.date}</p>
      </motion.div>
    </motion.div>
  )
}

export default Photo3DViewer
