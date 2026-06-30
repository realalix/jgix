'use client';

import { motion } from 'framer-motion';
import type { ContactMethod, FormData } from '@/lib/siteData';
import { contactMethods } from '@/lib/siteData';

interface ContactSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  status: {
    status: 'idle' | 'pending' | 'success' | 'error';
    message: string;
  };
}

export function ContactSection({ formData, onChange, onSubmit, status }: ContactSectionProps) {
  return (
    <section id="contact" className="py-24 sm:py-28 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-start">
          <motion.div
            className="fade-in-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="badge-luxury">Get In Touch</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold mt-6 mb-8">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-12 font-light">
              We're always open to discussing new ventures, partnerships, and opportunities. Reach out and let's explore how JGIX can empower your vision.
            </p>
            <div className="space-y-8">
              {contactMethods.map((contact: ContactMethod, i) => {
                const Icon = contact.icon;
                return (
                  <motion.div
                    key={contact.label}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400/20 to-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-amber-300" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold">{contact.label}</p>
                      <p className="text-white font-light mt-1">{contact.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="fade-in-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={onSubmit} className="premium-panel p-6 sm:p-8 lg:p-10">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 uppercase tracking-wider text-slate-200">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-5 py-3 focus:outline-none focus:border-amber-400/50 focus:bg-slate-800 transition-all text-white placeholder-slate-500"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 uppercase tracking-wider text-slate-200">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-5 py-3 focus:outline-none focus:border-amber-400/50 focus:bg-slate-800 transition-all text-white placeholder-slate-500"
                    placeholder="your@company.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 uppercase tracking-wider text-slate-200">Message</label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => onChange('message', e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 focus:outline-none focus:border-amber-400/50 focus:bg-slate-800 transition-all resize-none text-white placeholder-slate-500"
                    placeholder="Tell us about your vision..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full btn-luxury btn-sparkle btn-hero-glow"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={status.status === 'pending'}
                >
                  {status.status === 'pending' ? 'Sending...' : 'Send Inquiry'}
                </motion.button>

                {status.message && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm mt-3 ${
                      status.status === 'success' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
