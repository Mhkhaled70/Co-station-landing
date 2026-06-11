/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';

export const CountUp: React.FC<{ value: number; duration?: number; prefix?: string; suffix?: string }> = ({ value, duration = 2, prefix = '', suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { duration: duration * 1000 });
  const display = useTransform(spring, (current) => Math.floor(current).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return <span ref={ref}>{prefix}<motion.span>{display}</motion.span>{suffix}</span>;
};

export const GlitchText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const [isGlitching, setIsGlitching] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsGlitching(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isGlitching) return <span className={className}>{text}</span>;

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{text}</span>
      <motion.span
        animate={{ 
          clipPath: [
            'inset(80% 0 0 0)', 
            'inset(10% 0 80% 0)', 
            'inset(50% 0 30% 0)',
            'inset(0% 0 0% 0)'
          ],
          x: [2, -2, 2, 0],
        }}
        transition={{ duration: 0.2, repeat: 10, repeatType: 'mirror' }}
        className="absolute top-0 left-0 w-full h-full text-red-500 opacity-50 -z-10"
      >
        {text}
      </motion.span>
      <motion.span
        animate={{ 
          clipPath: [
            'inset(0% 0 80% 0)', 
            'inset(80% 0 10% 0)', 
            'inset(30% 0 50% 0)',
            'inset(0% 0 0% 0)'
          ],
          x: [-2, 2, -2, 0],
        }}
        transition={{ duration: 0.2, repeat: 10, repeatType: 'mirror' }}
        className="absolute top-0 left-0 w-full h-full text-blue-500 opacity-50 -z-10"
      >
        {text}
      </motion.span>
    </span>
  );
};

export const Typewriter: React.FC<{ text: string; delay?: number; className?: string }> = ({ text, delay = 0, className }) => {
  const words = text.split('');
  return (
    <span className={className}>
      {words.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: delay + i * 0.02,
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

export const CharacterFlip: React.FC<{ text: string; delay?: number; className?: string }> = ({ text, delay = 0, className }) => {
  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {text.split(' ').map((word, wordIdx) => (
        <span key={wordIdx} className="flex whitespace-nowrap mr-[0.3em] overflow-hidden">
          {word.split('').map((char, charIdx) => (
            <motion.span
              key={charIdx}
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: delay + (wordIdx * 0.1) + (charIdx * 0.03),
                type: 'spring',
                stiffness: 100,
              }}
              className="inline-block origin-bottom"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
};

export const HeroParticles: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-teal-500 rounded-full opacity-20"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 2
          }}
          animate={{ 
            y: [null, Math.random() * 100 + '%'],
            x: [null, Math.random() * 100 + '%'],
          }}
          transition={{ 
            duration: 10 + Math.random() * 20, 
            repeat: Infinity, 
            ease: 'linear' 
          }}
        />
      ))}
    </div>
  );
};

export const MeshBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          background: [
            'radial-gradient(at 0% 0%, #14b8a6 0px, transparent 50%)',
            'radial-gradient(at 100% 0%, #0f172a 0px, transparent 50%)',
            'radial-gradient(at 100% 100%, #14b8a6 0px, transparent 50%)',
            'radial-gradient(at 0% 100%, #14b8a6 0px, transparent 50%)',
            'radial-gradient(at 0% 0%, #14b8a6 0px, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 opacity-10"
      />
    </div>
  );
};

export const WavyDivider: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-full overflow-hidden leading-0 ${className}`}>
      <motion.svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-12"
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          className="fill-teal-500/10"
        />
      </motion.svg>
    </div>
  );
};
