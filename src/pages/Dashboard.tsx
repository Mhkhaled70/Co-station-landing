/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, Search, Bell, Plus, ExternalLink, Zap, Clock, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_BOOKINGS } from '../data/mockData';
import { cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Nav */}
        <div className="lg:col-span-3">
           <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sticky top-24">
              <div className="flex items-center space-x-3 mb-10 pb-6 border-b border-slate-50">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">MK</div>
                <div>
                  <div className="font-bold text-slate-900 leading-none mb-1">M. Khaled</div>
                  <div className="text-xs text-slate-500">Individual Member</div>
                </div>
              </div>
              
              <nav className="space-y-1">
                 {[
                   { name: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '/account/dashboard', active: true },
                   { name: 'My Bookings', icon: <Calendar size={18} />, href: '/account/bookings' },
                   { name: 'Notifications', icon: <Bell size={18} />, href: '#' },
                   { name: 'Settings', icon: <Search size={18} />, href: '/account/settings' },
                 ].map(item => (
                   <Link
                     key={item.name}
                     to={item.href}
                     className={cn(
                       "flex items-center space-x-3 p-4 rounded-xl font-bold transition-all",
                       item.active ? "bg-teal-600 text-white shadow-lg" : "text-slate-600 hover:bg-slate-50"
                     )}
                   >
                     {item.icon}
                     <span>{item.name}</span>
                   </Link>
                 ))}
              </nav>
           </div>
        </div>

        {/* Main Dashboard */}
        <div className="lg:col-span-9 space-y-8">
           {/* Header Stats */}
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
                 <div className="absolute -top-4 -right-4 w-24 h-24 bg-teal-50 rounded-full group-hover:scale-125 transition-transform" />
                 <div className="relative z-10">
                   <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Membership</div>
                   <div className="text-xl font-black text-slate-900 mb-1">Monthly Member</div>
                   <div className="text-xs font-bold text-teal-600">Renews July 15</div>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
                 <div>
                   <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Credits Remaining</div>
                   <div className="text-2xl font-black text-slate-900">8 / 10 Hours</div>
                 </div>
                 <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                    <div className="bg-teal-500 h-full w-[80%]" />
                 </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                 <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Active Days</div>
                 <div className="text-2xl font-black text-slate-900">12 Days</div>
                 <div className="text-xs font-bold text-slate-400 mt-1">This month</div>
              </div>
           </div>

           {/* Quick Actions */}
           <div className="flex flex-wrap gap-4">
              <Link to="/spaces">
                <Button className="rounded-2xl py-6 px-10 flex items-center shadow-lg hover:translate-y-[-2px] transition-all">
                   <Plus className="mr-2" /> Book a Desk
                </Button>
              </Link>
              <Link to="/meeting-rooms">
                <Button variant="outline" className="rounded-2xl py-6 px-10 flex items-center bg-white shadow-sm hover:translate-y-[-2px] transition-all">
                   <Users className="mr-2" /> Book Meeting Room
                </Button>
              </Link>
              <Button variant="ghost" className="rounded-2xl py-6 px-10 text-slate-500 hover:text-teal-600">
                 <Plus className="mr-2" /> Add Team Member
              </Button>
           </div>

           {/* Upcoming Bookings */}
           <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                 <h2 className="text-xl font-bold text-slate-900">Upcoming Bookings</h2>
                 <Link to="/account/bookings" className="text-sm font-bold text-teal-600 hover:underline flex items-center">
                   View All <ExternalLink size={14} className="ml-1" />
                 </Link>
              </div>
              <div className="divide-y divide-slate-50">
                 {MOCK_BOOKINGS.filter(b => b.status === 'upcoming').map(booking => (
                   <div key={booking.id} className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                           {booking.spaceName.includes('Desk') ? <Zap size={24} /> : <Clock size={24} />}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 uppercase tracking-tight">{booking.spaceName}</div>
                          <div className="text-sm text-slate-500 font-medium">{booking.date} {booking.timeSlot ? `• ${booking.timeSlot}` : ''}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 w-full sm:w-auto">
                        <Button variant="ghost" className="flex-1 sm:flex-none py-2 text-red-500 hover:text-red-600 hover:bg-red-50">Cancel</Button>
                        <Button variant="outline" className="flex-1 sm:flex-none py-2 bg-white">Reschedule</Button>
                      </div>
                   </div>
                 ))}
                 {MOCK_BOOKINGS.filter(b => b.status === 'upcoming').length === 0 && (
                   <div className="p-12 text-center text-slate-400">No upcoming bookings</div>
                 )}
              </div>
           </div>

           {/* Usage Summary */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <RocketIcon size={120} />
                 </div>
                 <h3 className="text-lg font-bold mb-6">Account Notifications</h3>
                 <div className="space-y-4 relative z-10">
                    {[
                      'Invoicing for June is ready.',
                      'New "Community Networking" event next Friday.',
                      'Refer a friend and get 20% off next month!'
                    ].map((n, i) => (
                      <div key={i} className="flex items-start space-x-3 text-sm">
                         <div className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 flex-shrink-0" />
                         <span className="text-slate-300">{n}</span>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-indigo-600 rounded-3xl p-8 text-white">
                 <h3 className="text-lg font-bold mb-6">Quick Connectivity</h3>
                 <p className="text-indigo-100 text-sm mb-8">Access our high-speed fiber network instantly using your personalized credentials.</p>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center bg-indigo-700/50 p-4 rounded-xl">
                       <span className="text-xs font-bold uppercase tracking-widest opacity-60">SSID</span>
                       <span className="font-mono font-bold tracking-tight">CoStation_Gold</span>
                    </div>
                    <div className="flex justify-between items-center bg-indigo-700/50 p-4 rounded-xl">
                       <span className="text-xs font-bold uppercase tracking-widest opacity-60">Key</span>
                       <span className="font-mono font-bold tracking-tight">CoWork_Mirpur_2026</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

import { Rocket as RocketIcon } from 'lucide-react';
