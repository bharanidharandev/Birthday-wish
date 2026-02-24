import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import './CakeCutAnimation.css'

function CakeCutAnimation({ onClose }) {
  const containerRef = useRef(null)
  const [showCelebration, setShowCelebration] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0.7)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 4

    // Create main cake (layered)
    const cakeGroup = new THREE.Group()

    // Bottom layer
    const layer1Geometry = new THREE.CylinderGeometry(1, 1, 0.5, 32)
    const cakeMaterial = new THREE.MeshPhongMaterial({ color: 0xd4536f })
    const layer1 = new THREE.Mesh(layer1Geometry, cakeMaterial)
    layer1.position.y = -0.3
    layer1.castShadow = true
    cakeGroup.add(layer1)

    // Middle layer
    const layer2Geometry = new THREE.CylinderGeometry(0.8, 0.8, 0.5, 32)
    const layer2Material = new THREE.MeshPhongMaterial({ color: 0xffc0cb })
    const layer2 = new THREE.Mesh(layer2Geometry, layer2Material)
    layer2.position.y = 0.3
    layer2.castShadow = true
    cakeGroup.add(layer2)

    // Top layer
    const layer3Geometry = new THREE.CylinderGeometry(0.6, 0.6, 0.5, 32)
    const layer3Material = new THREE.MeshPhongMaterial({ color: 0xff69b4 })
    const layer3 = new THREE.Mesh(layer3Geometry, layer3Material)
    layer3.position.y = 0.9
    layer3.castShadow = true
    cakeGroup.add(layer3)

    // Create candles
    for (let i = -2; i <= 2; i++) {
      const candleGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.4, 16)
      const candleMaterial = new THREE.MeshPhongMaterial({ color: 0xffd700 })
      const candle = new THREE.Mesh(candleGeometry, candleMaterial)
      candle.position.set(i * 0.3, 1.2, 0)
      cakeGroup.add(candle)

      // Flame
      const flameGeometry = new THREE.ConeGeometry(0.06, 0.3, 8)
      const flameMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xff4500,
        emissive: 0xff1493
      })
      const flame = new THREE.Mesh(flameGeometry, flameMaterial)
      flame.position.set(i * 0.3, 1.55, 0)
      flame.userData.originalY = 1.55
      cakeGroup.add(flame)
    }

    scene.add(cakeGroup)

    // Create plate
    const plateGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.1, 32)
    const plateMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff })
    const plate = new THREE.Mesh(plateGeometry, plateMaterial)
    plate.position.y = -1.05
    scene.add(plate)

    // Create knife
    const knifeHandle = new THREE.BoxGeometry(0.15, 0.08, 0.4)
    const handleMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 })
    const handle = new THREE.Mesh(knifeHandle, handleMaterial)
    handle.position.set(-1.2, 0.3, 0)
    handle.castShadow = true

    const knifeBlade = new THREE.BoxGeometry(0.05, 0.01, 0.6)
    const bladeMaterial = new THREE.MeshPhongMaterial({ color: 0xc0c0c0 })
    const blade = new THREE.Mesh(knifeBlade, bladeMaterial)
    blade.position.set(-1, 0.35, 0)
    blade.castShadow = true

    const knifeGroup = new THREE.Group()
    knifeGroup.add(handle)
    knifeGroup.add(blade)
    scene.add(knifeGroup)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)

    const spotLight = new THREE.SpotLight(0xffffff, 1)
    spotLight.position.set(3, 3, 3)
    spotLight.castShadow = true
    scene.add(spotLight)

    const flameLight = new THREE.PointLight(0xff1493, 0.5)
    flameLight.position.set(0, 1.5, 0)
    scene.add(flameLight)

    // Animation
    let animationId
    let time = 0
    let cuttingPhase = 0

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.02

      // Cake rotation
      cakeGroup.rotation.y += 0.003

      // Candle flicker
      cakeGroup.children.forEach((child, index) => {
        if (child.userData.isCake) return
        if (index > 11) { // Flames start at index 12 (after 3 layers + candles)
          const flameIndex = index - 12
          child.scale.y = 1 + Math.sin(time * 3 + flameIndex) * 0.3
          child.scale.x = 1 + Math.cos(time * 2.5 + flameIndex) * 0.1
        }
      })

      // Knife cutting animation
      if (cuttingPhase < 100) {
        const progress = cuttingPhase / 100
        knifeGroup.rotation.z = progress * Math.PI * 0.3
        knifeGroup.position.x = -1.2 + progress * 1
        cuttingPhase += 1
      } else if (cuttingPhase < 150) {
        // Knife retracting
        const progress = (cuttingPhase - 100) / 50
        knifeGroup.rotation.z = Math.PI * 0.3 * (1 - progress)
        knifeGroup.position.x = -0.2 - progress * 1
        cuttingPhase += 1

        if (cuttingPhase === 150) {
          setShowCelebration(true)
        }
      } else {
        knifeGroup.rotation.z = 0
        knifeGroup.position.x = -1.2
        cuttingPhase = 0
      }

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
      renderer.dispose()
    }
  }, [])

  return (
    <motion.div
      className="cake-cut-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div ref={containerRef} className="cake-cut-viewer" />
      
      <motion.button
        className="close-cake-btn"
        onClick={onClose}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ✕
      </motion.button>

      <AnimatePresence>
        {showCelebration && (
          <motion.div
            className="celebration-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="celebration-content"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <h1>🎉 Cake Cutting Complete! 🎉</h1>
              
              <div className="celebration-emojis">
                <motion.span
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  🎂
                </motion.span>
                <motion.span
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                >
                  🎉
                </motion.span>
                <motion.span
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                >
                  💕
                </motion.span>
              </div>

              <p>What a wonderful moment! Making memories together! ✨</p>

              <motion.button
                className="celebration-close-btn"
                onClick={onClose}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Memories
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="cake-instruction"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p>Watch me cut the birthday cake... 🎂✨</p>
      </motion.div>
    </motion.div>
  )
}

export default CakeCutAnimation
