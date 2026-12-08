'use client';

import { motion } from 'framer-motion';
import { services } from '@/lib/siteData';

export function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="badge-luxury">What We Do</span>
          <h2 className="text-5xl md:text-6xl font-display font-bold mt-6 mb-6">
            Services Built for <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto font-light leading-relaxed">
            Practical, high-impact digital services to automate work, launch web products, fix issues fast, and integrate the tools your business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="premium-panel p-8 card-hover h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/10 flex items-center justify-center text-3xl">
                  {service.icon}
                </div>
                <span className="text-xs uppercase tracking-[0.25em] text-amber-300/80 font-semibold">Service</span>
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-slate-400 font-light leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-200 text-sm">
                    <span className="mt-1 text-amber-300">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
