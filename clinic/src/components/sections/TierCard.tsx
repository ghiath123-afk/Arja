'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { Tier } from '@/data/tiers';
import { CONTACT } from '@/data/config';

const accentClass: Record<Tier['accent'], string> = {
  soft: 'bg-linen border-hairline text-bark',
  terracotta: 'bg-terracotta text-cream border-terracotta',
  dark: 'bg-bark text-cream border-bark',
};

export default function TierCard({ tier }: { tier: Tier }) {
  const t = useTranslations('tiers');
  const includes = t.raw(`${tier.key}.includes`) as string[];

  const isDark = tier.accent !== 'soft';
  const subtleText = isDark ? 'text-cream/70' : 'text-mist';
  const pillBg = isDark ? 'bg-cream/15 text-cream' : 'bg-sand text-bark';

  return (
    <div
      className={`relative rounded-3xl border p-8 md:p-10 flex flex-col ${accentClass[tier.accent]}`}
    >
      {tier.popular && (
        <div className="absolute -top-3 start-8 rtl:start-auto rtl:end-8">
          <span className="inline-flex items-center rounded-full bg-bark text-cream px-4 py-1 text-xs uppercase tracking-[0.18em]">
            {t('popular')}
          </span>
        </div>
      )}

      <div className="flex-1">
        <h3 className="display text-3xl">{t(`${tier.key}.name`)}</h3>
        <div className={`mt-2 text-sm ${subtleText}`}>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${pillBg}`}>
            {t('bestFor')}
          </span>
          <span className="ms-2 rtl:ms-0 rtl:me-2">{t(`${tier.key}.bestFor`)}</span>
        </div>

        <div className="mt-8 flex items-baseline gap-2">
          <span className={`text-xs uppercase tracking-[0.2em] ${subtleText}`}>
            {tier.currency}
          </span>
          <span className="display text-5xl md:text-6xl">
            {tier.price.toLocaleString('en-US')}
          </span>
          <span className={`text-sm ${subtleText}`}>{t('monthly')}</span>
        </div>

        <div className={`my-8 h-px ${isDark ? 'bg-cream/20' : 'bg-hairline'}`} />

        <ul className="space-y-4">
          {includes.map((line, i) => (
            <li key={i} className="flex gap-3">
              <Check
                size={18}
                className={`mt-0.5 flex-none ${isDark ? 'text-cream' : 'text-terracotta'}`}
              />
              <span className={`text-sm leading-relaxed ${isDark ? 'text-cream/90' : 'text-bark'}`}>
                {line}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener"
        className={`mt-10 btn ${
          isDark
            ? 'bg-cream text-bark hover:bg-sand'
            : 'bg-bark text-cream hover:bg-clay'
        }`}
      >
        {t('cta')}
      </a>
    </div>
  );
}
