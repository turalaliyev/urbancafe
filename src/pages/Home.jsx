import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMG, brand, locations, menuItems, highlights, stats, marqueeIds } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import Marquee from '../components/ui/Marquee.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import MenuCard from '../components/ui/MenuCard.jsx';
import LocationCard from '../components/ui/LocationCard.jsx';
import Reveal from '../components/ui/Reveal.jsx';

function Hero() {
  const { t, L } = useI18n();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-bg" style={{ y: bgY }}>
        <img src={IMG.hero} alt="Urban Café dining room" />
      </motion.div>
      <div className="hero-overlay" />

      <motion.div className="container hero-content" style={{ y: textY, opacity: fade }}>
        <motion.p
          className="script hero-script"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
        >
          {t('hero_script')}
        </motion.p>
        <motion.h1
          className="display hero-title"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          URBAN<br />CAFÉ
        </motion.h1>
        <motion.div
          className="hero-foot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.9 }}
        >
          <p>{L(brand.tagline)}</p>
          <div className="row">
            <Link className="btn" to="/menu">{t('hero_menu')}</Link>
            <Link className="btn btn-ghost" to="/locations">{t('hero_find')}</Link>
          </div>
        </motion.div>
      </motion.div>

      <div className="scroll-cue" aria-hidden="true"><span /></div>
    </section>
  );
}

export default function Home() {
  const { t, L } = useI18n();
  const featured = menuItems.filter((i) => i.tag).slice(0, 3);
  const marquee = marqueeIds.map((id) => L(menuItems.find((i) => i.id === id).name));

  return (
    <>
      <Hero />
      <Marquee items={marquee} />

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">{t('story_eyebrow')}</p>
            <h2 className="display big">{t('story_title')}</h2>
            <p className="lead">{L(brand.story)}</p>
            <Link className="link-arrow" to="/about">{t('read_more')}</Link>
          </Reveal>
          <ParallaxImage src={IMG.terrace} alt="Urban Café terrace" className="tall-img" speed={0.12} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow={t('fav_eyebrow')} title={t('fav_title')} script={t('fav_script')} />
          <div className="grid-3">
            {featured.map((item, i) => (
              <MenuCard key={item.id} item={item} delay={i * 0.1} />
            ))}
          </div>
          <Reveal className="center-cta">
            <Link className="btn" to="/menu">{t('full_menu')}</Link>
          </Reveal>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <Reveal key={s.value + i} delay={i * 0.1} className="stat">
              <div className="stat-value display">{s.value}</div>
              <div className="muted">{L(s.label)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={t('home_loc_eyebrow')} title={t('home_loc_title')} script={t('home_loc_script')} />
          <div className="grid-2">
            {locations.map((l, i) => (
              <LocationCard key={l.id} location={l} delay={i * 0.15} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container highlights">
          {highlights.map((h, i) => (
            <Reveal key={h.title.en} delay={i * 0.08} className="highlight">
              <h3 className="display">{L(h.title)}</h3>
              <p>{L(h.text)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <ParallaxImage src={IMG.lunch} alt="Lunch at Urban Café" className="cta-bg" speed={0.15} />
        <div className="cta-overlay" />
        <Reveal className="container cta-content">
          <h2 className="display huge">{t('cta_title')}</h2>
          <p className="script light">{t('cta_script')}</p>
          <div className="row">
            <a className="btn" href={brand.instagram} target="_blank" rel="noreferrer">{t('cta_follow', { handle: brand.handle })}</a>
            <Link className="btn btn-ghost light-btn" to="/contact">{t('cta_contact')}</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
