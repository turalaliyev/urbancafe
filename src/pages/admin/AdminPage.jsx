import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brand, locations, menuItems, menuCategories, gallery, stats } from '../../data/siteData.js';

// Admin panel — UI shell only.
// Data is read from the dummy siteData.js. Supabase auth and CRUD come later.
const sections = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'menu', label: 'Menu items' },
  { id: 'locations', label: 'Locations' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'settings', label: 'Site settings' },
];

const categoryLabel = (id) => menuCategories.find((c) => c.id === id)?.label ?? id;

export default function AdminPage() {
  const [section, setSection] = useState('dashboard');

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <Link to="/" className="logo">URBAN<span>CAFÉ</span></Link>
        <p className="eyebrow">Admin</p>
        <nav>
          {sections.map((s) => (
            <button
              key={s.id}
              className={`admin-nav ${section === s.id ? 'is-active' : ''}`}
              onClick={() => setSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <Link to="/" className="muted admin-back">← Back to site</Link>
      </aside>

      <main className="admin-main">
        <div className="admin-banner">
          Preview mode — changes are not saved yet. Authentication and storage (Supabase) will be added after client approval.
        </div>

        {section === 'dashboard' && (
          <>
            <h1 className="display">Dashboard</h1>
            <div className="admin-stats">
              {stats.map((s) => (
                <div key={s.label} className="admin-card">
                  <div className="display stat-value">{s.value}</div>
                  <div className="muted">{s.label}</div>
                </div>
              ))}
              <div className="admin-card">
                <div className="display stat-value">{menuItems.length}</div>
                <div className="muted">Menu items</div>
              </div>
            </div>
          </>
        )}

        {section === 'menu' && (
          <>
            <div className="admin-head">
              <h1 className="display">Menu items</h1>
              <button className="btn btn-small" disabled title="Available after Supabase is connected">+ Add item</button>
            </div>
            <table className="admin-table">
              <thead>
                <tr><th>Name</th><th>Category</th><th>Price (AZN)</th><th>Tag</th><th /></tr>
              </thead>
              <tbody>
                {menuItems.map((i) => (
                  <tr key={i.id}>
                    <td>{i.name}</td>
                    <td>{categoryLabel(i.category)}</td>
                    <td>{i.price.toFixed(2)}</td>
                    <td>{i.tag || '—'}</td>
                    <td className="right"><button className="link-btn" disabled>Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {section === 'locations' && (
          <>
            <h1 className="display">Locations</h1>
            <div className="admin-cards">
              {locations.map((l) => (
                <div key={l.id} className="admin-card">
                  <h3 className="display">{l.name}</h3>
                  <p>{l.address}</p>
                  <p>{l.displayPhone} · {l.hours}</p>
                  <button className="link-btn" disabled>Edit</button>
                </div>
              ))}
            </div>
          </>
        )}

        {section === 'gallery' && (
          <>
            <h1 className="display">Gallery</h1>
            <div className="admin-gallery">
              {gallery.map((g) => (
                <figure key={g.id}>
                  <img src={g.src} alt={g.alt} />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}

        {section === 'settings' && (
          <>
            <h1 className="display">Site settings</h1>
            <div className="admin-card form-like">
              <label>Brand name<input readOnly value={brand.name} /></label>
              <label>Hours<input readOnly value={brand.hours} /></label>
              <label>Instagram<input readOnly value={brand.instagram} /></label>
              <label>Website<input readOnly value={brand.website} /></label>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
