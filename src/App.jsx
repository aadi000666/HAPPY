import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, Music } from 'lucide-react';

const App = () => {
  const [opened, setOpened] = useState(false);
  const [showWishes, setShowWishes] = useState(false);

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#c084fc', '#818cf8']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#c084fc', '#818cf8']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleOpen = () => {
    setOpened(true);
    triggerConfetti();
    setTimeout(() => {
      setShowWishes(true);
    }, 1000);
  };

  return (
    <div className="app-container">
      <div className="circle-decoration circle-1"></div>
      <div className="circle-decoration circle-2"></div>
      
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0, y: -50 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="glass-card"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="gift-box"
            >
              🎁
            </motion.div>
            <h1 className="title">You have a special message!</h1>
            <p className="subtitle">Tap below to see what's inside</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn" 
              onClick={handleOpen}
            >
              <Gift size={20} /> Open Gift
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
            className="glass-card"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="gift-box"
              style={{ fontSize: '5rem', marginBottom: '10px' }}
            >
              🎂
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="title"
            >
              Happy Birthday!
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 1 }}
            >
              <p className="subtitle" style={{ color: '#e2e8f0', fontSize: '1.1rem', marginBottom: '15px' }}>
                May your special day be filled with endless joy, laughter, and unforgettable moments! 
              </p>
              <p className="subtitle" style={{ fontStyle: 'italic', color: '#cbd5e1' }}>
                Keep shining and reaching for the stars! ✨
              </p>
            </motion.div>

            {showWishes && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}
              >
                <Heart color="#ec4899" fill="#ec4899" className="animate-pulse" />
                <Sparkles color="#fbbf24" fill="#fbbf24" />
                <Music color="#8b5cf6" />
              </motion.div>
            )}
            
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn" 
              onClick={triggerConfetti}
              style={{ marginTop: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              More Magic ✨
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
