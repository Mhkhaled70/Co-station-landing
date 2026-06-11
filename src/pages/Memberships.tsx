/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Rocket, Zap, Clock, Users, Shield, Heart } from 'lucide-react';
import { Button } from '../components/Button';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { cn } from '../lib/utils';
import { PerspectiveCard } from '../components/motion/PerspectiveCard';
import { RevealOnScroll, RevealSection } from '../components/motion/RevealOnScroll';

export const Memberships: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <RevealOnScroll className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase justify-center">Plans for Every Way You Work</RevealOnScroll>
          <p className="text-lg font-medium text-slate-500 mb-10">Whether you're a solopreneur, a growing startup, or an enterprise team.</p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={cn("text-sm font-medium transition-colors", !isYearly ? "text-slate-900" : "text-slate-500")}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-7 bg-slate-200 rounded-full transition-colors focus:ring-2 focus:ring-teal-500 outline-none"
            >
              <motion.div 
                animate={{ x: isYearly ? 28 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm" 
              />
            </button>
            <span className={cn("text-sm font-medium transition-colors", isYearly ? "text-slate-900" : "text-slate-500")}>
              Yearly <span className="ml-1 inline-flex px-2 py-0.5 bg-teal-100 text-teal-700 text-[10px] font-bold rounded-full uppercase tracking-tighter">Save 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {MEMBERSHIP_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <PerspectiveCard lift={!plan.isPopular} className="h-full">
                <div className={cn(
                  "bg-white p-10 rounded-[3rem] flex flex-col h-full transition-all duration-500 border overflow-hidden",
                  plan.isPopular ? "border-teal-500 shadow-2xl relative z-10 md:scale-105" : "border-slate-200 shadow-sm"
                )}>
                  {plan.isPopular && (
                    <motion.div 
                      animate={{ 
                        boxShadow: ["0px 0px 0px rgba(20, 184, 166, 0)", "0px 0px 20px rgba(20, 184, 166, 0.5)", "0px 0px 0px rgba(20, 184, 166, 0)"]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg z-20"
                    >
                      Most Popular
                    </motion.div>
                  )}
                  
                  <div className="mb-10">
                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none">{plan.name}</h3>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-2 leading-none">{isYearly ? 'Annual Total' : 'Monthly Fee'}</span>
                      <div className="flex items-baseline overflow-hidden h-10">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={isYearly ? 'yearly' : 'monthly'}
                            initial={{ rotateX: 90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={{ rotateX: -90, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-4xl font-black text-slate-900 font-mono italic inline-block origin-center"
                          >
                            BDT {(isYearly ? plan.priceYearly : plan.priceMonthly).toLocaleString()}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-slate-400 font-bold ml-1 text-sm">/{isYearly ? 'YR' : 'MO'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 mb-12 flex-grow">
                    <div className="pb-6 mb-6 border-b border-slate-100">
                       <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-4">Usage Highlights</div>
                       <ul className="space-y-4">
                          <li className="text-sm text-slate-600 flex items-center gap-3 font-medium">
                            <motion.div 
                              whileInView={{ scale: [1, 1.2, 1] }}
                              className="w-6 h-6 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0"
                            >
                               <Clock size={14} className="text-teal-600" />
                            </motion.div>
                            <span>{plan.accessHours}</span>
                          </li>
                          <li className="text-sm text-slate-600 flex items-center gap-3 font-medium">
                            <motion.div 
                              whileInView={{ scale: [1, 1.2, 1] }}
                              className="w-6 h-6 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0"
                            >
                               <Zap size={14} className="text-teal-600" />
                            </motion.div>
                            <span>{plan.credits}</span>
                          </li>
                       </ul>
                    </div>

                    <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-4">Included Perks</div>
                    <ul className="space-y-4">
                      {plan.features.map(f => (
                        <li key={f} className="flex items-start space-x-3 text-sm text-slate-600 font-medium">
                          <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 mt-0.5 border border-slate-100">
                            <Check size={12} className="text-teal-600" />
                          </div>
                          <span className="leading-tight">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full py-5 rounded-2xl uppercase tracking-widest text-[10px] font-black shadow-lg relative overflow-hidden group" variant={plan.isPopular ? 'primary' : 'outline'}>
                    <span className="relative z-10">Select Plan</span>
                    <motion.div 
                      whileHover={{ x: '150%' }}
                      initial={{ x: '-150%' }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 bg-white/20 -skew-x-12"
                    />
                  </Button>
                </div>
              </PerspectiveCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-32 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] mb-4">Why CoStation</h2>
            <RevealOnScroll className="text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-none justify-center">Membership Benefits</RevealOnScroll>
            <p className="text-lg font-medium text-slate-500">More than just a desk, CoStation is your platform for growth.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { title: 'Events', icon: <Users className="text-teal-600" size={32} />, desc: 'Weekly networking and knowledge sharing.' },
              { title: 'Printing', icon: <Rocket className="text-teal-600" size={32} />, desc: 'B&W and color printing allowances.' },
              { title: 'Network', icon: <Heart className="text-teal-600" size={32} />, desc: 'Reciprocal access to partner spaces.' },
              { title: 'Portal', icon: <Info className="text-teal-600" size={32} />, desc: 'Manage bookings and connections online.' },
            ].map((benefit, idx) => (
              <motion.div 
                key={benefit.title} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-all border border-slate-100 shadow-sm"
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-xl font-black text-slate-900 mb-3 uppercase tracking-tight">{benefit.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed px-4">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
