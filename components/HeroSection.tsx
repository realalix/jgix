'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Crown } from 'lucide-react';
import { heroCopy, heroHeadline, heroHighlights, heroTitle } from '@/lib/siteData';

interface HeroSectionProps {
  scrollY: number;
}

export function HeroSection({ scrollY }: HeroSectionProps) {
  return (
    <section className="hero-gradient bg-luxury-gradient bg-royal-sheen min-h-screen flex items-center justify-center relative bg-grid overflow-hidden pt-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-overlay bg-royal-sheen" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pulse-bubble"
          style={{ y: scrollY * 0.03 }}
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pulse-bubble"
          style={{ y: scrollY * -0.025 }}
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pulse-bubble"
          style={{ y: scrollY * 0.02 }}
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <span className="hero-starburst" style={{ top: '14%', left: '12%', animationDelay: '0s' }} />
        <span className="hero-starburst" style={{ top: '22%', left: '78%', animationDelay: '1.4s' }} />
        <span className="hero-starburst" style={{ top: '55%', left: '18%', animationDelay: '2.1s' }} />
        <span className="hero-starburst" style={{ top: '60%', left: '80%', animationDelay: '3.2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="badge-luxury mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-slate-950/50 px-4 py-2 text-amber-100 uppercase tracking-[0.3em] text-xs"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Crown className="w-4 h-4" />
            <span>Premium Global Ventures</span>
          </motion.div>
          <div className="mb-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <span className="rounded-full border border-amber-300/20 bg-slate-900/60 px-4 py-2 text-amber-200 uppercase tracking-[0.35em] text-xs font-semibold">
              Parent Company
            </span>
            <span className="hidden sm:inline-block h-px w-14 bg-amber-300/40" />
            <span className="rounded-full border border-amber-300/20 bg-slate-900/60 px-4 py-2 text-amber-200 uppercase tracking-[0.35em] text-xs font-semibold">
              Curated Software Brands
            </span>
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 leading-tight"
            style={{ transform: `translateY(${scrollY * 0.02}px)` }}
          >
            <span className="gradient-text tracking-tight">{heroTitle}</span>
          </h1>

          <motion.h2
            className="text-2xl sm:text-3xl md:text-5xl font-display font-semibold text-slate-100 mb-6 leading-tight"
            style={{
              transform: `translateY(${scrollY * 0.01}px)`,
              opacity: Math.max(0.78, 1 - scrollY * 0.0006),
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {heroHeadline}
          </motion.h2>
          <div className="hero-shimmer-line" />

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light hero-copy-shimmer">
            {heroCopy}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
            {heroHighlights.map((item, index) => (
              <div key={index} className="glass-card p-6 text-left">
                <p className="text-xs uppercase tracking-[0.35em] text-amber-300 font-semibold mb-3">{item.title}</p>
                <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.a
              href="#companies"
              className="btn-luxury btn-sparkle btn-hero-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Portfolio
              <ArrowRight className="inline ml-2 w-5 h-5" />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-luxury-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Conversation
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
