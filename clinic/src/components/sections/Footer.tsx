import { useTranslations } from 'next-intl';
import { Instagram, Mail, Phone } from 'lucide-react';
import Container from '../ui/Container';
import { CONTACT } from '@/data/config';

export default function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-cream border-t border-hairline pt-20 pb-10">
      <Container>
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="display text-3xl">Arja</div>
            <p className="mt-4 text-mist max-w-sm leading-relaxed">
              {t('tagline')}
            </p>
            <div className="mt-6 flex items-center gap-4 text-bark/70">
              <a href={CONTACT.instagram} aria-label="Instagram" className="hover:text-terracotta">
                <Instagram size={18} />
              </a>
              <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="hover:text-terracotta">
                <Mail size={18} />
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`} aria-label="Phone" className="hover:text-terracotta">
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div>
            <div className="eyebrow mb-4">{t('clinic')}</div>
            <div className="text-sm text-bark/80 leading-relaxed">
              {t('address')}
              <br />
              {t('hours')}
              <br />
              <span className="text-mist">{CONTACT.phone}</span>
            </div>
          </div>

          <div>
            <div className="eyebrow mb-4">{t('links.memberships')}</div>
            <ul className="space-y-2 text-sm text-bark/80">
              <li><a href="#memberships" className="hover:text-terracotta">{t('links.memberships')}</a></li>
              <li><a href="#services" className="hover:text-terracotta">{t('links.services')}</a></li>
              <li><a href="#faq" className="hover:text-terracotta">{t('links.faq')}</a></li>
              <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="hover:text-terracotta">{t('links.contact')}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-mist">
          <div>© {year} Arja Skin Clinic. {t('rights')}</div>
        </div>
      </Container>
    </footer>
  );
}
