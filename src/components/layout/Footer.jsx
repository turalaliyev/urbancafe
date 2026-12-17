import { Link } from 'react-router-dom';
import { brand, locations } from '../../data/siteData.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">URBAN<span>CAFÉ</span></div>
          <p className="muted">{brand.tagline}</p>
          <a href={brand.instagram} target="_blank" rel="noreferrer" className="footer-link">
            {brand.handle} ↗
          </a>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/locations">Locations</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Locations</h4>
          <ul>
            {locations.map((l) => (
              <li key={l.id}>
                {l.name} · <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.displayPhone}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Hours</h4>
          <p>{brand.hours}</p>
          <p className="muted">{brand.hoursNote}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Urban Café, Baku</span>
        <Link to="/admin" className="muted">Staff</Link>
      </div>
    </footer>
  );
}
