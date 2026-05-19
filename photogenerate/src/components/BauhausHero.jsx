import React, { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import KineticLetter from './KineticLetter'

const BauhausHero = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const containerRef = useRef(null)
  
  // Cursor parallax effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    // Subtle parallax movement
    mouseX.set((e.clientX - centerX) * 0.02)
    mouseY.set((e.clientY - centerY) * 0.02)
  }

  // Define letters with individual colors and styles
  const letters = [
    // CREATIVE
    { char: 'C', color: '#D72638', scale: 1.0, width: 0.85 },
    { char: 'R', color: '#1B4DDA', scale: 1.05, width: 0.9 },
    { char: 'E', color: '#F4C542', scale: 0.95, width: 0.75 },
    { char: 'A', color: '#2A9D8F', scale: 1.1, width: 0.95 },
    { char: 'T', color: '#F97316', scale: 1.0, width: 0.7 },
    { char: 'I', color: '#121212', scale: 1.0, width: 0.4 },
    { char: 'V', color: '#8C3B2A', scale: 1.05, width: 0.9 },
    { char: 'E', color: '#7A8B52', scale: 0.95, width: 0.75 },
  ]

  const letters2 = [
    // HEADS
    { char: 'H', color: '#1B4DDA', scale: 1.05, width: 0.95 },
    { char: 'E', color: '#D72638', scale: 1.0, width: 0.75 },
    { char: 'A', color: '#F4C542', scale: 1.1, width: 0.95 },
    { char: 'D', color: '#2A9D8F', scale: 1.0, width: 0.9 },
    { char: 'S', color: '#F97316', scale: 1.05, width: 0.85 },
  ]

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-gray"
      onMouseMove={handleMouseMove}
    >
      {/* First Word: CREATIVE */}
      <motion.div 
        className="flex items-end justify-center mb-4 no-select"
        style={{ x, y }}
      >
        {letters.map((letter, index) => (
          <KineticLetter
            key={`creative-${index}`}
            letter={letter}
            index={index}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            totalLetters={letters.length}
          />
        ))}
      </motion.div>

      {/* Second Word: HEADS */}
      <motion.div 
        className="flex items-end justify-center no-select"
        style={{ x: x, y: y }}
      >
        {letters2.map((letter, index) => (
          <KineticLetter
            key={`heads-${index}`}
            letter={letter}
            index={index + letters.length}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            totalLetters={letters2.length}
          />
        ))}
      </motion.div>

      {/* Subtle decorative elements */}
      <motion.div
        className="absolute bottom-12 left-12 w-16 h-16 rounded-full bg-crimson opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div
        className="absolute top-12 right-12 w-12 h-12 bg-royal-blue opacity-20"
        animate={{
          rotate: [0, -180, -360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  )
}

export default BauhausHero
