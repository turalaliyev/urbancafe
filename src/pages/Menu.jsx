import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMG, menuCategories, menuItems } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import MenuCard from '../components/ui/MenuCard.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Menu() {
  const { t, L } = useI18n();
  const [active, setActive] = useState('all');

  const items = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active],
  );

  const tabs = [{ id: 'all', label: t('menu_all') }, ...menuCategories.map((c) => ({ id: c.id, label: L(c.label) }))];
  const activeLabel = tabs.find((c) => c.id === active)?.label;

  return (
    <>
      <PageHero
        eyebrow={t('menu_eyebrow')}
        title={t('menu_title')}
        script={t('menu_script')}
        image={IMG.lunch}
        alt="Urban Café food"
      />

      <section className="section">
        <div className="container">
          <div className="tabs" role="tablist">
            {tabs.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                className={`tab ${active === c.id ? 'is-active' : ''}`}
                onClick={() => setActive(c.id)}
              >
                {active === c.id && (
                  <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
                )}
                <span className="tab-label">{c.label}</span>
              </button>
            ))}
          </div>

          <SectionHeading title={active === 'all' ? t('menu_everything') : activeLabel} />

          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid-3" key={active}>
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                >
                  <MenuCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="muted small note">{t('menu_note')}</p>
        </div>
      </section>
    </>
  );
}
