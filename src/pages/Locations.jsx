import { IMG, brand, locations } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import LocationCard from '../components/ui/LocationCard.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Locations() {
  const { t, L } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t('loc_eyebrow')}
        title={t('loc_title')}
        script={t('loc_script')}
        image={IMG.terrace}
        alt="Urban Café terrace"
      />

      <section className="section">
        <div className="container">
          <SectionHeading title={t('loc_visit_title')} script={t('loc_visit_script', { hours: brand.hours })} />
          <div className="grid-2">
            {locations.map((l, i) => (
              <LocationCard key={l.id} location={l} delay={i * 0.15} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
