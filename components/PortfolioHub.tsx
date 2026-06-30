'use client';

import { motion } from 'framer-motion';
import { companies, heroTitle } from '@/lib/siteData';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

const categoryGroups = [
  { name: 'Enterprise', color: 'from-blue-500 to-blue-600', count: 1 },
  { name: 'AI/ML', color: 'from-purple-500 to-purple-600', count: 1 },
  { name: 'FinTech', color: 'from-green-500 to-green-600', count: 1 },
  { name: 'Security', color: 'from-red-500 to-red-600', count: 1 },
  { name: 'Healthcare', color: 'from-pink-500 to-pink-600', count: 1 },
  { name: 'Cloud', color: 'from-cyan-500 to-cyan-600', count: 1 },
  { name: 'Data', color: 'from-indigo-500 to-indigo-600', count: 1 },
  { name: 'Platform', color: 'from-slate-500 to-slate-600', count: 1 },
];

export function PortfolioHub() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredCompany, setHoveredCompany] = useState<string | null>(null);

  const filteredCompanies = selectedCategory
    ? companies.filter(c => c.category === selectedCategory)
    : companies;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  return (
    <section id="companies" className="py-40 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500" />
            <span className="text-amber-300 uppercase tracking-widest text-xs font-semibold">Excellence Portfolio</span>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-300" />
          </div>

          <h2 className="text-7xl md:text-8xl font-display font-bold mb-6 tracking-tight">
            JGIX <span className="bg-gradient-to-r from-amber-300 via-purple-400 to-cyan-300 bg-clip-text text-transparent">Hub</span>
          </h2>

          <div className="inline-flex items-center justify-center gap-3 text-slate-400 uppercase tracking-[0.2em] text-xs mb-8">
            <span className="text-slate-300 font-semibold">Flow Diagram Hub</span>
            <span className="h-px w-12 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
            <span>Connected Software Ecosystem</span>
          </div>

          <p className="text-slate-300 text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Our curated network of future-ready software brands is designed as a digitally connected innovation flow. Each venture is architected for excellence and connected to unlock exponential impact.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full uppercase text-xs font-semibold tracking-widest transition-all border ${
              selectedCategory === null
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/50'
                : 'bg-slate-800/50 text-slate-300 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All Companies
          </motion.button>

          {categoryGroups.map(category => (
            <motion.button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-6 py-2 rounded-full uppercase text-xs font-semibold tracking-widest transition-all border ${
                selectedCategory === category.name
                  ? `bg-gradient-to-r ${category.color} text-white border-${category.color}/50 shadow-lg`
                  : 'bg-slate-800/50 text-slate-300 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Companies Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredCompanies.map((company, index) => (
            <motion.div
              key={company.name}
              variants={itemVariants}
              onMouseEnter={() => setHoveredCompany(company.name)}
              onMouseLeave={() => setHoveredCompany(null)}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${company.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`} />

              <motion.div
                className="relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-xl overflow-hidden"
                whileHover={{ y: -8, borderColor: 'rgba(251, 191, 36, 0.3)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Card shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-full group-hover:translate-x-0 transition-transform duration-700 pointer-events-none" />

                <div className="relative z-10">
                  {/* Icon and Category */}
                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      className="text-5xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      {company.icon}
                    </motion.div>
                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${company.color} text-white shadow-lg`}>
                      {company.category}
                    </span>
                  </div>

                  {/* Company Name */}
                  <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {company.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-8 min-h-[5rem] text-justify">
                    {company.description}
                  </p>

                  {/* CTA Button */}
                  <motion.a
                    href={company.href}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400/80 to-amber-500/80 text-slate-950 font-semibold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-amber-500/50 transition-all"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>

                  {/* Connection indicator */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl group-hover:from-white/20 transition-all duration-500 pointer-events-none" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hub Connection Description */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span className="text-slate-300 text-sm uppercase tracking-widest font-semibold">Hub Insight</span>
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            The JGIX Hub serves as the central innovation engine, connecting every strategic software venture. Each company operates with autonomy while benefiting from shared infrastructure, expertise, and market access.
          </p>
        </motion.div>
      </div>
    </section>
  );
}