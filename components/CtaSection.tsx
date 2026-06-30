'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="py-24 sm:py-28 bg-royal-950 bg-royal-sheen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-royal-500/10 via-luxury-500/10 to-gold-400/10 blur-3xl pulse-cta" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-8">
            Join Our <span className="gradient-text">Excellence</span> Initiative
          </h2>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Partner with JGIX and access a global network of visionary leaders, strategic resources, and unparalleled opportunities. Let's shape tomorrow's innovation landscape together.
          </p>
          <motion.a
            href="#contact"
            className="btn-luxury btn-sparkle inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Begin Your Journey
            <ArrowRight className="inline ml-2 w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
