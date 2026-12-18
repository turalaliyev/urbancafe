import Reveal from './Reveal.jsx';
import ParallaxImage from './ParallaxImage.jsx';
import { useI18n } from '../../i18n/LanguageContext.jsx';

export default function LocationCard({ location, delay = 0 }) {
  const { t, L } = useI18n();
  const phoneHref = `tel:${location.phone.replace(/\s/g, '')}`;
  const mapHref =
    location.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`;

  return (
    <Reveal delay={delay} className="location-card">
      <ParallaxImage src={location.image} alt={`Urban Café ${location.name}`} className="location-img" />
      <div className="location-body">
        <h3 className="display">{location.name}</h3>
        {location.note && <p className="script small">{L(location.note)}</p>}
        <dl>
          <dt>{t('card_address')}</dt>
          <dd>{L(location.address)}</dd>
          <dt>{t('card_phone')}</dt>
          <dd><a href={phoneHref}>{location.displayPhone}</a></dd>
          <dt>{t('card_hours')}</dt>
          <dd>{L(location.hours)}</dd>
        </dl>
        <ul className="chips">
          {L(location.features).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="row">
          <a className="btn" href={mapHref} target="_blank" rel="noreferrer">{t('card_directions')}</a>
          <a className="btn btn-ghost" href={phoneHref}>{t('card_call')}</a>
        </div>
      </div>
    </Reveal>
  );
}
