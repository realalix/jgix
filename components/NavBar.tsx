'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Crown, Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/siteData';

interface NavBarProps {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}

export function NavBar({ scrolled, mobileMenuOpen, setMobileMenuOpen }: NavBarProps) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scroll' : 'nav-blur border-b border-amber-500/10'
      }`}
      aria-label="Primary navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="nav-logo-badge w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-amber-500/30 bg-slate-950/5">
              <Image
                src="/230720207.png"
                alt="JGIX logo"
                width={48}
                height={48}
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-xl font-display font-bold bg-gradient-to-r from-amber-200 to-amber-100 bg-clip-text text-transparent">
                JGIX
              </div>
              <div className="text-xs text-amber-300/60 font-light">Premium Ventures</div>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="footer-link text-slate-300 hover:text-amber-300 transition-all duration-300 font-medium text-sm uppercase tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center p-3 rounded-2xl border border-slate-700 bg-slate-900/80 text-slate-100 hover:bg-slate-800 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <motion.button
            className="hidden md:inline-flex btn-luxury btn-sparkle btn-nav-shimmer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            Partner With Us
          </motion.button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 rounded-3xl border border-slate-800/70 bg-slate-950/95 backdrop-blur-xl p-4 space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block text-center btn-luxury btn-sparkle"
              onClick={() => setMobileMenuOpen(false)}
            >
              Partner With Us
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
