'use client';

import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function LanguageSwitch() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();

  const other = locale === 'en' ? 'ar' : 'en';
  const target = pathname.replace(/^\/(en|ar)/, `/${other}`) || `/${other}`;

  return (
    <Link
      href={target}
      className="text-sm text-bark/80 hover:text-terracotta transition-colors underline-offset-4 hover:underline"
      aria-label="Switch language"
    >
      {t('language')}
    </Link>
  );
}
