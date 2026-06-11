/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Users, Target, BarChart, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { PlaceholderImage } from '../components/PlaceholderImage';

export const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Brand Story */}
      <section className="py-32 px-6 sm:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-teal-600 font-black uppercase tracking-[0.2em] text-[10px] mb-6">Our Brand Story</h2>
          <h1 className="text-5xl sm:text-6xl font-black text-slate-900 mb-10 tracking-tighter uppercase leading-none">Redefining <br/><span className="text-teal-600">Workspace</span> in Dhaka</h1>
          <p className="text-lg font-medium text-slate-500 mb-8 leading-relaxed">
            CoStation was born out of a simple observation: Dhaka's productivity is often hindered by traffic and a lack of professional infrastructure. 
          </p>
          <div className="p-8 bg-slate-50 rounded- [3rem] border border-slate-100 mb-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-teal-600"></div>
            <p className="text-lg text-slate-800 font-bold italic leading-relaxed">
              "Our mission is to provide the most accessible, high-spec, and inspiring workspace for the modern professional, localized right where they need it."
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 pt-4">
            <div>
               <div className="text-4xl font-black text-teal-600 mb-2 font-mono italic">500+</div>
               <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Members</div>
            </div>
            <div>
               <div className="text-4xl font-black text-teal-600 mb-2 font-mono italic">80+</div>
               <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Companies</div>
            </div>
            <div>
               <div className="text-4xl font-black text-teal-600 mb-2 font-mono italic">3+</div>
               <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Years</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-teal-50 rounded-[4rem] -z-10 rotate-3"></div>
          <PlaceholderImage src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80" text="CoStation Founders and Team" className="aspect-[4/5] w-full rounded-[3.5rem] shadow-2xl" />
        </div>
      </section>

      {/* Our Team */}
      <section className="py-32 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] mb-4">Leadership</h2>
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Our Team</h1>
          <p className="text-lg font-medium text-slate-500 max-w-2xl mx-auto">The people behind the most accessible workspace in Dhaka.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { name: 'Rahat Ahmed', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
            { name: 'Sarah Tabassum', role: 'Community Manager', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
            { name: 'Karimul Haq', role: 'Operations Lead', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
          ].map((member, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-64 h-64 rounded-full overflow-hidden mb-8 border-4 border-slate-50 shadow-lg transition-transform duration-500 group-hover:scale-105">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">{member.name}</h3>
              <p className="text-teal-600 font-bold text-sm uppercase tracking-widest leading-none">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 px-6 sm:px-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
             <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8">
                <Target size={32} />
             </div>
             <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">Accessibility</h3>
             <p className="text-slate-500 font-medium leading-relaxed">We choose locations that save you time. Being beside the Metro station isn't a coincidence—it's our primary promise.</p>
          </div>
          <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
             <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8">
                <Users size={32} />
             </div>
             <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">Community</h3>
             <p className="text-slate-500 font-medium leading-relaxed">We're not just renting desks; we're building a network. We foster collaboration and shared growth for all members.</p>
          </div>
          <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
             <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8">
                <BarChart size={32} />
             </div>
             <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">Innovation</h3>
             <p className="text-slate-500 font-medium leading-relaxed">From smart locks to high-spec video conferencing, we invest in technology that makes your workday smoother.</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] mb-4">Connect</h2>
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Get in Touch</h1>
          <p className="text-lg font-medium text-slate-500">Have questions about our space or plans? Send us a message.</p>
        </div>
        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input type="text" className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-bold shadow-inner" placeholder="John Doe" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input type="email" className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-bold shadow-inner" placeholder="john@example.com" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
            <input type="tel" className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-bold shadow-inner" placeholder="+880 1xxx xxxxxx" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
            <textarea rows={5} className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 font-bold shadow-inner" placeholder="Tell us about your requirements..."></textarea>
          </div>
          <Button className="w-full py-6 rounded-3xl uppercase font-black tracking-widest text-xs shadow-xl" size="lg">
             Send Message <Send className="ml-3 transition-transform group-hover:translate-x-1" size={20} />
          </Button>
        </form>
      </section>
    </div>
  );
};
