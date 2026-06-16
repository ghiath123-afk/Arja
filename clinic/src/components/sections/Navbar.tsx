'use client';

import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import LanguageSwitch from './LanguageSwitch';
import { CONTACT } from '@/data/config';

export default function Navbar() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#memberships', label: t('memberships') },
    { href: '#services', label: t('services') },
    { href: '#how', label: t('how') },
    { href: '#faq', label: t('faq') },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 backdrop-blur border-b border-hairline' : 'bg-transparent'
      }`}
    >
      <div className="shell flex items-center justify-between py-5">
        <a href="#top" className="display text-2xl tracking-tight">
          Arja
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-bark/80 hover:text-terracotta transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <LanguageSwitch />
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn-primary">
            {t('join')}
          </a>
        </div>

        <button
          className="md:hidden text-bark"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-hairline">
          <div className="shell flex flex-col gap-4 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-bark"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-hairline">
              <LanguageSwitch />
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn-primary">
                {t('join')}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
