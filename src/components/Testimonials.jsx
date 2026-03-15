'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials = [
    {
      name: 'Elena Rodriguez',
      role: 'Owner',
      business: 'Café Serene',
      image: '👩‍🍳',
      rating: 5,
      text: 'Sync2Tech transformed our café operations. The elegant interface and intuitive design made training staff effortless. Our customers love the faster service!',
      color: 'from-amber-400 to-amber-500',
    },
    {
      name: 'James Chen',
      role: 'CEO',
      business: 'Luxe Boutique',
      image: '👔',
      rating: 5,
      text: 'Finally, a software that matches our brand\'s sophistication. The attention to detail and beautiful analytics dashboard is exactly what we needed.',
      color: 'from-rose-400 to-rose-500',
    },
    {
      name: 'Sarah Williams',
      role: 'Operations Director',
      business: 'The Gourmet Kitchen',
      image: '👩‍🍳',
      rating: 5,
      text: 'The restaurant management system is a masterpiece. It\'s powerful yet so elegant. Our efficiency has never been better.',
      color: 'from-blue-400 to-blue-500',
    },
    {
      name: 'Arjun Mehta',
      role: 'Founder',
      business: 'Golden Heritage Jewelers',
      image: '💎',
      rating: 5,
      text: 'As a luxury jeweler, I appreciate the exquisite design and precise tracking. It\'s the perfect blend of beauty and functionality.',
      color: 'from-yellow-400 to-yellow-500',
    },
    {
      name: 'Isabella Martinez',
      role: 'Creative Director',
      business: 'Fashion Forward',
      image: '👗',
      rating: 5,
      text: 'The visual interface is stunning! Managing our seasonal collections has never been this enjoyable.',
      color: 'from-purple-400 to-purple-500',
    },
    {
      name: 'Michael Zhang',
      role: 'CTO',
      business: 'TechCorp Solutions',
      image: '👨‍💻',
      rating: 5,
      text: 'Enterprise-grade power with consumer-grade elegance. The ERP integration was seamless and our team adoption rate was 100%.',
      color: 'from-green-400 to-green-500',
    },
  ];

  return (
    <section id="testimonials" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-gray-500 font-semibold mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-900">Loved by </span>
            <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              elegant businesses
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of sophisticated brands that trust Sync2Tech.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 transition-all duration-500 shadow-lg shadow-gray-100/50 hover:shadow-xl"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-100" />
              
              <div className="flex space-x-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-lg italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className={`text-sm font-medium bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`}>
                    {testimonial.business}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}