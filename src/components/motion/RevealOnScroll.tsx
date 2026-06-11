/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface RevealOnScrollProps {
  children: string;
  className?: string;
  stagger?: number;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({ children, className, stagger = 0.08 }) => {
  const words = children.split(' ');

  return (
    <div className={`overflow-hidden flex flex-wrap ${className}`}>
      {words.map((word, idx) => (
        <span key={idx} className="mr-[0.3em] overflow-hidden inline-block">
          <motion.span
            initial={{ y: '100%', clipPath: 'inset(0 0 100% 0)' }}
            whileInView={{ y: 0, clipPath: 'inset(0 0 0% 0)' }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.6, 
              delay: idx * stagger,
              ease: [0.33, 1, 0.68, 1]
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  );
};

export const RevealSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
