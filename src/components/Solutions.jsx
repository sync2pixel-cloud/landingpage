'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Coffee, Utensils, Building2, Shirt, Gem, ShoppingBag } from 'lucide-react';

export default function Solutions() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const solutions = [
    {
      icon: Coffee,
      title: 'Café & Bakery',
      description: 'Elegant POS and management system for artisanal cafes and bakeries.',
      color: 'from-amber-400 to-amber-500',
      bgColor: 'bg-amber-50',
      features: ['Order Management', 'Recipe Costing', 'Loyalty Programs'],
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      description: 'Sophisticated restaurant platform for exceptional dining experiences.',
      color: 'from-rose-400 to-rose-500',
      bgColor: 'bg-rose-50',
      features: ['Table Management', 'Kitchen Display', 'Wine Inventory'],
    },
    {
      icon: Building2,
      title: 'Enterprise ERP',
      description: 'Comprehensive ERP solution for growing enterprises.',
      color: 'from-blue-400 to-blue-500',
      bgColor: 'bg-blue-50',
      features: ['Financials', 'Supply Chain', 'HR Management'],
    },
    {
      icon: Shirt,
      title: 'Boutique Retail',
      description: 'Charming retail software for fashion and lifestyle brands.',
      color: 'from-purple-400 to-purple-500',
      bgColor: 'bg-purple-50',
      features: ['Style Management', 'Clienteling', 'Omnichannel'],
    },
    {
      icon: Gem,
      title: 'Jewelry & Luxury',
      description: 'Exquisite management system for luxury goods and jewelry.',
      color: 'from-yellow-400 to-yellow-500',
      bgColor: 'bg-yellow-50',
      features: ['Weight Tracking', 'Certification', 'Valuation'],
    },
    {
      icon: ShoppingBag,
      title: 'Multi-brand Retail',
      description: 'Versatile solution for modern multi-store retailers.',
      color: 'from-green-400 to-green-500',
      bgColor: 'bg-green-50',
      features: ['Multi-store', 'Inventory', 'Analytics'],
    },
  ];

  return (
    <section id="solutions" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-gray-500 font-semibold mb-4 block">
            Our Solutions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-900">Designed for </span>
            <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              every industry
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each solution is thoughtfully crafted to meet the unique needs of your business,
            blending functionality with elegance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 transition-all duration-500 shadow-lg shadow-gray-100/50 hover:shadow-xl"
            >
              <div className={`w-16 h-16 ${solution.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <solution.icon className={`w-8 h-8 text-${solution.color.split('-')[1]}-600`} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {solution.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {solution.description}
              </p>

              <div className="space-y-2 mb-6">
                {solution.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${solution.color}`} />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center space-x-2 text-gray-900 font-semibold group-hover:text-gray-700 transition-colors"
              >
                <span>Discover more</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}