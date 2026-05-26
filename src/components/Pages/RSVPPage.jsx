import React from 'react';
import { motion } from 'framer-motion';

export const RSVPPage = ({ onRsvpClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'auto', textAlign: 'center' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.5 }}
      >
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--color-gold)' }}>OCTOBER 24, 2026</h3>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-cream)' }}>The Grand Ballroom</p>
        <p style={{ fontSize: '1rem', color: 'var(--color-cream)', opacity: 0.8 }}>Colombo, Sri Lanka</p>
      </motion.div>
      
      <motion.div 
        className="divider"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      ></motion.div>

      <motion.button 
        onClick={onRsvpClick}
        style={{
          marginTop: '2rem',
          padding: '1rem 3rem',
          background: 'transparent',
          color: 'var(--color-gold)',
          border: '2px solid var(--color-gold)',
          borderRadius: '0', 
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          fontWeight: 600,
          letterSpacing: '0.1em',
          cursor: 'pointer',
          textTransform: 'uppercase',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        whileHover={{ 
          backgroundColor: 'var(--color-gold)', 
          color: 'var(--color-maroon)',
          boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)'
        }}
        whileTap={{ scale: 0.98 }}
      >
        RSVP
      </motion.button>
    </motion.div>
  );
};
