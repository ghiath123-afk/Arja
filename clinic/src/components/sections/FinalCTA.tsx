import { useTranslations } from 'next-intl';
import { MessageCircle, MapPin } from 'lucide-react';
import Container from '../ui/Container';
import { CONTACT } from '@/data/config';

export default function FinalCTA() {
  const t = useTranslations('finalCta');

  return (
    <section className="py-20 md:py-28 bg-terracotta text-cream">
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <h2 className="display text-3xl md:text-5xl text-cream leading-[1.05]">
              {t('title')}
            </h2>
            <p className="mt-5 text-cream/85 text-lg max-w-2xl">{t('body')}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener"
              className="btn bg-cream text-bark hover:bg-sand"
            >
              <MessageCircle size={16} />
              {t('primary')}
            </a>
            <a
              href="#footer"
              className="btn border border-cream/60 text-cream hover:bg-cream hover:text-bark"
            >
              <MapPin size={16} />
              {t('secondary')}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
