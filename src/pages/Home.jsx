import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMG, brand, locations, menuItems, highlights, stats, marqueeItems } from '../data/siteData.js';
import Marquee from '../components/ui/Marquee.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import MenuCard from '../components/ui/MenuCard.jsx';
import LocationCard from '../components/ui/LocationCard.jsx';
import Reveal from '../components/ui/Reveal.jsx';

function Hero() {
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
          good coffee, good company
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
          <p>{brand.tagline}</p>
          <div className="row">
            <Link className="btn" to="/menu">See the menu</Link>
            <Link className="btn btn-ghost" to="/locations">Find us</Link>
          </div>
        </motion.div>
      </motion.div>

      <div className="scroll-cue" aria-hidden="true"><span /></div>
    </section>
  );
}

export default function Home() {
  const featured = menuItems.filter((i) => i.tag).slice(0, 3);

  return (
    <>
      <Hero />
      <Marquee items={marqueeItems} />

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="display big">Cozy by day, buzzing by lunch</h2>
            <p className="lead">{brand.story}</p>
            <Link className="link-arrow" to="/about">Read more →</Link>
          </Reveal>
          <ParallaxImage src={IMG.terrace} alt="Urban Café terrace" className="tall-img" speed={0.12} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="Guest favourites" title="What people order" script="a few of our regulars' picks" />
          <div className="grid-3">
            {featured.map((item, i) => (
              <MenuCard key={item.id} item={item} delay={i * 0.1} />
            ))}
          </div>
          <Reveal className="center-cta">
            <Link className="btn" to="/menu">Full menu</Link>
          </Reveal>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-value display">{s.value}</div>
              <div className="muted">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Two places to sit" title="Our locations" script="same menu, same hours, two neighbourhoods" />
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
            <Reveal key={h.title} delay={i * 0.08} className="highlight">
              <h3 className="display">{h.title}</h3>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <ParallaxImage src={IMG.lunch} alt="Lunch at Urban Café" className="cta-bg" speed={0.15} />
        <div className="cta-overlay" />
        <Reveal className="container cta-content">
          <h2 className="display huge">Come in for a coffee</h2>
          <p className="script light">We'll keep the chair warm.</p>
          <div className="row">
            <a className="btn" href={brand.instagram} target="_blank" rel="noreferrer">Follow {brand.handle}</a>
            <Link className="btn btn-ghost light-btn" to="/contact">Contact us</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
