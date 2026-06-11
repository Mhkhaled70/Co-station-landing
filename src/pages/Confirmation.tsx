/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download, Printer, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

export const Confirmation: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-xl w-full bg-white p-12 rounded-[48px] shadow-2xl border border-slate-100 text-center relative overflow-hidden">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-10 animate-bounce">
          <CheckCircle2 size={48} />
        </div>
        
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Booking Confirmed!</h1>
        <p className="text-slate-500 mb-10 leading-relaxed px-4">
          Success! Your workspace is reserved. We've sent the details and your QR access code to your email.
        </p>

        {/* Booking Card */}
        <div className="bg-slate-50 p-8 rounded-3xl text-left border border-slate-100 mb-12">
           <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Booking Reference</span>
              <span className="font-mono font-bold text-teal-600 tracking-tighter">CS-2026-99120</span>
           </div>
           <div className="space-y-4">
              <div>
                 <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-tighter">Space</div>
                 <div className="font-black text-slate-900 tracking-tight leading-none uppercase">Private Cabin (4 Persons)</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-tighter">Starts On</div>
                   <div className="font-bold text-slate-800">June 15, 2026</div>
                 </div>
                 <div>
                   <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-tighter">Duration</div>
                   <div className="font-bold text-slate-800">1 Month</div>
                 </div>
              </div>
           </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
           <Button variant="outline" className="flex-1 py-4">
              <Download size={18} className="mr-2" /> Download Invoice
           </Button>
           <Button variant="outline" className="flex-1 py-4">
              <Printer size={18} className="mr-2" /> Print Access Pass
           </Button>
        </div>

        <Link to="/spaces">
           <Button className="w-full group" size="lg">
              Book Another Space <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
           </Button>
        </Link>
        
        <div className="mt-10 border-t border-slate-100 pt-8">
           <Link to="/account/dashboard" className="text-sm font-bold text-teal-600 hover:underline">Go to My Dashboard</Link>
        </div>
      </div>
    </div>
  );
};
