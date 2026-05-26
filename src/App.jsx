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
            width: '100%', 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '2rem',
            pointerEvents: 'auto',
            zIndex: 20
          }}>
            {currentPage > 0 && (
              <motion.button 
                onClick={prevPage}
                whileHover={{ scale: 1.1, color: 'var(--color-cream)' }}
                whileTap={{ scale: 0.9 }}
                style={{ background: 'none', border: 'none', color: 'var(--color-gold)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <ChevronLeft size={32} />
              </motion.button>
            )}
            
            {/* Show next button only if we are not on the RSVP summary page (page 3) */}
            {currentPage < 3 && (
              <motion.button 
                onClick={nextPage}
                whileHover={{ scale: 1.1, color: 'var(--color-cream)' }}
                whileTap={{ scale: 0.9 }}
                style={{ background: 'none', border: 'none', color: 'var(--color-gold)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <ChevronRight size={32} />
              </motion.button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default App;

