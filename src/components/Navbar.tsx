/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import { Button } from './Button';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Spaces', href: '/spaces' },
    { name: 'Memberships', href: '/memberships' },
    { name: 'Meeting Rooms', href: '/meeting-rooms' },
    { name: 'Virtual Office', href: '/virtual-office' },
    { name: 'Locations', href: '/locations' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
  ];

  const handleLinkClick = () => setIsOpen(false);

  return (
    <motion.nav 
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "flex items-center justify-between px-8 border-b border-slate-100 bg-white z-50 sticky top-0 transition-all duration-300",
        scrolled ? "h-14 bg-white/80 backdrop-blur-md shadow-sm" : "h-20 bg-white"
      )}
    >
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link to="/" className="text-teal-600 font-extrabold text-2xl tracking-tighter">
            CoStation
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-slate-600 uppercase tracking-wide">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "transition-colors relative py-1",
                  location.pathname === link.href 
                    ? "text-teal-600" 
                    : "hover:text-teal-600"
                )}
              >
                {link.name}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/book-a-tour">
            <button className="px-4 py-2 text-sm font-semibold text-teal-600 border border-teal-600 rounded hover:bg-teal-50 transition-colors">Book a Tour</button>
          </Link>
          <Link to="/spaces" className="relative group overflow-hidden rounded shadow-md">
            <button className="px-4 py-2 text-sm font-semibold text-white bg-teal-600 relative z-10">
              Book Now
            </button>
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute top-0 bottom-0 w-8 bg-white/20 -skew-x-12 z-20 pointer-events-none"
            />
          </Link>
          <Link to="/account/dashboard" className="ml-2 text-slate-500 hover:text-teal-600">
            <span className="text-xs uppercase font-bold tracking-widest px-2 py-1 bg-slate-100 rounded">Login</span>
          </Link>
        </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-teal-600 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col pt-24 px-6 overflow-y-auto"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={handleLinkClick}
                  className={cn(
                    "text-2xl font-semibold py-2 transition-colors",
                    location.pathname === link.href ? "text-teal-600" : "text-slate-800 hover:text-teal-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 flex flex-col space-y-4">
                <Link to="/book-a-tour" onClick={handleLinkClick}>
                  <Button variant="outline" size="lg" className="w-full">Book a Tour</Button>
                </Link>
                <Link to="/spaces" onClick={handleLinkClick}>
                  <Button size="lg" className="w-full">Book Now</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
