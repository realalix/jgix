'use client';

import { useEffect, useRef, useState } from 'react';
import { NavBar } from '@/components/NavBar';
import { HeroSection } from '@/components/HeroSection';
import { StatsGrid } from '@/components/StatsGrid';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { CoreValuesSection } from '@/components/CoreValuesSection';
import { WorkSection } from '@/components/WorkSection';
import { CtaSection } from '@/components/CtaSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import type { FormData } from '@/lib/siteData';

const initialFormData: FormData = {
  name: '',
  email: '',
  message: '',
};

type FormStatus = {
  status: 'idle' | 'pending' | 'success' | 'error';
  message: string;
};

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formStatus, setFormStatus] = useState<FormStatus>({ status: 'idle', message: '' });
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          setScrollY(currentY);
          setScrolled(currentY > 50);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleFormChange = (field: keyof FormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus({ status: 'pending', message: 'Sending your inquiry…' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || 'Unable to send message.');
      }

      setFormStatus({ status: 'success', message: result.message });
      setFormData(initialFormData);
    } catch (error) {
      setFormStatus({ status: 'error', message: `${(error as Error).message}` });
    }
  };

  return (
    <main className="relative overflow-hidden">
      <div className="page-bottom-embellish absolute inset-x-0 bottom-0 h-72 pointer-events-none" />
      <div className="page-vignette absolute inset-0 pointer-events-none" />
      <NavBar scrolled={scrolled} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <HeroSection scrollY={scrollY} />
      <StatsGrid />
      <AboutSection />
      <ServicesSection />
      <CoreValuesSection />
      <WorkSection />
      <CtaSection />
      <ContactSection formData={formData} onChange={handleFormChange} onSubmit={handleSubmit} status={formStatus} />
      <Footer />
    </main>
  );
}
