import React from 'react';
import { motion } from 'framer-motion';

export const CoverPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'auto', textAlign: 'center' }}
    >
      <motion.p
        style={{ marginTop: '1rem', fontSize: '1.2rem', color: 'var(--color-gold)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
      >
        Together with their families
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 2, ease: "easeOut" }}
      >
        <h1 className="script-text" style={{ fontSize: '4.5rem', margin: '2rem 0' }}>
          Elara & Julian
        </h1>
      </motion.div>

      <motion.p
        style={{ marginBottom: '1.5rem', fontSize: '1.1rem', maxWidth: '85%', margin: '0 auto' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
      >
        Joyfully invite you to share in their happiness as they unite in marriage.
      </motion.p>
      
      <motion.div 
        className="divider"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      ></motion.div>
    </motion.div>
  );
};
