import React from 'react';
import { motion } from 'framer-motion';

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
        <p style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
          October 24, 2026
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
          Zurich, Switzerland
        </p>
      </motion.div>

      {/* Center/Right: Main Names (Hero) */}
      <motion.div 
        style={{ gridColumn: '5 / span 8', gridRow: '2', marginTop: '10vh', pointerEvents: 'auto' }}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // smooth ease out
      >
        <h1 style={{ fontSize: 'clamp(4rem, 10vw, 10rem)', letterSpacing: '-0.04em', margin: 0, lineHeight: 0.9 }}>
          ELARA
        </h1>
        <h1 style={{ fontSize: 'clamp(4rem, 10vw, 10rem)', letterSpacing: '-0.04em', margin: 0, lineHeight: 0.9, color: 'var(--color-text-muted)' }}>
          & JULIAN
        </h1>
      </motion.div>

      {/* Bottom Right: Invitation Note */}
      <motion.div 
        style={{ gridColumn: '9 / span 4', gridRow: '3', marginTop: '20vh', alignSelf: 'end', pointerEvents: 'auto' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <p style={{ fontSize: '1.1rem', fontWeight: 300, lineHeight: 1.5 }}>
          Join us as we celebrate love, suspended in time and drifting into our new beginning.
        </p>
        <button 
          style={{
            marginTop: '2rem',
            padding: '1rem 2rem',
            background: 'var(--color-text-main)',
            color: 'var(--color-bg)',
            border: 'none',
            borderRadius: '9999px',
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          RSVP
        </button>
      </motion.div>
    </div>
  );
};
