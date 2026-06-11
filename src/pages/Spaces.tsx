/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Wifi, Clock, Users, Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/Button';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { SPACES } from '../data/mockData';
import { Space } from '../types';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import { PerspectiveCard } from '../components/motion/PerspectiveCard';
import { CountUp } from '../components/motion/MotionHelpers';

export const Spaces: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCapacity, setFilterCapacity] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSpaces = useMemo(() => {
    return SPACES.filter(space => {
      const matchesType = filterType === 'all' || space.type === filterType;
      const matchesCapacity = filterCapacity === 0 || space.capacity >= filterCapacity;
      const matchesSearch = space.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesCapacity && matchesSearch;
    });
  }, [filterType, filterCapacity, searchQuery]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-white py-20 px-6 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Our Spaces</RevealOnScroll>
          <p className="text-lg font-medium text-slate-500 max-w-2xl leading-relaxed">From a hot desk for an hour to a private office for a year, find the right space to do your best work.</p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 py-6 px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <motion.div 
              whileFocus={{ scale: 1.02 }}
              className="relative w-full md:w-80"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search spaces (e.g. cabin, desk)..."
                className="pl-12 pr-6 py-4 w-full bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 text-sm font-medium shadow-inner transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </motion.div>
            
            <motion.div whileFocus={{ scale: 1.02 }}>
              <select
                className="bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-black uppercase tracking-widest focus:ring-2 focus:ring-teal-500 cursor-pointer shadow-sm transition-all outline-none"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">Every Space Type</option>
                <option value="hot-desk">Open Desk</option>
                <option value="dedicated-desk">Dedicated Desk</option>
                <option value="private-cabin">Private Cabin</option>
                <option value="private-office">Private Office</option>
                <option value="meeting-room">Meeting/Conference</option>
                <option value="vip">VIP Cabin</option>
              </select>
            </motion.div>

            <motion.div whileFocus={{ scale: 1.02 }}>
              <select
                className="bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-black uppercase tracking-widest focus:ring-2 focus:ring-teal-500 cursor-pointer shadow-sm transition-all outline-none"
                value={filterCapacity}
                onChange={(e) => setFilterCapacity(Number(e.target.value))}
              >
                <option value={0}>Any Capacity</option>
                <option value={1}>1 Person</option>
                <option value={2}>2-4 Persons</option>
                <option value={5}>5-10 Persons</option>
                <option value={11}>11+ Persons</option>
              </select>
            </motion.div>
          </div>
          
          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center space-x-3 text-xs font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-50 px-4 py-2 rounded-full border border-slate-100"
          >
            <SlidersHorizontal size={14} className="text-teal-500" />
            <span>Showing {filteredSpaces.length} Results</span>
          </motion.div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {filteredSpaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredSpaces.map((space, idx) => (
                <motion.div
                  layout
                  key={space.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ delay: idx * 0.05, type: 'spring', damping: 20, stiffness: 100 }}
                >
                  <PerspectiveCard className="h-full">
                    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 h-full group flex flex-col">
                      <div className="overflow-hidden relative">
                        <PlaceholderImage src={space.imageUrl} text={space.imageLabel} className="aspect-[1.4] w-full group-hover:scale-110 transition-transform duration-700 hover:hue-rotate-15" />
                        <div className="absolute top-6 left-6 flex flex-col gap-2">
                           <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-teal-600 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm border border-slate-100">{space.type.replace('-', ' ')}</span>
                        </div>
                      </div>
                      <div className="p-10 flex-grow flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                          <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">{space.name}</h3>
                          <div className="flex items-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
                            <motion.div whileHover={{ scale: 1.2 }}>
                              <Users size={14} className="mr-2 text-teal-500" />
                            </motion.div>
                            {space.capacity} Pax
                          </div>
                        </div>
                        
                        <p className="text-slate-500 text-sm mb-8 font-medium leading-relaxed line-clamp-2">{space.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-10">
                          {space.amenities.slice(0, 3).map(amenity => (
                            <span key={amenity} className="inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-400 border border-slate-100">
                               {amenity}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-8 border-t border-slate-50">
                          <div className="flex flex-col">
                            <div className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-1 leading-none">Starting from</div>
                            <div className="text-2xl font-black text-slate-900 font-mono italic">
                              <CountUp value={space.pricePerMonth || space.pricePerDay || space.pricePerHour || 0} prefix="BDT " />
                            </div>
                          </div>
                          <Link to="/checkout" state={{ spaceId: space.id }}>
                            <Button className="rounded-2xl px-10 py-5 uppercase font-black text-[10px] tracking-[0.2em] shadow-lg shadow-teal-100 relative overflow-hidden group/btn overflow-hidden">
                              <span className="relative z-10 transition-colors group-hover/btn:text-white">Book</span>
                              <motion.div
                                initial={{ y: '100%' }}
                                whileHover={{ y: 0 }}
                                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                                className="absolute inset-0 bg-teal-800 z-0 origin-bottom"
                                style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0% 100%)' }}
                              />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </PerspectiveCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="mb-6 inline-flex p-4 bg-slate-100 rounded-full text-slate-400">
              <Search size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No spaces found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your filters or search query.</p>
            <Button variant="ghost" className="mt-6" onClick={() => { setFilterType('all'); setFilterCapacity(0); setSearchQuery(''); }}>Clear All Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
};
