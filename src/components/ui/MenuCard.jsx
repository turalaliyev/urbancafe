import Reveal from './Reveal.jsx';
import ImageWithFallback from './ImageWithFallback.jsx';
import { menuImage } from '../../data/siteData.js';

// Every card has the same image frame. Without a photo it shows the item name
// on the same cream tile, so the grid stays uniform until photos are added.
export default function MenuCard({ item, delay = 0 }) {
  return (
    <Reveal delay={delay} className="menu-card">
      <div className="menu-img">
        <ImageWithFallback
          src={menuImage(item)}
          alt={item.name}
          fallback={<span className="menu-img-placeholder">{item.name}</span>}
        />
      </div>
      <div className="menu-card-body">
        <div className="menu-card-head">
          <h3>{item.name}</h3>
          <span className="price">{item.price.toFixed(2)} AZN</span>
        </div>
        <p className="muted">{item.description}</p>
        {item.tag && <span className="tag">{item.tag}</span>}
      </div>
    </Reveal>
  );
}
