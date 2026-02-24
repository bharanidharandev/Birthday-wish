import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function Login3DBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 3

    // Create floating balloons
    const balloons = []
    const balloonColors = [0xff1493, 0xff69b4, 0xffb6c1, 0xffc0cb, 0xff6b9d]

    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.SphereGeometry(0.3, 32, 32)
      const material = new THREE.MeshPhongMaterial({ color: balloonColors[i % balloonColors.length] })
      const balloon = new THREE.Mesh(geometry, material)
      
      balloon.position.set(
        Math.random() * 8 - 4,
        Math.random() * 6 - 3,
        Math.random() * 3 - 1.5
      )
      
      balloon.velocity = {
        x: (Math.random() - 0.5) * 0.01,
        y: Math.random() * 0.01 + 0.005,
        z: (Math.random() - 0.5) * 0.01
      }

      scene.add(balloon)
      balloons.push(balloon)
    }

    // Create floating cake slices (cubes)
    const cakes = []
    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.BoxGeometry(0.4, 0.4, 0.4)
      const material = new THREE.MeshPhongMaterial({ color: 0xffd700 })
      const cake = new THREE.Mesh(geometry, material)
      
      cake.position.set(
        Math.random() * 8 - 4,
        Math.random() * 6 - 3,
        Math.random() * 3 - 1.5
      )
      
      cake.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )
      
      cake.velocity = {
        x: (Math.random() - 0.5) * 0.008,
        y: Math.random() * 0.008,
        z: (Math.random() - 0.5) * 0.008
      }
      
      cake.rotationVelocity = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02
      }

      scene.add(cake)
      cakes.push(cake)
    }

    // Create floating hearts
    const hearts = []
    for (let i = 0; i < 6; i++) {
      const geometry = new THREE.SphereGeometry(0.2, 32, 32)
      const material = new THREE.MeshPhongMaterial({ color: 0xff1493, emissive: 0xff1493 })
      const heart = new THREE.Mesh(geometry, material)
      
      heart.position.set(
        Math.random() * 8 - 4,
        Math.random() * 6 - 3,
        Math.random() * 3 - 1.5
      )
      
      heart.velocity = {
        x: (Math.random() - 0.5) * 0.006,
        y: Math.random() * 0.006 + 0.002,
        z: (Math.random() - 0.5) * 0.006
      }

      scene.add(heart)
      hearts.push(heart)
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xff1493, 0.8)
    pointLight1.position.set(5, 5, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xff69b4, 0.6)
    pointLight2.position.set(-5, -5, 5)
    scene.add(pointLight2)

    // Animation loop
    let animationId
    let time = 0

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.01

      // Animate balloons
      balloons.forEach((balloon, index) => {
        balloon.position.x += balloon.velocity.x
        balloon.position.y += balloon.velocity.y
        balloon.position.z += balloon.velocity.z

        balloon.scale.x = 1 + Math.sin(time + index) * 0.1
        balloon.scale.y = 1 + Math.sin(time + index) * 0.1

        // Wrap around
        if (balloon.position.x > 5) balloon.position.x = -5
        if (balloon.position.x < -5) balloon.position.x = 5
        if (balloon.position.y > 4) balloon.position.y = -4
        if (balloon.position.y < -4) balloon.position.y = 4

        balloon.rotation.x += 0.001
        balloon.rotation.y += 0.002
      })

      // Animate cakes
      cakes.forEach((cake) => {
        cake.position.x += cake.velocity.x
        cake.position.y += cake.velocity.y
        cake.position.z += cake.velocity.z

        cake.rotation.x += cake.rotationVelocity.x
        cake.rotation.y += cake.rotationVelocity.y
        cake.rotation.z += cake.rotationVelocity.z

        // Wrap around
        if (cake.position.x > 5) cake.position.x = -5
        if (cake.position.x < -5) cake.position.x = 5
        if (cake.position.y > 4) cake.position.y = -4
        if (cake.position.y < -4) cake.position.y = 4
      })

      // Animate hearts
      hearts.forEach((heart, index) => {
        heart.position.x += heart.velocity.x
        heart.position.y += heart.velocity.y
        heart.position.z += heart.velocity.z

        heart.scale.x = 1 + Math.sin(time * 2 + index) * 0.15
        heart.scale.y = 1 + Math.sin(time * 2 + index) * 0.15

        // Wrap around
        if (heart.position.x > 5) heart.position.x = -5
        if (heart.position.x < -5) heart.position.x = 5
        if (heart.position.y > 4) heart.position.y = -4
        if (heart.position.y < -4) heart.position.y = 4

        heart.rotation.z += 0.03
      })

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

  return <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />
}

export default Login3DBackground
