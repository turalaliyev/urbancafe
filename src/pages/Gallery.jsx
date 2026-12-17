import { gallery } from '../data/siteData.js';
import PageHero from '../components/ui/PageHero.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { IMG } from '../data/siteData.js';

const sizeClass = { tall: 'g-tall', wide: 'g-wide', normal: '' };

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments"
        script="a look inside Urban Café"
        image={IMG.hero}
        alt="Urban Café"
      />

      <section className="section">
        <div className="container masonry">
          {gallery.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.1} className={`masonry-item ${sizeClass[g.size]}`}>
              <ParallaxImage src={g.src} alt={g.alt} speed={0.08} className="masonry-img" />
              <p className="caption script">{g.caption}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
