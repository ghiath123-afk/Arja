import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export default function Benefits() {
  const t = useTranslations('benefits');
  const items = t.raw('items') as string[];

  return (
    <section className="py-24 md:py-32 bg-bark text-cream">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="display text-3xl md:text-5xl text-cream leading-[1.05]">
              {t('title')}
            </h2>
          </div>
          <ul className="space-y-6">
            {items.map((line, i) => (
              <li key={i} className="flex gap-5 items-start">
                <span className="display text-terracotta text-2xl mt-1">
                  0{i + 1}
                </span>
                <span className="text-cream/85 leading-relaxed text-base md:text-lg">
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
