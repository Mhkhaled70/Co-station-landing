/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Wifi, Clock, Shield, Briefcase, ChevronRight, Check, MapPin, Rocket, Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { SPACES, MEMBERSHIP_PLANS } from '../data/mockData';
import { cn } from '../lib/utils';
import { RevealOnScroll, RevealSection } from '../components/motion/RevealOnScroll';
import { PerspectiveCard } from '../components/motion/PerspectiveCard';
import { CharacterFlip, GlitchText, Typewriter, HeroParticles, MeshBackground, CountUp, WavyDivider } from '../components/motion/MotionHelpers';

export const Home: React.FC = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="overflow-x-hidden">
      {/* Main Content Area (Split Layout Hero) */}
      <main ref={heroRef} className="flex-1 lg:grid lg:grid-cols-12 overflow-hidden bg-white relative">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" 
            alt="Hero Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <MeshBackground />
          <HeroParticles />
        </motion.div>
        
        {/* Hero Section (Left) */}
        <section className="col-span-7 flex flex-col justify-center px-6 sm:px-12 py-16 lg:py-24 bg-transparent relative z-10">
          <div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="mb-6 inline-block"
            >
              <span className="px-3 py-1 bg-teal-50 text-teal-700 text-[11px] font-bold uppercase tracking-widest rounded-full border border-teal-100">Mirpur Metro Adjacent</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] text-slate-900 mb-8 tracking-tight">
              <CharacterFlip text="Flexible Coworking" /> <br/>
              <span className="inline-block">beside</span> <span className="text-teal-600 underline decoration-teal-100 decoration-8 inline-block"><GlitchText text="Metro Station" /></span>
            </h1>
            
            <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed">
              <Typewriter text="Work smarter. Hot desks, private cabins, and meeting rooms — by the hour, day, or month in the heart of Dhaka." delay={1} />
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 1.5 }}
              >
                <Link to="/spaces">
                  <Button size="lg" className="px-10 py-5 bg-teal-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl w-full sm:w-auto transition-all hover:scale-105 active:scale-95 group relative overflow-hidden">
                    <span className="relative z-10">Book Now</span>
                    <motion.div 
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                      className="absolute top-0 bottom-0 w-8 bg-white/20 -skew-x-12 z-0"
                    />
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 1.6 }}
              >
                <Link to="/book-a-tour">
                  <Button variant="outline" size="lg" className="px-10 py-5 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg shadow-sm hover:border-teal-600 w-full sm:w-auto transition-all hover:scale-105 active:scale-95">Take a Virtual Tour</Button>
                </Link>
              </motion.div>
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                { val: 6, label: 'Gigabit Fiber', prefix: 'WiFi ' },
                { val: 24, label: 'Access', suffix: '/7' },
                { val: 2, label: '2 Min Walk', suffix: ' MIN' },
                { val: 100, label: 'Furnished', suffix: '%' },
              ].map((b, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 + idx * 0.1, type: 'spring' }}
                  className="flex flex-col gap-1 border-l-2 border-teal-100 pl-4"
                >
                  <span className="text-teal-600 text-2xl font-black">
                    <CountUp value={b.val} prefix={b.prefix} suffix={b.suffix} />
                  </span>
                  <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">{b.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Select (Right) */}
        <section className="col-span-5 bg-slate-50/50 backdrop-blur-sm p-6 sm:p-12 border-l border-slate-100 flex flex-col gap-8 justify-center relative z-10">
          <div className="space-y-5">
            {[
              { id: 1, name: 'Open Desk', desc: 'Shared dynamic workspace', price: 500, icon: <Wifi size={28} /> },
              { id: 2, name: 'Private Cabin', desc: 'Isolated premium cabin', price: 2500, icon: <Briefcase size={28} />, featured: true },
              { id: 3, name: 'Meeting Room', desc: 'Professional meeting space', price: 1200, icon: <Clock size={28} /> },
            ].map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + idx * 0.15, type: 'spring', damping: 20 }}
              >
                <PerspectiveCard lift={false}>
                  <div className={cn(
                    "bg-white p-6 rounded-2xl flex items-center justify-between transition-all group cursor-pointer",
                    p.featured ? "shadow-lg border-2 border-teal-500 scale-[1.02]" : "shadow-sm border border-slate-200 hover:border-teal-600"
                  )}>
                    <div className="flex items-center gap-5">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        className={cn(
                          "w-14 h-14 rounded-xl flex items-center justify-center transition-all shadow-sm",
                          p.featured ? "bg-teal-600 text-white" : "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white"
                        )}
                      >
                        {p.icon}
                      </motion.div>
                      <div>
                        <h3 className="font-bold text-slate-800 text-lg uppercase tracking-tight">{p.name}</h3>
                        <p className="text-xs text-slate-500 font-medium">{p.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <motion.div 
                        whileHover={{ scale: 1.08 }}
                        className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-1"
                      >From</motion.div>
                      <div className="text-xl font-black text-slate-900 font-mono">BDT {p.price.toLocaleString()}</div>
                    </div>
                  </div>
                </PerspectiveCard>
              </motion.div>
            ))}
          </div>

          {/* CTA Footer for Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="p-8 bg-teal-900 rounded-2xl text-white flex items-center justify-between overflow-hidden relative shadow-xl transform transition-transform hover:scale-[1.02]"
          >
            <div className="z-10">
              <p className="text-xs text-teal-300 font-black uppercase mb-2 tracking-[0.2em]">Virtual Office</p>
              <h4 className="font-bold text-lg leading-tight">Premium Business <br/>Address Dhaka</h4>
            </div>
            <Link to="/virtual-office" className="z-10">
              <button className="bg-white text-teal-900 text-xs font-black py-3 px-6 rounded-lg shadow-md hover:bg-teal-50 transition-all uppercase tracking-widest active:scale-95">Learn More</button>
            </Link>
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-8 -top-8 w-32 h-32 bg-teal-800 rounded-full blur-2xl z-0"
            />
          </motion.div>
        </section>
      </main>

      {/* Why CoStation */}
      <section className="py-32 px-6 sm:px-12 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-teal-200 to-teal-600"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { title: 'Metro-Adjacent', desc: 'A literal 2-minute walk from Mirpur station.', icon: <MapPin size={32} className="text-teal-400" /> },
              { title: 'Gigabit Fiber', desc: 'Redundant high-speed dedicated internet.', icon: <Wifi size={32} className="text-teal-400" /> },
              { title: '24/7 Secure', desc: 'Biometric access and CCTV monitoring.', icon: <Shield size={32} className="text-teal-400" /> },
              { title: 'Fully Furnished', desc: 'Premium ergonomic chairs and desks.', icon: <Briefcase size={32} className="text-teal-400" /> },
            ].map((f, idx) => (
              <RevealSection key={f.title} className="flex flex-col items-start border-l border-slate-800 pl-8">
                <motion.div 
                  whileInView={{ rotateY: [0, 360] }}
                  viewport={{ once: true }}
                  className="mb-8 p-3 bg-slate-800/50 rounded-xl"
                >
                  {f.icon}
                </motion.div>
                <RevealOnScroll className="text-xl font-black text-white mb-4 uppercase tracking-tight">{f.title}</RevealOnScroll>
                <p className="text-slate-400 leading-relaxed text-sm font-medium">{f.desc}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Spaces Showcase */}
      <section className="py-24 px-6 sm:px-12 border-b border-slate-100 overflow-hidden bg-white relative">
        <WavyDivider className="top-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex justify-between items-end mb-16">
            <RevealSection>
              <RevealOnScroll className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Space Showcase</RevealOnScroll>
              <p className="text-slate-500 font-medium">Browse our most popular configurations.</p>
            </RevealSection>
            <Link to="/spaces" className="text-teal-600 font-bold uppercase tracking-widest text-xs hover:underline hidden sm:block">View All Spaces</Link>
          </div>
          <div className="flex space-x-6 overflow-x-auto pb-12 snap-x hide-scrollbar">
            {SPACES.slice(0, 6).map((space, idx) => (
              <motion.div
                key={space.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="min-w-[320px] sm:min-w-[400px] snap-start"
              >
                <PerspectiveCard className="h-full">
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden h-full group">
                    <div className="overflow-hidden">
                      <PlaceholderImage src={space.imageUrl} text={space.imageLabel} className="aspect-[16/10] w-full group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">{space.name}</h3>
                        <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase tracking-tighter">Capacity: {space.capacity} pax</span>
                      </div>
                      <div className="flex justify-between items-center mt-8">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-1">Starting at</span>
                          <span className="font-black text-2xl text-slate-900 font-mono">BDT {space.pricePerMonth?.toLocaleString() || space.pricePerDay?.toLocaleString() || space.pricePerHour?.toLocaleString()}</span>
                        </div>
                        <Link to="/spaces">
                          <Button size="sm" className="rounded-full px-6 uppercase tracking-widest text-[10px] active:scale-90 transition-transform">Book</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </PerspectiveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <WavyDivider className="top-0 rotate-180" />
        <div className="text-center mb-16 relative z-10">
          <RevealOnScroll className="text-3xl font-bold text-slate-900 mb-4 text-center justify-center">How It Works</RevealOnScroll>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-teal-100 hidden lg:block -z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-teal-500 origin-left"
            />
          </div>
          {[
            { step: 1, title: 'Choose space', desc: 'Pick the right desk or office.' },
            { step: 2, title: 'Pick date', desc: 'Select when you want to start.' },
            { step: 3, title: 'Book & pay', desc: 'Secure booking online.' },
            { step: 4, title: 'Walk in & work', desc: 'Arrive and start working.' },
          ].map((item, idx) => (
            <motion.div 
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="text-center flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-white text-teal-600 rounded-full flex items-center justify-center font-bold text-xl mb-6 relative z-10 border-2 border-teal-500 shadow-lg">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <motion.circle
                    cx="24" cy="24" r="23"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.2 }}
                  />
                </svg>
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Plan Teaser */}
      <section className="py-32 px-6 sm:px-12 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <RevealOnScroll className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter justify-center text-center">Membership Plans</RevealOnScroll>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">Flexible plans that grow with your business.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {MEMBERSHIP_PLANS.filter(p => ['m1', 'm3', 'm4'].includes(p.id)).map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <PerspectiveCard lift={!plan.isPopular} className="h-full">
                  <div className={cn(
                    "bg-white p-10 rounded-3xl flex flex-col h-full transition-all duration-300",
                    plan.isPopular ? "border-2 border-teal-500 shadow-2xl relative scale-105 z-10" : "border border-slate-200 shadow-sm"
                  )}>
                    {plan.isPopular && (
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg z-20"
                      >
                        Most Popular
                      </motion.div>
                    )}
                    <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">{plan.name}</h3>
                    <div className="mb-8 border-b border-slate-100 pb-8">
                      <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest block mb-2">Monthly Fee</span>
                      <div className="flex items-baseline">
                        <span className="text-4xl font-black text-slate-900 font-mono italic">BDT {plan.priceMonthly.toLocaleString()}</span>
                        <span className="text-slate-400 font-bold ml-1 text-sm">/MO</span>
                      </div>
                    </div>
                    <ul className="space-y-4 mb-10 flex-grow">
                      {plan.features.map(f => (
                        <li key={f} className="flex items-center space-x-3 text-sm text-slate-600 font-medium">
                          <motion.div 
                            whileInView={{ scale: [1, 1.2, 1] }}
                            className="w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0"
                          >
                            <Check size={12} className="text-teal-600" />
                          </motion.div>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/memberships">
                      <Button className="w-full py-4 uppercase tracking-widest text-xs font-black shadow-lg relative overflow-hidden group" variant={plan.isPopular ? 'primary' : 'outline'}>
                        <span className="relative z-10">Join Today</span>
                        <motion.div 
                          whileHover={{ x: '200%' }}
                          initial={{ x: '-100%' }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0 bg-white/20 -skew-x-12"
                        />
                      </Button>
                    </Link>
                  </div>
                </PerspectiveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Location</h2>
            <div className="space-y-6 mb-8 text-slate-600">
              <p className="flex items-start space-x-4">
                <MapPin className="text-teal-600 mt-1" />
                <span>Level-6, House-12, Block-C, Mirpur Main Road, Dhaka 1216 (Directly beside Metro Exit)</span>
              </p>
              <p className="flex items-center space-x-4">
                <Phone className="text-teal-600" />
                <span>+880 1234 567890</span>
              </p>
              <p className="flex items-center space-x-4">
                <Clock className="text-teal-600" />
                <span>9 AM - 9 PM (Sat - Thu)</span>
              </p>
            </div>
            <div className="flex space-x-4">
              <motion.div
                animate={{ 
                  y: [0, -4, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Button onClick={() => window.open('https://api.whatsapp.com/send?phone=8801234567890')}>WhatsApp Us</Button>
              </motion.div>
              <Link to="/locations">
                <Button variant="outline">Learn More</Button>
              </Link>
            </div>
          </div>
          <div className="bg-slate-200 rounded-2xl h-[400px] flex items-center justify-center border border-slate-100 overflow-hidden relative">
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
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-100 overflow-hidden relative">
        <WavyDivider className="top-0 rotate-180" />
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-3xl font-bold text-slate-900 mb-12 text-center justify-center">Loved by Dhaka's Best Teams</RevealOnScroll>
          
          <div className="relative">
            <motion.div 
              animate={{ x: [0, -1035] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear",
              }}
              className="flex gap-8 hover:[animation-play-state:paused]"
            >
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-8">
                  {[
                    { name: 'Arif Rayhan', company: 'TechDhaka', quote: 'The proximity to the Metro station is a game changer. I save 2 hours every day.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80', rating: 5 },
                    { name: 'Nadia Karim', company: 'Freelance Designer', quote: 'Clean, professional, and the internet is incredibly fast. Best office in Mirpur.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', rating: 5 },
                    { name: 'M. Islam', company: 'GreenBox Solutions', quote: 'Our team grew from 2 to 10 members here seamlessly. Best flexibility in the city.', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&q=80', rating: 5 },
                  ].map((t, idx) => (
                    <motion.div 
                      key={idx} 
                      className="bg-slate-50 p-8 rounded-2xl border border-slate-100 min-w-[320px] md:min-w-[400px] flex flex-col justify-between"
                      style={{ perspective: '1000px', rotateY: 5 }}
                    >
                      <div>
                        <div className="flex items-center space-x-4 mb-6">
                          <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                          <div>
                            <div className="font-bold text-slate-900">{t.name}</div>
                            <div className="text-sm text-slate-500">{t.company}</div>
                          </div>
                        </div>
                        <p className="text-slate-600 italic">"{t.quote}"</p>
                      </div>
                      <div className="flex gap-1 mt-4">
                        {[...Array(5)].map((_, si) => (
                          <motion.div
                            key={si}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: si * 0.1 }}
                            className="text-teal-500"
                          >
                            ★
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-slate-900 py-24 px-4 relative overflow-hidden">
        <MeshBackground />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10">
          <RevealSection className="mb-8 md:mb-0 text-center md:text-left">
            <RevealOnScroll className="text-2xl sm:text-3xl font-black text-white mb-4 uppercase tracking-tight">See it before you sign.</RevealOnScroll>
            <p className="text-slate-400 font-medium">Book a free tour today and find your perfect spot.</p>
          </RevealSection>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/book-a-tour">
              <Button size="lg" className="px-12 bg-teal-500 hover:bg-teal-400 font-black uppercase tracking-widest text-xs shadow-2xl">Book a Free Tour</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
