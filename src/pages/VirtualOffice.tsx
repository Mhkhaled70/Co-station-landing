/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Building2, Mail, PhoneCall, FileText, Check } from 'lucide-react';
import { Button } from '../components/Button';

export const VirtualOffice: React.FC = () => {
  const plans = [
    {
      title: 'Business Address',
      price: 2500,
      icon: <Building2 className="text-teal-600" size={32} />,
      desc: 'Use our premium Mirpur address for your business registration and branding.',
      features: ['Official Business Address', 'Mail Receiving', 'Courier Handling', 'Reciprocal Access']
    },
    {
      title: 'Mail Handling',
      price: 4000,
      icon: <Mail className="text-teal-600" size={32} />,
      desc: 'Let us manage your physical mail, digitize it, or forward it to you anywhere.',
      features: ['Daily Mail Scanning', 'Email Notifications', 'Shredding Service', 'Secure Storage']
    },
    {
      title: 'Call Answering',
      price: 6000,
      icon: <PhoneCall className="text-teal-600" size={32} />,
      desc: 'Professional receptionists to answer calls in your company name.',
      features: ['Dedicated Phone Line', 'Live Answering', 'Message Forwarding', 'Voicemail to Email']
    },
    {
      title: 'Company Registration',
      price: 15000,
      icon: <FileText className="text-teal-600" size={32} />,
      desc: 'Complete package to help you register your business at our address.',
      features: ['Trade License Support', 'Bank A/C Assistance', 'Legal Documentation', 'Tax ID Support']
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-slate-900 py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-teal-200 to-teal-600"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-black text-white mb-6 tracking-tighter uppercase leading-none"
          >
            Virtual <span className="text-teal-400">Office</span> Solutions
          </motion.h1>
          <p className="text-lg font-medium text-slate-400 leading-relaxed">Establish your presence in Dhaka without the cost of a physical office.</p>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-teal-600/10 rounded-full blur-[100px]"></div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-teal-50 group-hover:rotate-6 transition-all border border-slate-100">
                {plan.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none">{plan.title}</h3>
              <div className="mb-8 border-b border-slate-100 pb-8">
                <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest block mb-2">Monthly Fee</span>
                <div className="flex items-baseline">
                  <span className="text-3xl font-black text-slate-900 font-mono italic">BDT {plan.price.toLocaleString()}</span>
                  <span className="text-slate-400 font-bold ml-1 text-xs">/MO</span>
                </div>
              </div>
              <p className="text-slate-500 font-medium text-sm mb-10 leading-relaxed leading-relaxed">{plan.desc}</p>
              
              <ul className="space-y-4 mb-12 flex-grow">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center space-x-3 text-sm font-medium text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-teal-600" />
                    </div>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button variant="outline" className="w-full py-5 rounded-2xl uppercase tracking-widest text-[10px] font-black shadow-lg">Get This Plan</Button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
