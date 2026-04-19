import { unstable_setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import HowItWorks from '@/components/sections/HowItWorks';
import Tiers from '@/components/sections/Tiers';
import Services from '@/components/sections/Services';
import Benefits from '@/components/sections/Benefits';
import Testimonials from '@/components/sections/Testimonials';
import Faq from '@/components/sections/Faq';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Tiers />
        <Services />
        <Benefits />
        <Testimonials />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
