/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Smartphone, ShieldCheck, Ticket } from 'lucide-react';
import { Button } from '../components/Button';
import { SPACES } from '../data/mockData';
import { cn } from '../lib/utils';

export const Checkout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const spaceId = location.state?.spaceId || '1';
  const space = SPACES.find(s => s.id === spaceId) || SPACES[0];

  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [addons, setAddons] = useState({
    printing: false,
    locker: false,
    guest: false
  });

  const totals = {
    base: space.pricePerMonth || space.pricePerDay || space.pricePerHour || 0,
    addons: (addons.printing ? 500 : 0) + (addons.locker ? 1000 : 0) + (addons.guest ? 800 : 0)
  };

  const handleComplete = () => {
    navigate('/confirmation');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Main Content */}
        <div className="lg:col-span-8 space-y-8">
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <h1 className="text-3xl font-black text-slate-900 mb-8 tracking-tighter">Review Your Booking</h1>
             
             <div className="flex flex-col sm:flex-row gap-6 mb-10 pb-10 border-b border-slate-100">
                <div className="w-full sm:w-48 h-32 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-slate-400">IMG</div>
                <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1 leading-none uppercase tracking-tight">{space.name}</h3>
                   <p className="text-slate-500 text-sm mb-4">Beside Mirpur Metro station, Dhaka</p>
                   <div className="flex space-x-6 text-sm font-bold text-slate-700">
                      <div>Date: <span className="text-teal-600">June 15, 2026</span></div>
                      <div>Duration: <span className="text-teal-600">1 Month</span></div>
                   </div>
                </div>
             </div>

             <div className="mb-10">
                <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Add-ons</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   {[
                     { id: 'printing', name: 'Printing Credits', price: 500, desc: '50 free B&W pages' },
                     { id: 'locker', name: 'Secure Locker', price: 1000, desc: 'Your own private locker' },
                     { id: 'guest', name: 'Extra Guest', price: 800, desc: 'Bring a guest for a day' },
                   ].map(addon => (
                     <button
                        key={addon.id}
                        onClick={() => setAddons({ ...addons, [addon.id]: !addons[addon.id as keyof typeof addons] })}
                        className={cn(
                          "p-4 rounded-2xl border-2 transition-all text-left",
                          addons[addon.id as keyof typeof addons] 
                           ? "border-teal-600 bg-teal-50 ring-4 ring-teal-100" 
                           : "border-slate-100 bg-white hover:border-slate-200"
                        )}
                     >
                        <div className="font-bold text-slate-900">{addon.name}</div>
                        <div className="text-xs text-slate-500 mb-2">{addon.desc}</div>
                        <div className="text-sm font-bold text-teal-600">BDT {addon.price}</div>
                     </button>
                   ))}
                </div>
             </div>

             <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Payment Method</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                   {[
                     { id: 'bkash', name: 'bKash', icon: <Smartphone /> },
                     { id: 'nagad', name: 'Nagad', icon: <Smartphone /> },
                     { id: 'visa', name: 'VISA/MC', icon: <CreditCard /> },
                     { id: 'bank', name: 'Transfer', icon: <Wallet /> },
                   ].map(method => (
                     <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={cn(
                          "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all space-y-3",
                          paymentMethod === method.id 
                            ? "border-teal-600 bg-teal-50 text-teal-700" 
                            : "border-slate-100 bg-white hover:border-slate-200 text-slate-500"
                        )}
                     >
                        <div className={cn(paymentMethod === method.id ? "text-teal-600" : "text-slate-400")}>{method.icon}</div>
                        <div className="text-sm font-bold uppercase tracking-tighter">{method.name}</div>
                     </button>
                   ))}
                </div>
             </div>
           </div>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-4 sticky top-32">
           <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                 <div className="flex justify-between text-slate-600 text-sm">
                    <span>{space.name}</span>
                    <span className="font-bold">BDT {totals.base.toLocaleString()}</span>
                 </div>
                 {addons.printing && <div className="flex justify-between text-slate-600 text-sm">
                    <span>Printing Credits</span>
                    <span className="font-bold">BDT 500</span>
                 </div>}
                 {addons.locker && <div className="flex justify-between text-slate-600 text-sm">
                    <span>Secure Locker</span>
                    <span className="font-bold">BDT 1,000</span>
                 </div>}
                 {addons.guest && <div className="flex justify-between text-slate-600 text-sm">
                    <span>Extra Guest</span>
                    <span className="font-bold">BDT 800</span>
                 </div>}
                 
                 <div className="pt-4 border-t border-slate-100">
                    <div className="relative">
                       <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                       <input type="text" placeholder="Promo Code" className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm" />
                    </div>
                 </div>
              </div>

              <div className="space-y-2 mb-10">
                 <div className="flex justify-between items-center text-slate-500 text-sm">
                    <span>Subtotal</span>
                    <span>BDT {(totals.base + totals.addons).toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center text-slate-500 text-sm">
                    <span>Tax (5%)</span>
                    <span>BDT {((totals.base + totals.addons) * 0.05).toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-100 text-xl font-black text-slate-900">
                    <span>Total</span>
                    <span className="text-teal-600">BDT {((totals.base + totals.addons) * 1.05).toLocaleString()}</span>
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="flex items-start space-x-3 cursor-pointer group">
                    <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                    <span className="text-xs text-slate-500 leading-tight group-hover:text-slate-700 transition-colors">I agree to the CoStation Terms of Service and Privacy Policy.</span>
                 </label>
                 <Button size="lg" className="w-full py-4 rounded-2xl shadow-lg ring-4 ring-teal-50" onClick={handleComplete}>
                    Complete Booking
                 </Button>
              </div>

              <div className="mt-8 flex items-center justify-center space-x-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                 <ShieldCheck size={16} />
                 <span>Secure Checkout</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
