import Reveal from './Reveal.jsx';
import ImageWithFallback from './ImageWithFallback.jsx';
import { menuImage } from '../../data/siteData.js';
import { useI18n } from '../../i18n/LanguageContext.jsx';

// Every card has the same image frame. Without a photo it shows the item name
// on the same cream tile, so the grid stays uniform until photos are added.
export default function MenuCard({ item, delay = 0 }) {
  const { L } = useI18n();
  const name = L(item.name);
  const tag = item.tag && L(item.tag);

  return (
    <Reveal delay={delay} className="menu-card">
      <div className="menu-img">
        <ImageWithFallback
          src={menuImage(item)}
          alt={name}
          fallback={<span className="menu-img-placeholder">{name}</span>}
        />
      </div>
      <div className="menu-card-body">
        <div className="menu-card-head">
          <h3>{name}</h3>
          <span className="price">{item.price.toFixed(2)} AZN</span>
        </div>
        <p className="muted">{L(item.description)}</p>
        {tag && <span className="tag">{tag}</span>}
      </div>
    </Reveal>
  );
}
