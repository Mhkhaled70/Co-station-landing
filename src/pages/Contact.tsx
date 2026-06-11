/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-slate-50 py-24 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div>
            <h1 className="text-5xl font-black text-slate-900 mb-8 tracking-tighter leading-none uppercase">Get in touch</h1>
            <p className="text-lg text-slate-600 mb-12">Looking for a desk, a private office, or a virtual presence in Dhaka? We're here to help you scale.</p>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-teal-600 text-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-200">
                  <MapPin size={28} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1 leading-none uppercase tracking-tight">Main Hub</h3>
                   <p className="text-slate-500 leading-relaxed font-medium">Level-6, House-12, Block-C, Mirpur Main Road, Dhaka 1216 (Beside Mirpur 11 Metro)</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-teal-600 text-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-200">
                  <Phone size={28} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1 leading-none uppercase tracking-tight">Contact Nos</h3>
                   <p className="text-slate-500 font-medium leading-loose">
                      Support: +880 1234 567890<br/>
                      Sales: +880 1987 654321
                   </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-teal-600 text-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-200">
                  <Mail size={28} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1 leading-none uppercase tracking-tight">Email Us</h3>
                   <p className="text-slate-500 font-medium">hello@costation.com.bd</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-slate-200">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Connect with us</h4>
              <div className="flex space-x-6">
                 <a href="https://facebook.com/costationbd" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:text-teal-600 hover:scale-110 transition-all"><Facebook /></a>
                 <a href="#" className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:text-teal-600 hover:scale-110 transition-all"><Instagram /></a>
                 <a href="#" className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:text-teal-600 hover:scale-110 transition-all"><Linkedin /></a>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 sm:p-14 rounded-[50px] shadow-2xl border border-slate-100 flex flex-col justify-center">
            <h2 className="text-3xl font-black text-slate-900 mb-10 tracking-tighter uppercase leading-none">Drop us a line</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                     <input required type="text" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-medium" placeholder="E.g. Tanvir" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                     <input required type="email" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-medium" placeholder="E.g. tanvir@gmail.com" />
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input required type="tel" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-medium" placeholder="+880 1xxx xxxxxx" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea required rows={4} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-medium" placeholder="How can we help you work better?"></textarea>
               </div>
               <Button className="w-full py-5 rounded-2xl shadow-lg ring-4 ring-teal-50 group uppercase font-black tracking-widest text-xs" size="lg">
                  Submit Enquiry <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
               </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[450px] w-full bg-slate-50 relative overflow-hidden">
         <iframe
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5!2d90.3563!3d23.8223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0e40b9b3d05%3A0x5c0f1b1e6c3d4a2f!2sMirpur%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1"
           width="100%"
           height="100%"
           style={{ border: 0 }}
           allowFullScreen
           loading="lazy"
           referrerPolicy="no-referrer-when-downgrade"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent h-24 bottom-0 z-10 pointer-events-none" />
      </section>
    </div>
  );
};
