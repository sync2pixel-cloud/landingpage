'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

export default function CTA() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" ref={ref} className="py-28 bg-gradient-to-b from-white to-gray-50/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-gradient-to-br from-amber-50 via-white to-rose-50 rounded-4xl overflow-hidden border border-gray-100/80 shadow-2xl shadow-amber-100/30"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-rose-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl" />
          
          <div className="relative z-10 px-8 md:px-16 py-20">
            <div className="max-w-3xl mx-auto text-center space-y-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-amber-200 rounded-full px-6 py-2.5 shadow-sm mx-auto"
              >
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span className="text-gray-700 font-medium">Start your elegant transformation</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Ready to elevate your
                <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent block">
                  business experience?
                </span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-gray-600 leading-relaxed"
              >
                Join the most sophisticated businesses that have already elevated their operations with Sync2Tech.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap justify-center gap-6"
              >
                {['14-day free trial', 'No credit card', 'Cancel anytime'].map((benefit, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-amber-500" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4"
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-10 py-5 bg-gradient-to-r from-amber-400 to-rose-400 text-white rounded-full font-bold text-lg shadow-xl shadow-amber-200/50 hover:shadow-2xl transition-all duration-300 flex items-center space-x-3"
                >
                  <span>Begin your free trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-5 bg-white border-2 border-gray-200 text-gray-700 rounded-full font-bold text-lg hover:border-amber-300 hover:shadow-lg transition-all duration-300"
                >
                  Schedule a private demo
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="pt-8"
              >
                <p className="text-gray-500 mb-3">Have questions? Our concierge team awaits</p>
                <div className="flex flex-col sm:flex-row justify-center gap-8 font-medium">
                  <a href="mailto:hello@sync2tech.com" className="text-gray-900 hover:text-amber-600 transition-colors">
                    ✦ hello@sync2tech.com
                  </a>
                  <a href="tel:+911234567890" className="text-gray-900 hover:text-amber-600 transition-colors">
                    ✦ +91 123 456 7890
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}