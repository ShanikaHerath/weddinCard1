import React from 'react';
import { motion } from 'framer-motion';

const FloatingText = ({ text, delayOffset = 0 }) => {
  return (
    <span style={{ display: 'inline-block' }}>
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          animate={{
            y: [0, -10 - Math.random() * 10, 0],
            rotateZ: [0, (Math.random() - 0.5) * 6, 0], // Subtle Tilt
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delayOffset + Math.random() * 2, // Non-linear delay
          }}
          whileHover={{
            y: -40, // Interactive Gravity Inversion
            rotateZ: 0,
            scale: 1.1,
            color: 'var(--color-pink)',
            transition: { duration: 0.4, ease: 'easeOut' }
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

export const HeroText = () => {
  return (
    <div className="swiss-container">
      {/* Swiss grid is 12 cols, we span parts of it asymmetrically */}
      
      {/* Top Left: Date/Location */}
      <motion.div 
        style={{ gridColumn: '1 / span 3', gridRow: '1', pointerEvents: 'auto' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          whileHover={{ y: -20, transition: { duration: 0.3 } }}
        >
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
            October 24, 2026
          </p>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '4px', fontWeight: 400 }}>
            Zurich, Switzerland
          </p>
        </motion.div>
      </motion.div>

      {/* Center/Right: Main Names (Hero) */}
      <motion.div 
        style={{ gridColumn: '5 / span 8', gridRow: '2', marginTop: '10vh', pointerEvents: 'auto' }}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // smooth ease out
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        >
          <h1 style={{ letterSpacing: '0.05em', margin: 0, lineHeight: 1.1, fontWeight: 700 }}>
            <FloatingText text="ELARA" delayOffset={0} />
          </h1>
          <h1 style={{ letterSpacing: '0.05em', margin: 0, lineHeight: 1.1, color: 'var(--color-text-muted)', fontWeight: 700 }}>
            <FloatingText text="& JULIAN" delayOffset={1} />
          </h1>
        </motion.div>
      </motion.div>

      {/* Bottom Right: Invitation Note */}
      <motion.div 
        style={{ gridColumn: '9 / span 4', gridRow: '3', marginTop: '20vh', alignSelf: 'end', pointerEvents: 'auto' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          whileHover={{ y: -25, transition: { duration: 0.4 } }}
        >
          <p style={{ fontWeight: 400, lineHeight: 1.5 }}>
            Join us as we celebrate love, suspended in time and drifting into our new beginning.
          </p>
          <motion.button 
            style={{
              marginTop: '2rem',
              padding: '1rem 2rem',
              background: 'var(--color-blue)', // Gold
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              fontFamily: 'var(--font-body)', // Poppins
              fontSize: '1rem',
              fontWeight: 500,
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(212, 175, 55, 0.3)',
            }}
            whileHover={{ y: -10, scale: 1.05, boxShadow: '0 8px 20px rgba(212, 175, 55, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            RSVP
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};
