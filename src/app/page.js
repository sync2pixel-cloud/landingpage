'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Solutions from '@/components/Solutions';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import InitialAnimation from '@/components/InitialAnimation';

export default function Home() {
  const [showInitial, setShowInitial] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setShowInitial(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {showInitial ? (
        <InitialAnimation key="initial" />
      ) : (
        <motion.main
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="min-h-screen bg-gradient-to-b from-amber-50/30 via-white to-rose-50/30"
        >
          <Navbar />
          <Hero />
          <Stats />
          <Solutions />
          <Features />
          <Testimonials />
          <CTA />
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  );
}