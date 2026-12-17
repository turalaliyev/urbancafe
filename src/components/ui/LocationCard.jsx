import Reveal from './Reveal.jsx';
import ParallaxImage from './ParallaxImage.jsx';

export default function LocationCard({ location, delay = 0 }) {
  const mapHref =
    location.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`;

  return (
    <Reveal delay={delay} className="location-card">
      <ParallaxImage src={location.image} alt={`Urban Café ${location.name}`} className="location-img" />
      <div className="location-body">
        <h3 className="display">{location.name}</h3>
        {location.note && <p className="script small">{location.note}</p>}
        <dl>
          <dt>Address</dt>
          <dd>{location.address}</dd>
          <dt>Phone</dt>
          <dd><a href={`tel:${location.phone.replace(/\s/g, '')}`}>{location.displayPhone}</a></dd>
          <dt>Hours</dt>
          <dd>{location.hours}</dd>
        </dl>
        <ul className="chips">
          {location.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="row">
          <a className="btn" href={mapHref} target="_blank" rel="noreferrer">Get directions</a>
          <a className="btn btn-ghost" href={`tel:${location.phone.replace(/\s/g, '')}`}>Call</a>
        </div>
      </div>
    </Reveal>
  );
}
