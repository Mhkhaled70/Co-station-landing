/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, ArrowRight, Train, Car, Bus } from 'lucide-react';
import { Button } from '../components/Button';
import { PlaceholderImage } from '../components/PlaceholderImage';

export const Locations: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <section className="py-20 px-4 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Mirpur Branch</h1>
            <p className="text-lg text-slate-600 mb-10">Strategically located for maximum accessibility and productivity.</p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                 <MapPin className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                 <div>
                    <div className="font-bold text-slate-900 mb-1 leading-none uppercase tracking-wider text-xs">Address</div>
                    <p className="text-slate-600">Level-6, House-12, Block-C, Mirpur Main Road, Dhaka 1216</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
                    <Phone className="text-teal-600" size={20} />
                    <span className="text-slate-700 font-medium">+880 1234 567890</span>
                 </div>
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
                    <MessageSquare className="text-teal-600" size={20} />
                    <span className="text-slate-700 font-medium">WhatsApp Us</span>
                 </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
                 <Clock className="text-teal-600" size={20} />
                 <div>
                   <span className="text-slate-700 font-medium block">Working Hours</span>
                   <span className="text-slate-500 text-sm">Sat - Thu: 9 AM - 9 PM</span>
                 </div>
              </div>
            </div>

            <Button className="mt-10 group" size="lg">
              Get Directions <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </div>
          
          <div className="md:w-1/2 w-full">
            <div className="bg-slate-200 border border-slate-100 rounded-3xl h-[500px] flex items-center justify-center mb-6 overflow-hidden relative">
               <iframe
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5!2d90.3563!3d23.8223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0e40b9b3d05%3A0x5c0f1b1e6c3d4a2f!2sMirpur%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1"
                 width="100%"
                 height="100%"
                 style={{ border: 0, borderRadius: 'inherit' }}
                 allowFullScreen
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
            <div className="flex gap-2 justify-center">
               {[1, 2, 3, 4, 5].map(i => (
                 <div key={i} className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-300">
                    <Train size={20} />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Access Info */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">How to Get There</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 mx-auto mb-6">
              <Train size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Metro Rail</h3>
            <p className="text-slate-600 text-sm">Take any metro to Mirpur 11 station. We are a 60-second walk from Exit 2.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 mx-auto mb-6">
              <Car size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Parking</h3>
            <p className="text-slate-600 text-sm">Basement parking available for members. Street parking and nearby mall parking also accessible.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 mx-auto mb-6">
              <Bus size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Bus Routes</h3>
            <p className="text-slate-600 text-sm">Multiple bus lines connect to Mirpur Main Road from all over Dhaka.</p>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-24 px-4 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Inside CoStation</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
             <PlaceholderImage src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" text="Main Lounge Area" className="col-span-2 row-span-2 rounded-2xl" />
             <PlaceholderImage src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80" text="Open Desk Section" className="col-span-1 rounded-2xl" />
             <PlaceholderImage src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80" text="Private Cabins" className="col-span-1 rounded-2xl" />
             <PlaceholderImage src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80" text="Coffee Bar" className="col-span-2 rounded-2xl" />
             <PlaceholderImage src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80" text="Conference Room" className="col-span-2 rounded-2xl" />
          </div>
        </div>
      </section>
    </div>
  );
};
