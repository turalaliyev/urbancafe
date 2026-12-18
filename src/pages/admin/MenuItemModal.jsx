import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ImageWithFallback from '../../components/ui/ImageWithFallback.jsx';
import { menuCategories, menuImage } from '../../data/siteData.js';
import { pick } from '../../i18n/LanguageContext.jsx';

// Edit dialog for one menu item. Admin edits the English text; the Azerbaijani
// and Russian text is kept as it is. Changes are held in this session only.
export default function MenuItemModal({ item, onSave, onClose }) {
  const [draft, setDraft] = useState({
    name: pick(item.name, 'en'),
    price: item.price,
    tag: pick(item.tag, 'en') || '',
    description: pick(item.description, 'en'),
    image: menuImage(item),
  });
  const [uploaded, setUploaded] = useState(false);
  const [localPreview, setLocalPreview] = useState('');

  // Release the object URL when it is replaced or the dialog closes.
  useEffect(() => () => localPreview && URL.revokeObjectURL(localPreview), [localPreview]);

  // Escape closes the dialog; the page behind does not scroll while it is open.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));

  const onUrlChange = (e) => {
    setUploaded(false);
    setLocalPreview('');
    setDraft((d) => ({ ...d, image: e.target.value }));
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setLocalPreview(url);
    setUploaded(true);
    setDraft((d) => ({ ...d, image: url }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      name: { ...item.name, en: draft.name },
      description: { ...item.description, en: draft.description },
      tag: draft.tag ? { ...item.tag, en: draft.tag } : undefined,
      image: draft.image,
      price: Number(draft.price) || 0,
    });
  };

  const category = pick(menuCategories.find((c) => c.id === item.category)?.label, 'en');

  return (
    <motion.div
      className="modal-backdrop"
      onMouseDown={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-modal-title"
        className="modal"
        onMouseDown={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <form onSubmit={submit}>
          <header className="modal-head">
            <div>
              <p className="eyebrow">{category}</p>
              <h2 id="menu-modal-title" className="display">Edit {pick(item.name, 'en')}</h2>
            </div>
            <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>×</button>
          </header>

          <div className="modal-body">
            <div className="modal-media">
              <div className="modal-preview">
                <ImageWithFallback
                  key={draft.image}
                  src={draft.image}
                  alt={draft.name}
                  fallback={<span className="menu-img-placeholder">{draft.name}</span>}
                />
              </div>

              <label className="file-btn">
                <span>{uploaded ? 'Replace photo' : 'Upload photo'}</span>
                <input type="file" accept="image/*" onChange={onFile} />
              </label>

              <label className="field">
                <span>Or image URL</span>
                <input
                  type="url"
                  placeholder={uploaded ? 'Uploaded photo selected' : 'https://…'}
                  value={uploaded ? '' : draft.image}
                  onChange={onUrlChange}
                />
              </label>
              <p className="modal-hint">Uploaded photos stay in this session until Supabase storage is connected.</p>
            </div>

            <div className="modal-fields">
              <label className="field">
                <span>Name</span>
                <input value={draft.name} onChange={set('name')} required />
              </label>
              <div className="field-row">
                <label className="field">
                  <span>Price (AZN)</span>
                  <input type="number" step="0.5" min="0" value={draft.price} onChange={set('price')} required />
                </label>
                <label className="field">
                  <span>Tag</span>
                  <input value={draft.tag} onChange={set('tag')} placeholder="e.g. Bestseller" />
                </label>
              </div>
              <label className="field">
                <span>Description</span>
                <textarea rows={4} value={draft.description} onChange={set('description')} />
              </label>
            </div>
          </div>

          <footer className="modal-foot">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn">Save changes</button>
          </footer>
        </form>
      </motion.div>
    </motion.div>
  );
}
