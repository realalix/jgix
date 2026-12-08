'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { workCategories, works } from '@/lib/siteData';

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredWorks = useMemo(
    () => (selectedCategory ? works.filter((w) => w.category === selectedCategory) : works),
    [selectedCategory]
  );

  return (
    <section id="work" className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500" />
            <span className="text-amber-300 uppercase tracking-widest text-xs font-semibold">What We Deliver</span>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-300" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
            Solutions & <span className="bg-gradient-to-r from-amber-300 via-purple-400 to-cyan-300 bg-clip-text text-transparent">Use Cases</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto font-light leading-relaxed">
            A snapshot of the kinds of projects we build and fix—focused on saving time, improving reliability, and getting your business online.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-5 py-2 rounded-full uppercase text-xs font-semibold tracking-widest transition-all border ${
              selectedCategory === null
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30'
                : 'bg-slate-800/50 text-slate-300 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
            }`}
          >
            All
          </button>
          {workCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full uppercase text-xs font-semibold tracking-widest transition-all border ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-800/50 text-slate-300 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredWorks.map((item, i) => (
            <motion.div
              key={item.name}
              className="group relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              viewport={{ once: true }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-25 transition-all duration-500`} />
              <div className="relative h-full bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-2xl p-7 backdrop-blur-xl overflow-hidden">
                <div className="flex items-start justify-between mb-5 gap-3">
                  <div className="text-4xl">{item.icon}</div>
                  <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${item.color} text-white`}>
                    {item.category}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">{item.description}</p>
                <p className="text-amber-200/90 text-xs font-semibold uppercase tracking-wider mb-6">{item.outcome}</p>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 text-amber-300 font-semibold text-sm hover:text-amber-200 transition-colors"
                >
                  Discuss this project
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-3 text-amber-300">
            <Sparkles className="w-4 h-4" />
            <span className="text-slate-300 text-sm uppercase tracking-widest font-semibold">Need something similar?</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-slate-400">Tell us what you need and we’ll suggest the fastest, most practical solution.</p>
        </motion.div>
      </div>
    </section>
  );
}
