import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Field } from './components/Field';
import { AyubowanPage } from './components/Pages/AyubowanPage';
import { CoverPage } from './components/Pages/CoverPage';
import { DetailsPage } from './components/Pages/DetailsPage';
import { RSVPPage } from './components/Pages/RSVPPage';
import { RSVPFormPage } from './components/Pages/RSVPFormPage';
import { ChevronRight, ChevronLeft } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <AyubowanPage key="page0" />,
    <CoverPage key="page1" />,
    <DetailsPage key="page2" />,
    <RSVPPage key="page3" onRsvpClick={() => setCurrentPage(4)} />,
    <RSVPFormPage key="page4" onBack={() => setCurrentPage(3)} />
  ];

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, pages.length - 1));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 0));

  return (
    <>
      <Field count={30} />
      
      <div className="wedding-container">
        {/* Corner Ornaments */}
        <div className="corner-tl"></div>
        <div className="corner-tr"></div>
        <div className="corner-bl"></div>
        <div className="corner-br"></div>

        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            {pages[currentPage]}
          </AnimatePresence>
        </div>

        {/* Navigation Controls (Hidden on the RSVP form page) */}
        {currentPage < 4 && (
          <div style={{ 
            position: 'absolute', 
            bottom: '2rem', 
            left: '2rem',
            width: 'calc(100% - 4rem)',
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            pointerEvents: 'auto',
            zIndex: 20
          }}>
            {/* Left Button Container */}
            <div style={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-start' }}>
              {currentPage > 0 && (
                <motion.button 
                  onClick={prevPage}
                  whileHover={{ scale: 1.05, color: 'var(--color-cream)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--color-gold)', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    padding: '0.5rem 0'
                  }}
                >
                  <ChevronLeft size={16} />
                  <span>{currentPage === 1 ? 'Greeting' : currentPage === 2 ? 'Cover' : 'Details'}</span>
                </motion.button>
              )}
            </div>

            {/* Page indicator dots */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[0, 1, 2, 3].map((idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  style={{
                    width: idx === currentPage ? '10px' : '8px',
                    height: idx === currentPage ? '10px' : '8px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: idx === currentPage ? 'var(--color-gold)' : 'rgba(212, 175, 55, 0.3)',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'background-color 0.3s, transform 0.3s'
                  }}
                  whileHover={{ scale: 1.3 }}
                />
              ))}
            </div>

            {/* Right Button Container */}
            <div style={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              {currentPage < 4 && (
                <motion.button 
                  onClick={currentPage === 3 ? () => setCurrentPage(4) : nextPage}
                  whileHover={{ scale: 1.05, color: 'var(--color-cream)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--color-gold)', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    padding: '0.5rem 0'
                  }}
                >
                  <span>{currentPage === 0 ? 'Enter' : currentPage === 1 ? 'Details' : currentPage === 2 ? 'RSVP' : 'RSVP Form'}</span>
                  <ChevronRight size={16} />
                </motion.button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;

