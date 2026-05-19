import React from 'react'
import { motion } from 'framer-motion'

const KineticLetter = ({ letter, index, hoveredIndex, setHoveredIndex, totalLetters }) => {
  const { char, color, scale, width } = letter
  
  // Calculate distance from hovered letter
  const distance = hoveredIndex !== null ? Math.abs(index - hoveredIndex) : 999
  
  // Determine movement direction based on position relative to hovered letter
  const getTransform = () => {
    if (hoveredIndex === null) return { x: 0, y: 0, rotate: 0, scale: 1 }
    
    if (index === hoveredIndex) {
      // Hovered letter moves outward dramatically
      const directions = [
        { x: 0, y: -60, rotate: -5 },
        { x: 40, y: -40, rotate: 8 },
        { x: -40, y: -40, rotate: -8 },
        { x: 50, y: 0, rotate: 6 },
        { x: -50, y: 0, rotate: -6 },
        { x: 0, y: 50, rotate: 4 },
        { x: 35, y: 35, rotate: -7 },
        { x: -35, y: 35, rotate: 7 },
      ]
      const direction = directions[index % directions.length]
      return { ...direction, scale: 1.15 }
    }
    
    // Nearby letters react
    if (distance === 1) {
      const isLeft = index < hoveredIndex
      return {
        x: isLeft ? -30 : 30,
        y: Math.random() > 0.5 ? -20 : 20,
        rotate: isLeft ? -4 : 4,
        scale: 1.05
      }
    }
    
    if (distance === 2) {
      const isLeft = index < hoveredIndex
      return {
        x: isLeft ? -15 : 15,
        y: Math.random() > 0.5 ? -10 : 10,
        rotate: isLeft ? -2 : 2,
        scale: 1.02
      }
    }
    
    // Distant letters have subtle movement
    if (distance <= 4) {
      return {
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 10,
        rotate: (Math.random() - 0.5) * 2,
        scale: 1
      }
    }
    
    return { x: 0, y: 0, rotate: 0, scale: 1 }
  }

  const transform = getTransform()

  return (
    <motion.div
      className="relative interactive-cursor"
      style={{
        width: `${width * 10}vw`,
        minWidth: `${width * 100}px`,
      }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      animate={{
        x: transform.x,
        y: transform.y,
        rotate: transform.rotate,
        scale: transform.scale * scale,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        mass: 0.8,
      }}
    >
      <motion.span
        className="block font-condensed font-black leading-none text-center"
        style={{
          color: color,
          fontSize: 'clamp(8rem, 20vw, 28rem)',
          letterSpacing: '-0.05em',
          textTransform: 'uppercase',
          fontStretch: 'ultra-condensed',
        }}
        whileHover={{
          scale: 1.05,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 10
        }}
      >
        {char}
      </motion.span>
      
      {/* Subtle shadow effect on hover */}
      {hoveredIndex === index && (
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1.1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          style={{
            filter: 'blur(20px)',
            backgroundColor: color,
          }}
        />
      )}
    </motion.div>
  )
}

export default KineticLetter
