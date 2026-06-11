/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  lift?: boolean;
}

export const PerspectiveCard: React.FC<PerspectiveCardProps> = ({ children, className, lift = true }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 100, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 100, damping: 20 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;

    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);

    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseEnter() {
    setIsHovered(true);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      animate={{
        y: isHovered && lift ? -6 : 0,
      }}
      className={`relative group ${className}`}
    >
      <div 
        style={{ transform: 'translateZ(20px)' }}
        className="w-full h-full relative"
      >
        {children}
        
        {/* Glow Effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [mouseX, mouseY],
              ([mx, my]) => `radial-gradient(400px circle at ${mx}px ${my}px, rgba(20, 184, 166, 0.1), transparent 80%)`
            ),
          }}
        />
        
        {/* Gloss/Shine */}
        <motion.div
           className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-10 transition-opacity duration-500"
           style={{
             background: useTransform(
               [mouseX, mouseY],
               ([mx, my]) => `linear-gradient(${mx}deg, transparent 20%, rgba(255,255,255,0.4) 50%, transparent 80%)`
             ),
           }}
        />
      </div>
    </motion.div>
  );
};
