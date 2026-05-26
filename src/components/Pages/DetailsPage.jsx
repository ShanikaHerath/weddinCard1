import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Shirt, CalendarDays } from 'lucide-react';

export const DetailsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.2,
        ease: 'easeInOut',
        when: 'beforeChildren',
        staggerChildren: 0.2,
      },
    },
    exit: { opacity: 0, x: -50, transition: { duration: 1.2, ease: 'easeInOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const timelineItems = [
    { time: '10:00 AM', title: 'Poruwa Ceremony', desc: 'Traditional Sri Lankan blessings & marriage customs.' },
    { time: '12:00 PM', title: 'Reception & Feast', desc: 'A grand celebration with music, laughter, and dining.' },
    { time: '02:30 PM', title: 'Cake & Festivities', desc: 'Traditional cake cutting followed by dancing.' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'auto',
        textAlign: 'center',
        width: '100%',
        maxWidth: '550px',
        padding: '0 1rem',
      }}
    >
      <motion.h2
        variants={itemVariants}
        style={{
          fontSize: '2.2rem',
          color: 'var(--color-gold)',
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          marginBottom: '0.5rem',
        }}
      >
        Celebration Details
      </motion.h2>

      <motion.div variants={itemVariants} className="divider" style={{ margin: '1rem auto' }}></motion.div>

      {/* Timeline Section */}
      <motion.div
        variants={itemVariants}
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          margin: '1rem 0',
        }}
      >
        {timelineItems.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              textAlign: 'left',
              background: 'rgba(212, 175, 55, 0.04)',
              borderLeft: '2px solid var(--color-gold)',
              padding: '0.8rem 1.2rem',
              borderRadius: '0 4px 4px 0',
            }}
          >
            <div style={{ marginRight: '1rem', color: 'var(--color-gold)', marginTop: '0.2rem' }}>
              <Clock size={20} />
            </div>
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: '600',
                  color: 'var(--color-gold)',
                  fontSize: '0.95rem',
                  display: 'block',
                  letterSpacing: '0.05em',
                }}
              >
                {item.time} — {item.title}
              </span>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--color-cream)',
                  opacity: 0.9,
                  lineHeight: '1.4',
                  marginTop: '0.2rem',
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Dress Code & Venue Link */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          marginTop: '1rem',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shirt size={18} style={{ color: 'var(--color-gold)' }} />
          <span style={{ fontSize: '0.95rem', color: 'var(--color-cream)' }}>
            <strong>Dress Code:</strong> Traditional Sri Lankan / Formal Elegance
          </span>
        </div>

        <motion.a
          href="https://maps.google.com/?q=The+Grand+Ballroom,+Colombo,+Sri+Lanka"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--color-gold)',
            textDecoration: 'none',
            fontSize: '1rem',
            fontFamily: 'var(--font-display)',
            fontWeight: '600',
            borderBottom: '1px dashed var(--color-gold)',
            paddingBottom: '2px',
            marginTop: '0.5rem',
            cursor: 'pointer',
          }}
          whileHover={{ color: 'var(--color-cream)', borderBottomColor: 'var(--color-cream)' }}
        >
          <MapPin size={18} />
          View Location Map
        </motion.a>
      </motion.div>
    </motion.div>
  );
};
