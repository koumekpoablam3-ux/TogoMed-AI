'use client';

import { motion } from 'framer-motion';
import { HeartPulse } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-green-50">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-sky-200 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ repeat: Infinity, duration: 5, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-green-200 blur-3xl"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Logo with pulse animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="relative"
        >
          {/* Glow ring */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute inset-0 bg-sky-400 rounded-full blur-xl"
          />

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="relative w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center"
          >
            <HeartPulse className="h-10 w-10 text-sky-700" />
          </motion.div>
        </motion.div>

        {/* App name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold text-sky-700 tracking-tight">TogoMed AI</h1>
          <p className="text-sm text-slate-500 mt-1">Diagnostic intelligent pour tous</p>
        </motion.div>

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-2"
        >
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                  delay: i * 0.15,
                }}
                className="w-2 h-2 rounded-full bg-sky-500"
              />
            ))}
          </div>
          <span className="text-xs text-slate-400">Chargement...</span>
        </motion.div>
      </div>
    </div>
  );
}
