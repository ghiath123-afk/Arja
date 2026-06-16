import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Quote } from 'lucide-react';

type Testimonial = { quote: string; name: string; plan: string };

export default function Testimonials() {
  const t = useTranslations('testimonials');
  const items = t.raw('items') as Testimonial[];

  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading title={t('title')} align="center" />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <figure key={i} className="card bg-linen flex flex-col">
              <Quote size={22} className="text-terracotta" />
              <blockquote className="mt-5 text-bark leading-relaxed">
                &ldquo;{it.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 pt-5 border-t border-hairline">
                <div className="display text-lg">{it.name}</div>
                <div className="text-xs text-mist mt-1">{it.plan}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
