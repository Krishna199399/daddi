'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          {/* SVG Logo Draw-In */}
          <motion.svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {/* Decorative circle */}
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#C9943A"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.2 }}
            />
            {/* Inner diamond */}
            <motion.path
              d="M60 20 L90 60 L60 100 L30 60 Z"
              fill="none"
              stroke="#E8B84B"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeInOut', delay: 0.5 }}
            />
            {/* D letter */}
            <motion.text
              x="60"
              y="68"
              textAnchor="middle"
              fill="#C9943A"
              fontSize="28"
              fontFamily="Cormorant Garamond, serif"
              fontWeight="600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              D
            </motion.text>
          </motion.svg>

          <motion.p
            className="font-serif text-lg mt-4"
            style={{ color: '#E8B84B', fontFamily: 'Great Vibes, cursive', fontSize: '2rem' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Daddi Jewellers
          </motion.p>

          {/* Loading bar */}
          <div className="loading-bar mt-6">
            <div className="loading-bar-fill" />
          </div>

          <motion.p
            className="text-xs mt-3"
            style={{ color: 'rgba(201,148,58,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            125+ Years of Elegance
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
