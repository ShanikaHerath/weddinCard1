import React, { useMemo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#D4AF37', '#FFFBF0', '#C9D9D3', '#FFFFFF'];
const EMOJIS = ['✨', '🌸', '💕', '💍', '🥂'];
const SHAPES = ['circle', 'emoji', 'sparkle', 'heart'];

const Particle = ({ delay, duration, startX, startY, color, size, shape, rotation, blur, opacity, nonLinearX, nonLinearY, emoji }) => {
  const isHeart = shape === 'heart';
  const isEmoji = shape === 'emoji';
  const isSparkle = shape === 'sparkle';
  
  return (
    <motion.div
      style={{
        position: 'absolute',
        width: isEmoji ? 'auto' : size,
        height: isEmoji ? 'auto' : size,
        backgroundColor: (shape === 'circle') ? color : 'transparent',
        borderRadius: (shape === 'circle') ? '50%' : '0',
        left: `${startX}%`,
        top: `${startY}%`,
        zIndex: 1,
        filter: `blur(${blur}px)`,
        pointerEvents: 'auto',
        cursor: 'default',
        fontSize: isEmoji ? `${size}px` : 'inherit',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      animate={{
        y: nonLinearY,
        x: nonLinearX,
        rotateZ: [rotation, rotation + 360],
        rotateX: [0, 180, 360],
        opacity: [opacity * 0.4, opacity, opacity * 0.4], // Opacity breathing / sparkling
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: delay,
        opacity: {
          duration: duration * 0.3, // breathe faster than it floats
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay,
        }
      }}
      whileHover={{
        y: '-50vh', // Gravity inversion: shoot upwards on hover
        scale: 1.2,
        transition: { duration: 0.8, ease: 'easeOut' }
      }}
    >
      {isEmoji && emoji}
      {isHeart && (
        <svg viewBox="0 0 32 32" fill={color} style={{ width: size, height: size }}>
          <path d="M16 28.72l-1.45-1.3C9.4 22.8 6 19.71 6 15.93c0-3.08 2.42-5.5 5.5-5.5 1.74 0 3.41.81 4.5 2.09A6.015 6.015 0 0120.5 10.43c3.08 0 5.5 2.42 5.5 5.5 0 3.78-3.4 6.87-8.55 11.49L16 28.72z" />
        </svg>
      )}
      {isSparkle && (
        <svg viewBox="0 0 32 32" fill={color} style={{ width: size, height: size }}>
          <path d="M16 0l2.5 13.5L32 16l-13.5 2.5L16 32l-2.5-13.5L0 16l13.5-2.5L16 0z" />
        </svg>
      )}
    </motion.div>
  );
};

export const Field = ({ count = 30 }) => {
  const [vh, setVh] = useState(1000); // Default fallback
  const [responsiveCount, setResponsiveCount] = useState(count);

  useEffect(() => {
    const handleResize = () => {
      setVh(window.innerHeight);
      // Responsive Gravity: Scale down intensity on mobile
      setResponsiveCount(window.innerWidth < 768 ? Math.floor(count * 0.5) : count);
    };
    
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [count]);

  const particles = useMemo(() => {
    return Array.from({ length: responsiveCount }).map((_, i) => {
      // Layered Depth Illusion (Z-mapping)
      const z = Math.random(); 
      
      const size = 10 + (z * 30); // 10px to 40px
      const duration = 40 - (z * 25); // 40s (slow, far) to 15s (fast, near)
      const blur = (1 - z) * 3; // 3px blur (far) to 0px blur (near)
      const opacity = 0.4 + (z * 0.5); // 0.4 to 0.9
      
      const startX = Math.random() * 100;
      const startY = 100 + Math.random() * 20;

      // Organic, non-linear paths with occasional pauses
      const xOffset1 = (Math.random() - 0.5) * 80;
      const xOffset2 = (Math.random() - 0.5) * 120;
      const nonLinearX = [0, xOffset1, xOffset1, xOffset2, 0];
      const nonLinearY = [0, -vh * 0.4, -vh * 0.45, -vh * 0.8, -vh * 1.5]; // Slight pause

      return {
        id: i,
        delay: Math.random() * -40,
        duration,
        startX,
        startY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size,
        blur,
        opacity,
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        rotation: Math.random() * 360,
        nonLinearX,
        nonLinearY
      };
    });
  }, [responsiveCount, vh]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 100%)' }} />
      {/* Enable pointer events only on particles wrapper so they can be hovered */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}>
        {particles.map(p => (
          <Particle key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};
