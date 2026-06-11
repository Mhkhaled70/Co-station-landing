/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, Shield, Bell, CreditCard, Mail, Trash2, Camera, LogOut, ChevronRight, QrCode } from 'lucide-react';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export const Settings: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12 flex justify-between items-end">
           <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Settings</h1>
              <p className="text-slate-500 font-medium">Manage your profile, billing, and account preferences.</p>
           </div>
           <Button variant="outline" className="rounded-xl border-slate-200 text-slate-500 font-bold hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all">
              <LogOut size={18} className="mr-2" /> Logout
           </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
           {/* Navigation Tabs (Simulated) */}
           <div className="md:col-span-3">
              <nav className="space-y-1">
                 {[
                    { name: 'Profile', icon: <User size={18} />, active: true },
                    { name: 'Billing', icon: <CreditCard size={18} /> },
                    { name: 'Notifications', icon: <Bell size={18} /> },
                    { name: 'Security', icon: <Shield size={18} /> },
                 ].map(item => (
                    <button
                      key={item.name}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl font-bold transition-all text-left",
                        item.active ? "bg-white shadow-sm text-teal-600 ring-1 ring-slate-100" : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                         {item.icon}
                         <span>{item.name}</span>
                      </div>
                      {item.active && <ChevronRight size={14} />}
                    </button>
                 ))}
              </nav>
           </div>

           {/* Content */}
           <div className="md:col-span-9 space-y-8">
              {/* Profile Section */}
              <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
                 <h2 className="text-xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-50">Profile Information</h2>
                 <div className="flex flex-col sm:flex-row items-center gap-8 mb-10">
                    <div className="relative group">
                       <div className="w-24 h-24 bg-slate-200 rounded-[2rem] flex items-center justify-center font-bold text-slate-400 text-2xl group-hover:bg-slate-300 transition-colors">MK</div>
                       <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-slate-100 text-teal-600 hover:scale-110 transition-transform">
                          <Camera size={16} />
                       </button>
                    </div>
                    <div className="flex-grow space-y-1 text-center sm:text-left">
                       <div className="font-bold text-slate-900 text-lg uppercase tracking-tight leading-none">M. Khaled</div>
                       <p className="text-slate-500 text-xs font-bold uppercase tracking-widest\">Mirpur, Dhaka, BD • Member since June 2026</p>
                    </div>
                 </div>

                 <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                       <input type="text" defaultValue="M. Khaled" className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-teal-500 font-medium" />
                    </div>
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                       <input type="tel" defaultValue="+880 1234 567890" className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-teal-500 font-medium" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                       <input type="email" defaultValue="khaled@example.com" className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-teal-500 font-medium" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Company (Optional)</label>
                       <input type="text" placeholder="Your startup name..." className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-teal-500 font-medium" />
                    </div>
                    <div className="sm:col-span-2 pt-4">
                       <Button className="w-full sm:w-auto px-10 rounded-xl">Save Changes</Button>
                    </div>
                 </form>
              </section>

              {/* Access Section */}
              <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
                 <h2 className="text-xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-50">Quick Access</h2>
                 <div className="bg-slate-900 rounded-3xl p-10 flex flex-col items-center justify-center text-center text-white">
                    <div className="p-6 bg-white rounded-3xl mb-8">
                       <QrCode size={120} className="text-slate-900" />
                    </div>
                    <p className="text-xl font-black mb-2 tracking-tighter uppercase">Your Access QR Code</p>
                    <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                       Scan this code at the CoStation Mirpur entrance for seamless 24/7 access.
                    </p>
                    <Button variant="ghost" className="mt-6 text-teal-400 hover:text-teal-300">Download Access Card</Button>
                 </div>
              </section>

              {/* Danger Zone */}
              <section className="bg-white rounded-[32px] p-8 shadow-sm border border-red-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                 <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-none mb-2">Cancel Membership</h3>
                    <p className="text-slate-500 text-xs">This will end your access to CoStation facilities at the end of the current billing cycle.</p>
                 </div>
                 <Button variant="danger" className="rounded-xl px-8 flex items-center">
                    <Trash2 size={16} className="mr-2" /> Cancel Subscription
                 </Button>
              </section>
           </div>
        </div>
      </div>
    </div>
  );
};
