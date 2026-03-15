'use client';

import { motion } from 'framer-motion';

export default function InitialAnimation() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-50 via-white to-rose-50 flex items-center justify-center overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute w-[600px] h-[600px] bg-gradient-to-r from-amber-200/20 to-rose-200/20 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, x: 200, y: -200 }}
        animate={{ scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute w-[400px] h-[400px] bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl bottom-0 right-0"
      />
      
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-6"
        >
          <div className="w-28 h-28 mx-auto bg-gradient-to-br from-amber-400 to-rose-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-200/50">
            <span className="text-white font-bold text-5xl">S2</span>
          </div>
        </motion.div>
        
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-amber-700 to-rose-700 bg-clip-text text-transparent tracking-tight mb-4"
        >
          Sync2Pixel
        </motion.h1>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-0.5 bg-gradient-to-r from-amber-300 to-rose-300 mx-auto"
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="text-gray-600 text-lg mt-6 tracking-wide"
        >
          Elegance in every solution
        </motion.p>
      </motion.div>
    </div>
  );
}