import { IMG, brand, highlights } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function About() {
  const { t, L } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t('about_eyebrow')}
        title={t('about_title')}
        script={t('about_script')}
        image={IMG.kitchen}
        alt="Urban Café kitchen"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <SectionHeading title={t('who_title')} />
            <p className="lead">{L(brand.story)}</p>
            <p className="muted">{t('who_p2')}</p>
          </Reveal>
          <ParallaxImage src={IMG.oriental} alt="Urban Café interior" className="tall-img" speed={0.12} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow={t('values_eyebrow')} title={t('values_title')} />
          <div className="grid-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title.en} delay={i * 0.1} className="value-card">
                <h3 className="display">{L(h.title)}</h3>
                <p className="muted">{L(h.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <ParallaxImage src={IMG.lunch} alt="Lunch plate at Urban Café" className="tall-img" speed={0.12} />
          <Reveal>
            <SectionHeading eyebrow={t('follow_eyebrow')} title={t('follow_title')} script={t('follow_script', { count: brand.followers })} />
            <p className="lead">{t('follow_text', { handle: brand.handle })}</p>
            <a className="btn" href={brand.instagram} target="_blank" rel="noreferrer">{t('open_insta')}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
