import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Tetradic palette colors
const COLORS = ['#FFD1DC', '#D1FFEB', '#D1E8FF', '#FFE8D1'];
const SHAPES = ['circle', 'pill', 'heart', 'square'];

const Particle = ({ delay, duration, startX, startY, color, size, shape, rotation }) => {
  const isHeart = shape === 'heart';
  const isPill = shape === 'pill';
  
  return (
    <motion.div
      style={{
        position: 'absolute',
        width: size,
        height: isPill ? size * 2 : size,
        backgroundColor: isHeart ? 'transparent' : color,
        borderRadius: shape === 'circle' ? '50%' : isPill ? '9999px' : '4px',
        left: `${startX}%`,
        top: `${startY}%`,
        zIndex: 1,
        opacity: 0.8,
      }}
      animate={{
        y: [0, -window.innerHeight * 1.5],
        x: [0, (Math.random() - 0.5) * 200],
        rotate: [rotation, rotation + (Math.random() * 360 * (Math.random() > 0.5 ? 1 : -1))],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'linear',
        delay: delay,
      }}
    >
      {isHeart && (
        <svg viewBox="0 0 32 32" fill={color} style={{ width: '100%', height: '100%' }}>
          <path d="M16 28.72l-1.45-1.3C9.4 22.8 6 19.71 6 15.93c0-3.08 2.42-5.5 5.5-5.5 1.74 0 3.41.81 4.5 2.09A6.015 6.015 0 0120.5 10.43c3.08 0 5.5 2.42 5.5 5.5 0 3.78-3.4 6.87-8.55 11.49L16 28.72z" />
        </svg>
      )}
    </motion.div>
  );
};

export const AntiGravityField = ({ count = 30 }) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      delay: Math.random() * -20, // Start some immediately at different phases
      duration: 15 + Math.random() * 20, // Slow, dreamy float
      startX: Math.random() * 100,
      startY: 100 + Math.random() * 20, // Start below screen
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 20 + Math.random() * 60,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      rotation: Math.random() * 360,
    }));
  }, [count]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map(p => (
        <Particle key={p.id} {...p} />
      ))}
    </div>
  );
};
