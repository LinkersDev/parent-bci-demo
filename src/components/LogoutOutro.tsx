import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LogoutOutroProps {
  onComplete: () => void;
}

export function LogoutOutro({ onComplete }: LogoutOutroProps) {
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
          key="outro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
        >
          {/* Background glow */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.12, 0.05] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-3xl"
          />

          {/* Thank you message */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative z-10 text-white/40 text-sm tracking-widest uppercase mb-8"
          >
            Thank you for visiting
          </motion.p>

          {/* LinkersDev Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 mb-6"
          >
            <motion.div
              initial={{ width: 144, height: 144 }}
              animate={{ width: '75vw', height: '75vh' }}
              transition={{ delay: 1.2, duration: 2.5, ease: 'easeInOut' }}
              className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl shadow-black/30 overflow-hidden"
            >
              <motion.img
                src="/linkersdev-logo.jpeg"
                alt="LinkersDev Logo"
                initial={{ width: 96, height: 96 }}
                animate={{ width: '70vw', height: '70vh' }}
                transition={{ delay: 1.2, duration: 2.5, ease: 'easeInOut' }}
                className="object-contain"
              />
            </motion.div>
          </motion.div>

          {/* LinkersDev Name */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="relative z-10 text-xl sm:text-2xl font-bold text-white text-center"
          >
            Linkers<span className="text-blue-400">Dev</span>
          </motion.h2>

          {/* Powered by */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="relative z-10 mt-2 text-sm text-white/40"
          >
            Powered by Linkers Dev
          </motion.p>

          {/* Progress dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="relative z-10 mt-10 flex gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-blue-400/60"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
