'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  BarChart3, 
  Cloud, 
  Lock, 
  Smartphone, 
  Headphones, 
  TrendingUp,
  Zap,
  Users,
  Palette,
  Sparkles
} from 'lucide-react';

export default function Features() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Palette,
      title: 'Elegant Interface',
      description: 'Beautifully designed, intuitive interfaces that your team will love to use every day.',
      color: 'from-amber-400 to-amber-500',
    },
    {
      icon: Zap,
      title: 'Lightning Performance',
      description: 'Optimized for speed with instant responses and zero lag time.',
      color: 'from-rose-400 to-rose-500',
    },
    {
      icon: Lock,
      title: 'Bank-Grade Security',
      description: 'Enterprise encryption and security protocols to protect your valuable data.',
      color: 'from-blue-400 to-blue-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Native',
      description: 'Access your business from anywhere, on any device, at any time.',
      color: 'from-purple-400 to-purple-500',
    },
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'Beautiful visualizations and actionable insights for better decisions.',
      color: 'from-yellow-400 to-yellow-500',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless collaboration tools that bring your team together.',
      color: 'from-green-400 to-green-500',
    },
    {
      icon: Headphones,
      title: 'Concierge Support',
      description: '24/7 premium support from our team of experts.',
      color: 'from-indigo-400 to-indigo-500',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered',
      description: 'Smart automation and predictive insights to stay ahead.',
      color: 'from-pink-400 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Growth',
      description: 'Grows with your business from startup to enterprise.',
      color: 'from-orange-400 to-orange-500',
    },
  ];

  return (
    <section id="features" ref={ref} className="py-28 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-gray-500 font-semibold mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-900">Beautifully crafted </span>
            <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              features
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every feature is thoughtfully designed to be both powerful and a pleasure to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}