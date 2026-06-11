/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Monitor, Maximize, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Button } from '../components/Button';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { SPACES } from '../data/mockData';
import { cn } from '../lib/utils';
import { PerspectiveCard } from '../components/motion/PerspectiveCard';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';

export const MeetingRooms: React.FC = () => {
  const rooms = SPACES.filter(s => s.type === 'meeting-room');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
  ];

  const handleSlotToggle = (slot: string, e: React.MouseEvent<HTMLButtonElement>) => {
    // Add ripple
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);

    // Toggle slot
    if (selectedSlots.includes(slot)) {
      setSelectedSlots(selectedSlots.filter(s => s !== slot));
    } else {
      setSelectedSlots([...selectedSlots, slot]);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-white py-20 px-6 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-none">Meeting & Conference Rooms</RevealOnScroll>
          <p className="text-lg font-medium text-slate-500 max-w-2xl leading-relaxed">High-spec rooms for your next big pitch, team workshop, or private board meeting.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Room Listings */}
        <div className="lg:col-span-7 space-y-10">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <PerspectiveCard lift={selectedRoom !== room.id}>
                <div
                  className={cn(
                    "bg-white rounded-[2.5rem] overflow-hidden shadow-sm border transition-all cursor-pointer group",
                    selectedRoom === room.id ? "border-teal-600 ring-[8px] ring-teal-50" : "border-slate-100 hover:shadow-xl"
                  )}
                  onClick={() => setSelectedRoom(room.id)}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-5/12 relative overflow-hidden">
                      <PlaceholderImage src={room.imageUrl} text={room.imageLabel} className="h-full min-h-[300px] border-r border-slate-100 transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-6 left-6 shadow-xl">
                        <motion.span 
                          animate={selectedRoom === room.id ? { scale: [1, 1.1, 1] } : {}}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest block",
                            selectedRoom === room.id ? "bg-teal-600 text-white" : "bg-white/95 text-slate-600 border border-slate-100"
                          )}
                        >
                          {selectedRoom === room.id ? 'Selected' : 'Available'}
                        </motion.span>
                      </div>
                    </div>
                    <div className="p-10 md:w-7/12 flex flex-col justify-center">
                      <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none group-hover:text-teal-600 transition-colors">{room.name}</h3>
                      <div className="flex items-center space-x-6 text-slate-400 mb-8">
                        <span className="flex items-center text-xs font-black uppercase tracking-widest"><Users size={16} className="mr-2 text-teal-500" /> {room.capacity} Pax</span>
                        <span className="flex items-center text-xs font-black uppercase tracking-widest text-slate-900 font-mono italic">BDT {room.pricePerHour}/hr</span>
                      </div>
                      <div className="space-y-4 mb-10">
                        <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">Equipment included</div>
                        <div className="flex flex-wrap gap-2">
                           {['4K Screen', 'Video Conferencing', 'Whiteboard', 'Fast WiFi'].map(e => (
                             <span key={e} className="px-3 py-1.5 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">{e}</span>
                           ))}
                        </div>
                      </div>
                      <Button variant={selectedRoom === room.id ? 'primary' : 'outline'} className="rounded-2xl py-4 uppercase font-black text-[10px] tracking-widest shadow-md transition-all active:scale-95">
                        {selectedRoom === room.id ? 'Room Selected' : 'Select This Room'}
                      </Button>
                    </div>
                  </div>
                </div>
              </PerspectiveCard>
            </motion.div>
          ))}
        </div>

        {/* Booking Panel */}
        <div className="lg:col-span-5">
          <div className="bg-white p-10 sm:p-14 rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] border border-slate-100 sticky top-32">
            <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center tracking-tighter uppercase leading-none">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <CalendarIcon className="mr-3 text-teal-600" size={24} />
              </motion.div>
              Book a Slot
            </h3>

            {!selectedRoom ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200"
              >
                 <motion.div 
                   animate={{ y: [0, -5, 0] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto shadow-sm mb-6"
                 >
                    <Clock size={32} />
                 </motion.div>
                 <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Select a room to begin</p>
              </motion.div>
            ) : (
              <div className="space-y-10">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pick a Date</label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-bold shadow-inner outline-none transition-all"
                  />
                </motion.div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Hourly Slots (1-hr min)</label>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((slot, sidx) => (
                      <motion.button
                        key={slot}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: sidx * 0.05 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={(e) => handleSlotToggle(slot, e)}
                        className={cn(
                          "px-4 py-4 text-xs font-black rounded-2xl border-2 transition-all relative overflow-hidden",
                          selectedSlots.includes(slot)
                            ? "border-teal-600 bg-teal-600 text-white shadow-lg shadow-teal-200"
                            : "border-slate-100 bg-white text-slate-400 hover:border-slate-300 shadow-sm"
                        )}
                      >
                        <span className="relative z-10">{slot}</span>
                        {selectedSlots.includes(slot) && (
                          <motion.div
                            layoutId="slot-active"
                            className="absolute inset-0 bg-teal-600 -z-0"
                            animate={{ opacity: [1, 0.8, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                          />
                        )}
                        {ripples.map(ripple => (
                          <motion.span
                            key={ripple.id}
                            className="absolute bg-white/30 rounded-full pointer-events-none"
                            initial={{ width: 0, height: 0, x: ripple.x, y: ripple.y, opacity: 0.5 }}
                            animate={{ width: 500, height: 500, x: ripple.x - 250, y: ripple.y - 250, opacity: 0 }}
                            transition={{ duration: 0.6 }}
                          />
                        ))}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-10 border-t border-slate-100"
                >
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Hours</span>
                     <span className="font-black text-slate-900 font-mono italic text-xl">{selectedSlots.length} HR</span>
                  </div>
                  <div className="flex justify-between items-center mb-10">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</span>
                     <div className="text-right">
                        <div className="text-xs font-black text-teal-600 uppercase tracking-tighter mb-1">BDT</div>
                        <div className="text-3xl font-black text-slate-900 font-mono italic leading-none">
                            {(selectedSlots.length * (rooms.find(r => r.id === selectedRoom)?.pricePerHour || 0)).toLocaleString()}
                        </div>
                     </div>
                  </div>
                  <Button className="w-full py-6 rounded-2xl shadow-xl shadow-teal-100 uppercase font-black tracking-widest text-xs relative overflow-hidden group/btn" size="lg" disabled={selectedSlots.length === 0}>
                    <span className="relative z-10">Confirm Booking</span>
                    <motion.div 
                      animate={{ x: ['-100%', '250%'] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                      className="absolute top-0 bottom-0 w-12 bg-white/20 -skew-x-12 z-0"
                    />
                  </Button>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
