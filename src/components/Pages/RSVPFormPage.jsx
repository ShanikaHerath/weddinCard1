import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ArrowLeft } from 'lucide-react';

export const RSVPFormPage = ({ onBack }) => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('attending');
  const [guests, setGuests] = useState('1');
  const [dietary, setDietary] = useState('Standard');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Simulate submission
    setSubmitted(true);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.8, ease: 'easeIn' } },
  };

  const inputStyle = {
    width: '100%',
    padding: '0.8rem 0.5rem',
    background: 'rgba(255, 253, 208, 0.05)',
    border: 'none',
    borderBottom: '2px solid rgba(212, 175, 55, 0.3)',
    color: 'var(--color-cream)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  };

  const focusInputStyle = (e) => {
    e.target.style.borderBottomColor = 'var(--color-gold)';
  };

  const blurInputStyle = (e) => {
    e.target.style.borderBottomColor = 'rgba(212, 175, 55, 0.3)';
  };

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
        maxWidth: '480px',
        padding: '0 1.5rem',
      }}
    >
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="rsvp-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ width: '100%' }}
          >
            <h2
              style={{
                fontSize: '2.2rem',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                marginBottom: '0.5rem',
              }}
            >
              RSVP
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-cream)', opacity: 0.8, fontStyle: 'italic' }}>
              Please respond by September 24, 2026
            </p>
            <div className="divider" style={{ margin: '1rem auto' }}></div>

            <form onSubmit={handleSubmit} style={{ width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              {/* Name Field */}
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-gold)', letterSpacing: '0.05em', marginBottom: '0.3rem', fontFamily: 'var(--font-display)' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                  onFocus={focusInputStyle}
                  onBlur={blurInputStyle}
                />
              </div>

              {/* Attendance Radio Buttons */}
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-gold)', letterSpacing: '0.05em', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>
                  Attendance
                </label>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--color-cream)' }}>
                    <input
                      type="radio"
                      name="attendance"
                      value="attending"
                      checked={attendance === 'attending'}
                      onChange={() => setAttendance('attending')}
                      style={{ accentColor: 'var(--color-gold)', width: '16px', height: '16px' }}
                    />
                    Accepts with Pleasure
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--color-cream)' }}>
                    <input
                      type="radio"
                      name="attendance"
                      value="declining"
                      checked={attendance === 'declining'}
                      onChange={() => setAttendance('declining')}
                      style={{ accentColor: 'var(--color-gold)', width: '16px', height: '16px' }}
                    />
                    Declines with Regret
                  </label>
                </div>
              </div>

              {/* Details if Attending */}
              {attendance === 'attending' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ display: 'flex', gap: '1.5rem', width: '100%' }}
                >
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-gold)', letterSpacing: '0.05em', marginBottom: '0.3rem', fontFamily: 'var(--font-display)' }}>
                      Guest Count
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      style={{
                        ...inputStyle,
                        background: 'rgba(90, 9, 20, 0.9)',
                        color: 'var(--color-cream)',
                        border: 'none',
                        borderBottom: '2px solid rgba(212, 175, 55, 0.3)',
                      }}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-gold)', letterSpacing: '0.05em', marginBottom: '0.3rem', fontFamily: 'var(--font-display)' }}>
                      Dietary Option
                    </label>
                    <select
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      style={{
                        ...inputStyle,
                        background: 'rgba(90, 9, 20, 0.9)',
                        color: 'var(--color-cream)',
                        border: 'none',
                        borderBottom: '2px solid rgba(212, 175, 55, 0.3)',
                      }}
                    >
                      <option value="Standard">Standard</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                    </select>
                  </div>
                </motion.div>
              )}

              {/* Submit Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-cream)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.9rem',
                      fontFamily: 'var(--font-display)',
                      opacity: 0.8,
                    }}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                )}

                <motion.button
                  type="submit"
                  style={{
                    padding: '0.8rem 2rem',
                    background: 'transparent',
                    color: 'var(--color-gold)',
                    border: '2px solid var(--color-gold)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginLeft: 'auto',
                  }}
                  whileHover={{
                    backgroundColor: 'var(--color-gold)',
                    color: 'var(--color-maroon)',
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)',
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Send size={14} /> Submit
                </motion.button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem 0' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              style={{ color: 'var(--color-gold)' }}
            >
              <CheckCircle2 size={64} />
            </motion.div>

            <h3 style={{ fontSize: '1.8rem', color: 'var(--color-gold)' }}>Thank You</h3>
            
            <p style={{ color: 'var(--color-cream)', fontSize: '1.1rem', maxWidth: '350px' }}>
              {attendance === 'attending' 
                ? `Your response has been saved. We look forward to celebrating with you, ${name}!`
                : `Thank you for letting us know, ${name}. You will be missed!`}
            </p>

            {onBack && (
              <motion.button
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  onBack();
                }}
                style={{
                  marginTop: '1.5rem',
                  padding: '0.6rem 1.5rem',
                  background: 'none',
                  border: '1px solid var(--color-gold)',
                  color: 'var(--color-gold)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.85rem',
                }}
                whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
              >
                Return to Invitation
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
