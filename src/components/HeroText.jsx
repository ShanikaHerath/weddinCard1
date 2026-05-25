import React from 'react';
import { motion } from 'framer-motion';

export const HeroText = () => {
  return (
    <div className="wedding-container">
      {/* Corner Ornaments */}
      <div className="corner-tl"></div>
      <div className="corner-tr"></div>
      <div className="corner-bl"></div>
      <div className="corner-br"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'auto' }}
      >
        <motion.p 
          style={{ fontSize: '1rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.2em' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
        >
          Ayubowan
        </motion.p>
        
        <motion.div 
          className="divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1 }}
        ></motion.div>

        <motion.p
          style={{ marginTop: '1rem', fontSize: '1.1rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.5 }}
        >
          Together with their families
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 2, ease: "easeOut" }}
        >
          <h1 className="script-text">
            Elara & Julian
          </h1>
        </motion.div>

        <motion.p
          style={{ marginBottom: '1.5rem', fontSize: '1.1rem', maxWidth: '80%', margin: '0 auto 2rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1.5 }}
        >
          Joyfully invite you to share in their happiness as they unite in marriage.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 1.5 }}
        >
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>OCTOBER 24, 2026</h3>
          <p style={{ fontSize: '1rem', color: 'var(--color-cream)', opacity: 0.8 }}>Colombo, Sri Lanka</p>
        </motion.div>

        <motion.button 
          style={{
            marginTop: '3rem',
            padding: '0.8rem 2.5rem',
            background: 'transparent',
            color: 'var(--color-gold)',
            border: '2px solid var(--color-gold)',
            borderRadius: '0', // Traditional sharp edges
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            cursor: 'pointer',
            textTransform: 'uppercase',
            position: 'relative',
            overflow: 'hidden',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5, duration: 1 }}
          whileHover={{ 
            backgroundColor: 'var(--color-gold)', 
            color: 'var(--color-maroon)',
            boxShadow: '0 0 15px rgba(212, 175, 55, 0.5)'
          }}
          whileTap={{ scale: 0.98 }}
        >
          RSVP
        </motion.button>
      </motion.div>
    </div>
  );
};

