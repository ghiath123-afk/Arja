import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const STEPS = ['choose', 'book', 'glow'] as const;

export default function HowItWorks() {
  const t = useTranslations('how');

  return (
    <section id="how" className="py-24 md:py-32">
      <Container>
        <SectionHeading title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {STEPS.map((k, i) => (
            <div key={k} className="card bg-linen">
              <div className="display text-4xl text-terracotta">
                0{i + 1}
              </div>
              <h3 className="display text-2xl mt-4">{t(`steps.${k}.title`)}</h3>
              <p className="mt-3 text-mist leading-relaxed">
                {t(`steps.${k}.body`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
