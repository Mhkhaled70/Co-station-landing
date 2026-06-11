/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';

export const BookTour: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Experience it Firsthand.</h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Book a free tour and see why CoStation is the highest-rated coworking space in Mirpur. No commitment required.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Personalized Tour</h3>
                  <p className="text-sm text-slate-500">We'll show you exactly the desks and offices that fit your team.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Try Before You Buy</h3>
                  <p className="text-sm text-slate-500">Includes a free 2-hour trial pass for you or your team lead.</p>
                </div>
              </div>

              <div className="p-8 bg-teal-600 rounded-3xl text-white">
                <div className="flex items-center space-x-3 mb-4">
                   <MapPin size={20} />
                   <span className="text-sm font-bold uppercase tracking-widest">Location</span>
                </div>
                <p className="text-lg font-medium leading-tight">Mirpur 11 station, Exit 2. Look for the teal Rocket sign!</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-slate-900 mb-8">Tour Booking Form</h2>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input required type="text" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500" placeholder="Abrar Ahmed" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input required type="email" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500" placeholder="abrar@example.com" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-slate-700">Phone (WhatsApp preferred)</label>
                      <input required type="tel" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500" placeholder="+880 1xxx xxxxxx" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-slate-700 flex items-center">
                        <Calendar size={14} className="mr-1" /> Preferred Date
                      </label>
                      <input required type="date" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-slate-700 flex items-center">
                        <Clock size={14} className="mr-1" /> Preferred Time
                      </label>
                      <select required className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500">
                         <option>Morning (10AM - 1PM)</option>
                         <option>Afternoon (2PM - 5PM)</option>
                         <option>Evening (6PM - 8PM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Additional Message</label>
                    <textarea rows={3} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500" placeholder="Tell us about your team size..."></textarea>
                  </div>

                  <Button className="w-full py-4 text-lg" size="lg">
                    Confirm Tour Booking <Send size={18} className="ml-2" />
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Tour Booked!</h2>
                  <p className="text-lg text-slate-600 mb-10 px-6">
                    We've received your request. One of our community managers will confirm your time via <span className="font-bold text-teal-600">WhatsApp</span> shortly.
                  </p>
                  <Button variant="outline" size="lg" onClick={() => setSubmitted(false)}>Book Another Tour</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
