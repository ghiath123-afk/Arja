import { useTranslations } from 'next-intl';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import TierCard from './TierCard';
import { TIERS } from '@/data/tiers';

export default function Tiers() {
  const t = useTranslations('tiers');

  return (
    <section id="memberships" className="py-24 md:py-32 bg-sand/40">
      <Container>
        <SectionHeading title={t('title')} subtitle={t('subtitle')} align="center" />

        <div className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
          {TIERS.map((tier) => (
            <TierCard key={tier.key} tier={tier} />
          ))}
        </div>
      </Container>
    </section>
  );
}
