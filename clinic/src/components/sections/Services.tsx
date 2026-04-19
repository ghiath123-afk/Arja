import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { SERVICES } from '@/data/services';

export default function Services() {
  const t = useTranslations('services');

  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <SectionHeading title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {SERVICES.map(({ key, Icon }) => (
            <div
              key={key}
              className="rounded-3xl border border-hairline p-8 md:p-10 bg-cream hover:bg-linen transition-colors"
            >
              <Icon size={28} className="text-terracotta" strokeWidth={1.5} />
              <h3 className="display text-2xl mt-6">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-3 text-mist leading-relaxed">
                {t(`items.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
