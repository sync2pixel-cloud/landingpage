'use client';

import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Heart, Code } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    Services: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'API Integration', 'Consulting'],
    Work: ['Recent Projects', 'Case Studies', 'Testimonials', 'Process', 'Pricing'],
    Resources: ['Blog', 'GitHub', 'Stack Overflow', 'Dev Community', 'Newsletter'],
    Connect: ['Email', 'Calendly', 'Discord', 'Twitter', 'LinkedIn'],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-600' },
  ];

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-2 mb-5"
            >
              <div className="w-12 h-12 text-white capitalize font-bold bg-gradient-to-br from-amber-400 to-rose-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200/50">
              s2
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-rose-700 bg-clip-text text-transparent">
               Sync2Pixel
              </span>
            </motion.div>
            
            <p className="text-gray-600 mb-6 leading-relaxed max-w-sm">
              Independent full-stack developer crafting elegant digital solutions for brands and startups.
            </p>
            
            <div className="space-y-3 text-gray-600">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500" />
                <span>sync2pixel@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-amber-500" />
                <span>Remote • Mumbai, India</span>
              </div>
            </div>
            
            <div className="mt-6">
              <span className="inline-flex items-center px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">
                ⚡ Available for freelance work
              </span>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-gray-900 font-bold text-lg mb-6">{category}</h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Sync2Pixel. Independent developer.
            </p>

            <div className="flex items-center space-x-5">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 ${social.color} transition-all duration-300`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <p className="text-gray-500 text-sm flex items-center space-x-1">
              <span>Crafted with</span>
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>from Puneri Manus</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}