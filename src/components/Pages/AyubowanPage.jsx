import React from 'react';
import { motion } from 'framer-motion';
import goldenLotus from '../../assets/golden_lotus.png';

export const AyubowanPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'auto', textAlign: 'center' }}
    >
      <motion.img 
        src={goldenLotus} 
        alt="Golden Lotus"
        style={{ width: '150px', height: '150px', objectFit: 'contain', marginBottom: '2rem' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.5 }}
      />
      
      <motion.h1 
        style={{ fontSize: '2.5rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.2em' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
      >
        Ayubowan
      </motion.h1>

      <motion.p
        style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: 'var(--color-cream)', fontStyle: 'italic' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
      >
        ආයුබෝවන්
      </motion.p>
    </motion.div>
  );
};
