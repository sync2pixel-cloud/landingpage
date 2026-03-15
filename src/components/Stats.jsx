'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Users, Clock, Award } from 'lucide-react';

export default function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { icon: Users, value: '10+', label: 'Happy Clients', color: 'from-amber-400 to-amber-500' },
    { icon: TrendingUp, value: '98%', label: 'Retention Rate', color: 'from-rose-400 to-rose-500' },
    { icon: Clock, value: '10x', label: 'Faster Operations', color: 'from-blue-400 to-blue-500' },
    { icon: Award, value: '15+', label: 'Customer Feedbacks', color: 'from-purple-400 to-purple-500' },
  ];

  return (
    <section ref={ref} className="py-16 bg-gradient-to-r from-amber-50/50 via-white to-rose-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100/50 hover:border-gray-200/50 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}