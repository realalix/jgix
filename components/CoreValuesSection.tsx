'use client';

import { motion } from 'framer-motion';
import { coreValues } from '@/lib/siteData';

export function CoreValuesSection() {
  return (
    <section id="values" className="py-32 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="badge-luxury">Our Foundation</span>
          <h2 className="text-5xl md:text-6xl font-display font-bold mt-6">
            Core <span className="gradient-text">Values</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {coreValues.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                className="premium-panel p-8 text-center card-hover fade-in-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-amber-300" />
                </div>
                <h3 className="text-2xl font-display font-semibold mb-3">{value.title}</h3>
                <p className="text-slate-400 font-light">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
