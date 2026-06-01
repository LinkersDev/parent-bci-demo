import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-teal-900 via-emerald-900 to-teal-950"
        >
          {/* Background glow effects */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-3xl"
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative z-10 mb-6"
          >
            <motion.div
              initial={{ width: 160, height: 160 }}
              animate={{ width: '75vw', height: '75vh' }}
              transition={{ delay: 1.2, duration: 2.5, ease: 'easeInOut' }}
              className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl shadow-black/30 overflow-hidden"
            >
              <motion.img
                src="/bcis-logo.jpg"
                alt="BCIS Logo"
                initial={{ width: 112, height: 112 }}
                animate={{ width: '70vw', height: '70vh' }}
                transition={{ delay: 1.2, duration: 2.5, ease: 'easeInOut' }}
                className="object-contain"
              />
            </motion.div>
          </motion.div>

          {/* School Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative z-10 text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center px-6"
          >
            British Canadian
            <br />
            <span className="text-teal-300">International School</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="relative z-10 mt-3 text-sm text-white/50 tracking-widest uppercase"
          >
            Parent Portal
          </motion.p>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="relative z-10 mt-10 w-48 h-1 rounded-full bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-1/2 h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
