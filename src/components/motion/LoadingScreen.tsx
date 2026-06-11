/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LoadingScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const isFirstVisit = !sessionStorage.getItem('visited');
    if (!isFirstVisit) {
      setLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem('visited', 'true');
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ 
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.8, ease: [0.77, 0, 0.175, 1] }
          }}
          className="fixed inset-0 z-[10002] bg-slate-900 flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative">
            <motion.svg
              width="240"
              height="80"
              viewBox="0 0 240 80"
              className="mb-8"
            >
              <motion.text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-4xl font-extrabold fill-transparent stroke-teal-500 stroke-2 uppercase tracking-tighter"
                initial={{ strokeDasharray: 400, strokeDashoffset: 400 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                CoStation
              </motion.text>
            </motion.svg>
            
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden absolute -bottom-4 left-1/2 -translate-x-1/2">
              <motion.div
                className="h-full bg-teal-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-12 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-black"
          >
            Initializing Workspace
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
