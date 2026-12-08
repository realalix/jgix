'use client';

import Image from 'next/image';
import { socialLinks, footerGroups } from '@/lib/siteData';

export function Footer() {
  return (
    <footer className="py-16 bg-gradient-to-t from-royal-950 via-slate-950 to-slate-900 bg-royal-sheen border-t border-amber-500/10 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-royal-sheen pointer-events-none"></div>
      <div className="footer-glitter absolute inset-0 pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-950/5">
                <Image
                  src="/230720207.png"
                  alt="JGIX logo"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <span className="text-lg font-display font-bold gradient-text">JGIX</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              Practical digital solutions—automation, websites, integrations, and support built for real business results.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4 className="font-semibold text-white mb-4 uppercase text-sm tracking-wider">{group.title}</h4>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="text-slate-400 hover:text-amber-300 transition-colors font-light text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-sm tracking-wider">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="footer-icon w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-slate-400 hover:text-amber-300 transition-all flex items-center justify-center"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-luxury my-8"></div>

        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm font-light">© {new Date().getFullYear()} Jagadeesh Global Industries. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#services" className="footer-link text-slate-500 text-sm transition-all duration-300 font-light">Services</a>
            <a href="#work" className="footer-link text-slate-500 text-sm transition-all duration-300 font-light">Work</a>
            <a href="#contact" className="footer-link text-slate-500 text-sm transition-all duration-300 font-light">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
