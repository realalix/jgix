'use client';

import { motion } from 'framer-motion';
import { stats } from '@/lib/siteData';

export function StatsGrid() {
  return (
    <motion.section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            className="text-center stat-shimmer"
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <div className="text-4xl mb-3 stat-icon-shimmer">{item.icon}</div>
            <div className="text-3xl md:text-4xl font-display font-bold gradient-text mb-2">{item.value}</div>
            <div className="text-slate-400 text-sm font-light uppercase tracking-wide">{item.label}</div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
