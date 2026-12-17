import { IMG, locations } from '../data/siteData.js';
import PageHero from '../components/ui/PageHero.jsx';
import LocationCard from '../components/ui/LocationCard.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Locations() {
  return (
    <>
      <PageHero
        eyebrow="Find us"
        title="Locations"
        script="two cafés, one Baku"
        image={IMG.terrace}
        alt="Urban Café terrace"
      />

      <section className="section">
        <div className="container">
          <SectionHeading title="Visit us" script="both open daily, 09:00 – 00:00" />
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
