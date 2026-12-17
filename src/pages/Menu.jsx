import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMG, menuCategories, menuItems } from '../data/siteData.js';
import PageHero from '../components/ui/PageHero.jsx';
import MenuCard from '../components/ui/MenuCard.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Menu() {
  const [active, setActive] = useState('all');

  const items = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active],
  );

  return (
    <>
      <PageHero
        eyebrow="Food & drink"
        title="The Menu"
        script="everything is made in-house"
        image={IMG.lunch}
        alt="Urban Café food"
      />

      <section className="section">
        <div className="container">
          <div className="tabs" role="tablist">
            {[{ id: 'all', label: 'All' }, ...menuCategories].map((c) => (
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

          <SectionHeading title={active === 'all' ? 'Everything' : menuCategories.find((c) => c.id === active).label} />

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

          <p className="muted small note">
            Prices are in AZN and shown for reference. Menu items are based on guest favourites and may change.
          </p>
        </div>
      </section>
    </>
  );
}
