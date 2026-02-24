import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import './Panda3DCake.css'

function Panda3DCake({ onClose }) {
  const containerRef = useRef(null)
  const [showWishes, setShowWishes] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0.8)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 4

    // Create Panda
    const pandaGroup = new THREE.Group()

    // Panda body (white sphere)
    const bodyGeometry = new THREE.SphereGeometry(0.6, 32, 32)
    const whiteMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff })
    const body = new THREE.Mesh(bodyGeometry, whiteMaterial)
    pandaGroup.add(body)

    // Panda head (white sphere on top)
    const headGeometry = new THREE.SphereGeometry(0.5, 32, 32)
    const head = new THREE.Mesh(headGeometry, whiteMaterial)
    head.position.y = 0.8
    head.castShadow = true
    pandaGroup.add(head)

    // Panda ears (black spheres)
    const earGeometry = new THREE.SphereGeometry(0.15, 20, 20)
    const blackMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 })
    
    const leftEar = new THREE.Mesh(earGeometry, blackMaterial)
    leftEar.position.set(-0.2, 1.2, 0.3)
    pandaGroup.add(leftEar)

    const rightEar = new THREE.Mesh(earGeometry, blackMaterial)
    rightEar.position.set(0.2, 1.2, 0.3)
    pandaGroup.add(rightEar)

    // Panda eyes (black circles)
    const eyeGeometry = new THREE.SphereGeometry(0.1, 20, 20)
    const leftEye = new THREE.Mesh(eyeGeometry, blackMaterial)
    leftEye.position.set(-0.15, 0.95, 0.45)
    pandaGroup.add(leftEye)

    const rightEye = new THREE.Mesh(eyeGeometry, blackMaterial)
    rightEye.position.set(0.15, 0.95, 0.45)
    pandaGroup.add(rightEye)

    scene.add(pandaGroup)

    // Create Cake
    const cakeGroup = new THREE.Group()

    // Cake base
    const cakeGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.6, 32)
    const cakeMaterial = new THREE.MeshPhongMaterial({ color: 0xff69b4 })
    const cake = new THREE.Mesh(cakeGeometry, cakeMaterial)
    cake.position.y = -0.8
    cakeGroup.add(cake)

    // Candles
    const candleGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8)
    const candleMaterial = new THREE.MeshPhongMaterial({ color: 0xffeb3b })
    
    for (let i = -2; i <= 2; i++) {
      const candle = new THREE.Mesh(candleGeometry, candleMaterial)
      candle.position.set(i * 0.3, -0.35, 0)
      cakeGroup.add(candle)
    }

    scene.add(cakeGroup)

    // Create knife
    const knifeGeometry = new THREE.BoxGeometry(0.05, 0.5, 0.02)
    const knifeMaterial = new THREE.MeshPhongMaterial({ color: 0xc0c0c0 })
    const knife = new THREE.Mesh(knifeGeometry, knifeMaterial)
    knife.position.set(-0.5, -0.6, 0.8)
    scene.add(knife)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
    scene.add(ambientLight)

    const spotLight = new THREE.SpotLight(0xff1493, 1.5)
    spotLight.position.set(5, 5, 5)
    scene.add(spotLight)

    const pointLight = new THREE.PointLight(0xffeb3b, 0.8)
    pointLight.position.set(0, 0.5, 2)
    scene.add(pointLight)

    // Animation
    let animationId
    let time = 0

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.01

      // Panda animation
      pandaGroup.rotation.y = Math.sin(time * 0.5) * 0.3
      pandaGroup.position.y = Math.sin(time * 0.8) * 0.2

      // Knife cutting animation
      knife.rotation.z = Math.sin(time) * 0.5
      knife.position.x = -0.5 + Math.sin(time * 0.8) * 0.3

      // Cake rotation
      cakeGroup.rotation.y += 0.005

      // Candle flicker
      candleMaterial.emissive.setHSL(0.15, 1, 0.3 + Math.sin(time * 3) * 0.1)

      renderer.render(scene, camera)
    }
    animate()

    // Show wishes after 2 seconds
    setTimeout(() => setShowWishes(true), 2000)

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
      scene.clear()
      renderer.dispose()
    }
  }, [])

  return (
    <motion.div
      className="panda-cake-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div ref={containerRef} className="panda-3d-viewer" />
      
      <motion.button
        className="close-panda-btn"
        onClick={onClose}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ✕
      </motion.button>

      <AnimatePresence>
        {showWishes && (
          <motion.div
            className="birthday-wishes-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="wishes-content"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <h1>🎉 Birthday Wishes 🎉</h1>
              
              <div className="wishes-list">
                <motion.div
                  className="wish-card"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <p>✨ May your dreams come true!</p>
                </motion.div>

                <motion.div
                  className="wish-card"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <p>💖 You deserve all the happiness!</p>
                </motion.div>

                <motion.div
                  className="wish-card"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <p>🌟 Keep smiling and shining!</p>
                </motion.div>

                <motion.div
                  className="wish-card"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <p>🎂 Every moment with you is special!</p>
                </motion.div>

                <motion.div
                  className="wish-card"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.0 }}
                >
                  <p>💕 Happy Birthday AKKA! 💕</p>
                </motion.div>
              </div>

              <motion.button
                className="close-wishes-btn"
                onClick={onClose}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Close & Enjoy 🎊
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Panda3DCake
