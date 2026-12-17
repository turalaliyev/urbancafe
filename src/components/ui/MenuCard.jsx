import Reveal from './Reveal.jsx';

export default function MenuCard({ item, delay = 0 }) {
  return (
    <Reveal delay={delay} className="menu-card">
      <div className="menu-card-head">
        <h3>{item.name}</h3>
        <span className="price">{item.price.toFixed(2)} AZN</span>
      </div>
      <p className="muted">{item.description}</p>
      {item.tag && <span className="tag">{item.tag}</span>}
    </Reveal>
  );
}
