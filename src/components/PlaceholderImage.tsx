/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface PlaceholderImageProps {
  text: string;
  className?: string;
  src?: string;
  priority?: boolean;
}

export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({ text, className, src, priority = false }) => {
  const [isLoaded, setIsLoaded] = React.useState(false);

  return (
    <div className={cn("bg-slate-100 overflow-hidden relative", className)}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-slate-200 flex items-center justify-center text-slate-400 font-medium text-xs text-center p-4 border-2 border-dashed border-slate-300 rounded-inherit"
          >
            <div className="flex flex-col items-center">
              <span className="mb-2 text-lg">📷</span>
              <span>{text}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {src && (
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={src}
          alt={text}
          className="w-full h-full object-cover"
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setIsLoaded(true)}
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};
