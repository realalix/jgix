'use client';

import { motion } from 'framer-motion';
import { aboutHighlights, aboutStats } from '@/lib/siteData';

export function AboutSection() {
  return (
    <section id="about" className="py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-16 md:grid-cols-2 items-center">
          <motion.div
            className="fade-in-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="badge-luxury">Why JGIX</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold mt-6 mb-6 leading-tight text-white">
              Practical Tech, <span className="gradient-text">Real Outcomes</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6 font-light">
              JGIX helps businesses save time and grow with hands-on digital solutions. From Python automation and websites to integrations, AI chatbots, and WordPress support, we focus on work that actually moves the needle.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8 font-light">
              We keep it simple: understand the problem, build the right solution, and deliver reliably. No bloated process—just clean execution and support you can count on.
            </p>
            <div className="space-y-4">
              {aboutHighlights.map((item, i) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-slate-950 text-xs">✓</span>
                  </div>
                  <span className="text-slate-200 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="fade-in-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-panel p-8 md:p-12 relative group premium-card">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-purple-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {aboutStats.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl mb-2">{item.emoji}</div>
                    <div className="text-3xl font-display font-bold gradient-text">{item.number}</div>
                    <div className="text-xs text-slate-400 mt-2 font-light uppercase tracking-wide">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
