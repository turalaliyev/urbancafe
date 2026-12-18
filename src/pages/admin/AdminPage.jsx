import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ImageWithFallback from '../../components/ui/ImageWithFallback.jsx';
import MenuItemModal from './MenuItemModal.jsx';
import { pick } from '../../i18n/LanguageContext.jsx';
import { brand, locations, menuItems as initialMenuItems, menuCategories, gallery, stats, menuImage } from '../../data/siteData.js';

// Admin panel — UI shell only.
// Data is read from the dummy siteData.js. Edits live in this browser session
// only. Supabase auth, the database and image storage come later.
const sections = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'menu', label: 'Menu items' },
  { id: 'locations', label: 'Locations' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'settings', label: 'Site settings' },
];

const categoryLabel = (id) => pick(menuCategories.find((c) => c.id === id)?.label, 'en') ?? id;

// Thumbnail that falls back to a dash when the file is missing.
function Thumb({ src }) {
  return (
    <div className="thumb">
      <ImageWithFallback src={src} alt="" fallback={<span className="thumb-empty">—</span>} />
    </div>
  );
}

export default function AdminPage() {
  const [section, setSection] = useState('dashboard');
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState('');

  const editing = menuItems.find((i) => i.id === editingId);

  const saveItem = (updated) => {
    setMenuItems((list) => list.map((i) => (i.id === updated.id ? updated : i)));
    setEditingId(null);
    setNotice(`Saved “${updated.name}” for this session.`);
  };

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
          Preview mode — changes are not saved yet. Authentication and storage (Supabase) will be added after client approval. Menu text is edited in English here; Azerbaijani and Russian text stays as it is in the data file.
        </div>

        {section === 'dashboard' && (
          <>
            <h1 className="display">Dashboard</h1>
            <div className="admin-stats">
              {stats.map((s) => (
                <div key={s.label} className="admin-card">
                  <div className="display stat-value">{s.value}</div>
                  <div className="muted">{pick(s.label, 'en')}</div>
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
            {notice && <p className="admin-notice">{notice}</p>}

            <table className="admin-table">
              <thead>
                <tr><th>Image</th><th>Name</th><th>Category</th><th>Price (AZN)</th><th>Tag</th><th /></tr>
              </thead>
              <tbody>
                {menuItems.map((i) => (
                  <tr key={i.id}>
                    <td><Thumb src={menuImage(i)} /></td>
                    <td>{pick(i.name, 'en')}</td>
                    <td>{categoryLabel(i.category)}</td>
                    <td>{i.price.toFixed(2)}</td>
                    <td>{pick(i.tag, 'en') || '—'}</td>
                    <td className="right">
                      <button className="link-btn" onClick={() => setEditingId(i.id)}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <AnimatePresence>
              {editing && (
                <MenuItemModal
                  key={editing.id}
                  item={editing}
                  onSave={saveItem}
                  onClose={() => setEditingId(null)}
                />
              )}
            </AnimatePresence>
          </>
        )}

        {section === 'locations' && (
          <>
            <h1 className="display">Locations</h1>
            <div className="admin-cards">
              {locations.map((l) => (
                <div key={l.id} className="admin-card">
                  <h3 className="display">{l.name}</h3>
                  <p>{pick(l.address, 'en')}</p>
                  <p>{l.displayPhone} · {pick(l.hours, 'en')}</p>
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
                  <img src={g.src} alt={pick(g.caption, 'en')} />
                  <figcaption>{pick(g.caption, 'en')}</figcaption>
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
