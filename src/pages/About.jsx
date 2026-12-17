import { IMG, brand, highlights } from '../data/siteData.js';
import PageHero from '../components/ui/PageHero.jsx';
import ParallaxImage from '../components/ui/ParallaxImage.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Our Story"
        script="coffee, craft and a seat for everyone"
        image={IMG.kitchen}
        alt="Urban Café kitchen"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <SectionHeading title="Who we are" />
            <p className="lead">{brand.story}</p>
            <p className="muted">
              Urban Café started as a neighbourhood café and grew into two locations, White City and
              Zorge Park. We keep the menu honest: good espresso, rafs and matcha, and a kitchen that
              cooks breakfast, lunch and desserts from scratch.
            </p>
          </Reveal>
          <ParallaxImage src={IMG.oriental} alt="Urban Café interior" className="tall-img" speed={0.12} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="What we're about" title="Built for the day" />
          <div className="grid-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.1} className="value-card">
                <h3 className="display">{h.title}</h3>
                <p className="muted">{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <ParallaxImage src={IMG.lunch} alt="Lunch plate at Urban Café" className="tall-img" speed={0.12} />
          <Reveal>
            <SectionHeading eyebrow="Follow along" title="On Instagram" script={`${brand.followers} followers and counting`} />
            <p className="lead">
              New dishes, seasonal drinks and the odd behind-the-scenes reel land on {brand.handle} first.
            </p>
            <a className="btn" href={brand.instagram} target="_blank" rel="noreferrer">Open Instagram</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
