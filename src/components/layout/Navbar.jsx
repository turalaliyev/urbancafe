import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { brand } from '../../data/siteData.js';
import { useI18n } from '../../i18n/LanguageContext.jsx';
import LanguageSwitch from '../ui/LanguageSwitch.jsx';

const links = [
  { to: '/menu', key: 'nav_menu' },
  { to: '/locations', key: 'nav_locations' },
  { to: '/about', key: 'nav_about' },
  { to: '/gallery', key: 'nav_gallery' },
  { to: '/contact', key: 'nav_contact' },
];

const ease = [0.22, 1, 0.36, 1];

// Panel wipes down from the top edge, then the list staggers in.
const panel = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
  show: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
  exit: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } },
};

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.2 } },
};

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useI18n();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  // Close the menu on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <motion.header
      className={`navbar ${scrolled ? 'is-scrolled' : 'is-top'} ${open ? 'is-open' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          URBAN<span>CAFÉ</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <LanguageSwitch className="lang-desk" />

        <a className="btn btn-small nav-cta" href={brand.instagram} target="_blank" rel="noreferrer">
          {t('nav_instagram')}
        </a>

        <button
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label={open ? t('menu_close') : t('menu_open')}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div key="mobile-menu" className="mobile-menu" variants={panel} initial="hidden" animate="show" exit="exit">
            <motion.nav className="mobile-menu-links" variants={list} initial="hidden" animate="show" exit="exit" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.div key={l.to} variants={item}>
                  <NavLink to={l.to} onClick={() => setOpen(false)}>
                    <span className="num">0{i + 1}</span>
                    {t(l.key)}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
            <motion.div className="mobile-menu-foot" variants={item} initial="hidden" animate="show" exit="exit">
              <span>{brand.hours}</span>
              <a href={brand.instagram} target="_blank" rel="noreferrer">{brand.handle} ↗</a>
            </motion.div>
            <motion.div variants={item} initial="hidden" animate="show" exit="exit">
              <LanguageSwitch className="lang-mobile" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
