import { gallery, IMG } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import Reveal from '../components/ui/Reveal.jsx';

const sizeClass = { tall: 'g-tall', wide: 'g-wide', normal: '' };

export default function Gallery() {
  const { t, L } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t('gal_eyebrow')}
        title={t('gal_title')}
        script={t('gal_script')}
        image={IMG.hero}
        alt="Urban Café"
      />

      <section className="section">
        <div className="container masonry">
          {gallery.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.1} className={`masonry-item ${sizeClass[g.size]}`}>
              <ParallaxImage src={g.src} alt={L(g.caption)} speed={0.08} className="masonry-img" />
              <p className="caption script">{L(g.caption)}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
