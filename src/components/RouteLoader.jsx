import React from 'react';
import { motion } from 'framer-motion';
import { MadroCrest } from './MadroLogo';

export function RouteLoader({ fullScreen = true }) {
  if (!fullScreen) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <motion.div
          animate={{ scale: [1, 1.07, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MadroCrest className="w-12 h-12" />
        </motion.div>
        <span className="text-[10px] tracking-[0.35em] text-[#D6A63B] uppercase">
          LOADING MADRO
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[100] bg-[#080D0A] flex flex-col items-center justify-center gap-4"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: [0.95, 1.04, 1], opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <MadroCrest className="w-20 h-20 drop-shadow-[0_0_28px_rgba(214,166,59,0.28)]" />
      </motion.div>
      <div className="text-center">
        <p className="font-display text-2xl font-extrabold tracking-[0.32em] text-gold-gradient">
          MADRO
        </p>
        <p className="text-[10px] tracking-[0.32em] text-[#A6AAA5] uppercase mt-1">
          DARE TO BE DIFFERENT
        </p>
      </div>
      <div className="w-40 h-0.5 bg-white/10 rounded-full overflow-hidden mt-1">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D6A63B] to-transparent"
        />
      </div>
    </motion.div>
  );
}
