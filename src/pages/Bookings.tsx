/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Download, RefreshCw, FileText, Filter, ChevronLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_BOOKINGS } from '../data/mockData';
import { cn } from '../lib/utils';

export const Bookings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');

  const filteredBookings = MOCK_BOOKINGS.filter(b => b.status === activeTab);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
           <Link to="/account/dashboard" className="text-sm font-bold text-slate-400 hover:text-teal-600 mb-6 flex items-center">
              <ChevronLeft size={16} /> Back to Dashboard
           </Link>
           <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div>
                 <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">My Bookings</h1>
                 <p className="text-slate-500 font-medium">Manage your workspace history and future visits.</p>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-2xl p-1.5 border border-slate-200">
                 {['upcoming', 'past', 'cancelled'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={cn(
                        "px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all",
                        activeTab === tab ? "bg-slate-900 text-white shadow-lg" : "text-slate-400 hover:text-slate-900"
                      )}
                    >
                      {tab}
                    </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden relative">
           {/* Filters */}
           <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex items-center space-x-2 text-slate-400">
                 <Filter size={16} />
                 <span className="text-xs font-bold uppercase tracking-widest">Filter results</span>
              </div>
              <div className="flex space-x-4">
                 <select className="bg-white border-none rounded-lg text-xs font-bold px-4 py-2 ring-1 ring-slate-100 focus:ring-teal-500">
                    <option>All Spaces</option>
                    <option>Hot Desks</option>
                    <option>Private Offices</option>
                    <option>Meeting Rooms</option>
                 </select>
                 <select className="bg-white border-none rounded-lg text-xs font-bold px-4 py-2 ring-1 ring-slate-100 focus:ring-teal-500">
                    <option>Last 30 Days</option>
                    <option>Last 6 Months</option>
                    <option>2026</option>
                 </select>
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="border-b border-slate-50 uppercase text-[10px] font-black text-slate-400 tracking-[0.2em]">
                       <th className="px-8 py-6">Date</th>
                       <th className="px-8 py-6">Space / Description</th>
                       <th className="px-8 py-6">Duration</th>
                       <th className="px-8 py-6 text-right">Amount</th>
                       <th className="px-8 py-6 text-center">Status</th>
                       <th className="px-8 py-6">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                    {filteredBookings.map((booking) => (
                       <tr key={booking.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-8 py-8">
                             <div className="font-bold text-slate-900 leading-none">{booking.date}</div>
                             <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">{booking.timeSlot || 'Full Day'}</div>
                          </td>
                          <td className="px-8 py-8">
                             <div className="font-bold text-slate-900 uppercase tracking-tight">{booking.spaceName}</div>
                             <div className="text-[10px] text-teal-600 font-bold uppercase mt-1">Mirpur 11 Branch</div>
                          </td>
                          <td className="px-8 py-8">
                             <div className="text-slate-600 font-medium">{booking.duration}</div>
                          </td>
                          <td className="px-8 py-8 text-right font-black text-slate-900 tracking-tight">
                             BDT {booking.amount.toLocaleString()}
                          </td>
                          <td className="px-8 py-8">
                             <div className="flex justify-center">
                                <span className={cn(
                                   "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                                   booking.status === 'upcoming' ? "bg-teal-100 text-teal-700" :
                                   booking.status === 'past' ? "bg-slate-100 text-slate-500" :
                                   "bg-red-100 text-red-600"
                                )}>
                                   {booking.status}
                                </span>
                             </div>
                          </td>
                          <td className="px-8 py-8">
                             <div className="flex items-center space-x-2">
                                <button title="Download Invoice" className="p-2 text-slate-400 hover:text-teal-600 bg-slate-50 rounded-lg hover:bg-teal-50 transition-all">
                                   <Download size={16} />
                                </button>
                                {booking.status === 'past' && (
                                   <button title="Rebook" className="p-2 text-slate-400 hover:text-teal-600 bg-slate-50 rounded-lg hover:bg-teal-50 transition-all">
                                      <RefreshCw size={16} />
                                   </button>
                                )}
                                <button title="Details" className="p-2 text-slate-400 hover:text-teal-600 bg-slate-50 rounded-lg hover:bg-teal-50 transition-all">
                                   <FileText size={16} />
                                </button>
                             </div>
                          </td>
                       </tr>
                    ))}
                    {filteredBookings.length === 0 && (
                       <tr>
                          <td colSpan={6} className="px-8 py-20 text-center text-slate-400">
                             <Calendar size={48} className="mx-auto mb-4 opacity-10" />
                             <p className="font-bold uppercase tracking-widest text-xs">No {activeTab} bookings found</p>
                          </td>
                       </tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="mt-12 text-center">
           <Link to="/spaces">
              <Button size="lg" className="rounded-2xl px-12 py-5 shadow-xl">
                 Book a New Space
              </Button>
           </Link>
        </div>
      </div>
    </div>
  );
};
