import { Link } from 'react-router-dom';
import { brand, locations } from '../../data/siteData.js';
import { useI18n } from '../../i18n/LanguageContext.jsx';

export default function Footer() {
  const { t, L } = useI18n();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">URBAN<span>CAFÉ</span></div>
          <p className="muted">{L(brand.tagline)}</p>
          <a href={brand.instagram} target="_blank" rel="noreferrer" className="footer-link">
            {brand.handle} ↗
          </a>
        </div>

        <div>
          <h4>{t('ft_explore')}</h4>
          <ul>
            <li><Link to="/menu">{t('nav_menu')}</Link></li>
            <li><Link to="/locations">{t('nav_locations')}</Link></li>
            <li><Link to="/about">{t('nav_about')}</Link></li>
            <li><Link to="/gallery">{t('nav_gallery')}</Link></li>
            <li><Link to="/contact">{t('nav_contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{t('ft_locations')}</h4>
          <ul>
            {locations.map((l) => (
              <li key={l.id}>
                {l.name} · <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.displayPhone}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t('ft_hours')}</h4>
          <p>{brand.hours}</p>
          <p className="muted">{L(brand.hoursNote)}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{t('ft_rights', { year: new Date().getFullYear() })}</span>
        <Link to="/admin" className="muted">{t('ft_staff')}</Link>
      </div>
    </footer>
  );
}
