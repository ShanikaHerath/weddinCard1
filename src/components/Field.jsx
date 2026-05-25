import React, { useMemo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#D4AF37', '#F3E5AB', '#DAA520'];
const EMOJIS = ['✨', '❖', '✧', '✦'];
const SHAPES = ['circle', 'emoji', 'sparkle'];

const Particle = ({ delay, duration, startX, startY, color, size, shape, rotation, blur, opacity, nonLinearX, nonLinearY, emoji }) => {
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
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      animate={{
        y: nonLinearY,
        x: nonLinearX,
        rotateZ: [rotation, rotation + 180],
        opacity: [opacity * 0.3, opacity, opacity * 0.3], // Slow, elegant breathing
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: delay,
        opacity: {
          duration: duration * 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay,
        }
      }}
      whileHover={{
        scale: 1.5,
        opacity: 1,
        transition: { duration: 1.5, ease: 'easeOut' }
      }}
    >
      {isEmoji && emoji}
      {isSparkle && (
        <svg viewBox="0 0 32 32" fill={color} style={{ width: size, height: size }}>
          <path d="M16 0l2.5 13.5L32 16l-13.5 2.5L16 32l-2.5-13.5L0 16l13.5-2.5L16 0z" />
        </svg>
      )}
    </motion.div>
  );
};

export const Field = ({ count = 25 }) => {
  const [vh, setVh] = useState(1000);
  const [responsiveCount, setResponsiveCount] = useState(count);

  useEffect(() => {
    const handleResize = () => {
      setVh(window.innerHeight);
      setResponsiveCount(window.innerWidth < 768 ? Math.floor(count * 0.6) : count);
    };
    
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [count]);

  const particles = useMemo(() => {
    return Array.from({ length: responsiveCount }).map((_, i) => {
      const z = Math.random(); 
      
      const size = 5 + (z * 15); // Smaller, more subtle particles 5px to 20px
      const duration = 60 - (z * 30); // Very slow: 60s to 30s
      const blur = (1 - z) * 2; // subtle blur
      const opacity = 0.2 + (z * 0.4); // 0.2 to 0.6
      
      const startX = Math.random() * 100;
      const startY = 100 + Math.random() * 20;

      // Very subtle horizontal drift, mainly moving up slowly
      const xOffset1 = (Math.random() - 0.5) * 20;
      const xOffset2 = (Math.random() - 0.5) * 40;
      const nonLinearX = [0, xOffset1, xOffset1, xOffset2, 0];
      const nonLinearY = [0, -vh * 0.5, -vh * 1.0, -vh * 1.5];

      return {
        id: i,
        delay: Math.random() * -60,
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
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}>
        {particles.map(p => (
          <Particle key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

