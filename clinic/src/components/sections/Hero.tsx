'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Container from '../ui/Container';
import { CONTACT } from '@/data/config';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sand/60 via-cream to-cream" />
      <div className="absolute top-24 end-[-6rem] w-[28rem] h-[28rem] -z-10 rounded-full bg-terracotta/10 blur-3xl" />

      <Container>
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="eyebrow mb-5">{t('eyebrow')}</div>
            <h1 className="display text-5xl md:text-7xl leading-[1.02]">
              {t('title')}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-mist max-w-xl leading-relaxed">
              {t('body')}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn-primary">
                {t('ctaPrimary')}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </a>
              <a href="#memberships" className="btn-outline">
                {t('ctaSecondary')}
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-mist">
              <Sparkles size={16} className="text-terracotta" />
              <span>{t('badge')}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-sand via-linen to-terracotta/20 overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(201,106,75,0.25),transparent_60%)]" />
              <div className="absolute inset-0 flex items-end p-10">
                <div className="text-bark/70">
                  <div className="display text-2xl leading-tight">Arja</div>
                  <div className="text-xs uppercase tracking-[0.2em] mt-1">est. 2024</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
