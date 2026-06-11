/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Rocket, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="h-20 bg-slate-900 text-slate-400 flex items-center justify-between px-8 border-t border-slate-800 text-[11px] font-medium relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-6"
      >
        <div className="text-white font-bold tracking-tight">CoStation &copy; 2026</div>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-white transition-colors uppercase tracking-widest text-[9px]">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors uppercase tracking-widest text-[9px]">Terms</Link>
        </div>
      </motion.div>
      <div className="hidden sm:flex items-center gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          <span className="uppercase tracking-widest text-[9px] text-slate-300">Mirpur 10 Branch • Available Now</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <a href="https://facebook.com/costationbd" className="text-white hover:text-teal-400 transition-colors uppercase tracking-widest text-[9px]">Facebook</a>
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className="text-white font-black uppercase tracking-widest text-[10px]"
          >+880 1234 567890</motion.span>
        </motion.div>
      </div>
    </footer>
  );
};
