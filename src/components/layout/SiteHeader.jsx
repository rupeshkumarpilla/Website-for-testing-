import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SITE } from '../../config/site.js';
import { ROUTES } from '../../config/routes.js';
import brandMark from '../../assets/brand-mark.svg';

// Define navigation items with the required 7 links
const NAV_ITEMS = [
  { label: 'HOME', path: ROUTES.home },
  { label: 'OUR HONEY', path: ROUTES.products },
  { label: 'OUR STORY', path: ROUTES.about },
  { label: 'USE CASES', path: ROUTES.useCases },
  { label: 'CASE STUDIES', path: ROUTES.caseStudies },
  { label: 'CONTACT', path: ROUTES.contact },
];

function hrefFor(path) {
  const base = '/Website-for-testing-/';
  return base + path.replace(/^\//, '');
}

export default function SiteHeader({ path }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard accessibility - Escape to close
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Click outside to close
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocumentClick = (event) => {
      const nav = navRef.current;
      const toggle = toggleRef.current;
      if (!nav || !toggle) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setMenuOpen(false);
    };
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, [menuOpen]);

  // Determine active route
  const isActive = (itemPath) => {
    if (itemPath === ROUTES.home) return path === itemPath;
    return path === itemPath || path.startsWith(itemPath);
  };

  // Split navigation into left and right groups
  const leftNav = NAV_ITEMS.slice(0, 3);  // HOME, OUR HONEY, OUR STORY
  const rightNav = NAV_ITEMS.slice(3);    // USE CASES, CASE STUDIES, CONTACT

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        {/* Left navigation group */}
        <div className="nav-group nav-group--left">
          {leftNav.map((item) => (
            <motion.a
              key={item.path}
              href={hrefFor(item.path)}
              className={`nav-link${isActive(item.path) ? ' is-active' : ''}`}
              aria-current={isActive(item.path) ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "tween", duration: 0.6, delay: item.index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Centered logo */}
        <a
          className="brand"
          href={hrefFor(ROUTES.home)}
          aria-label={`${SITE.name} home`}
        >
          <img className="brand__mark" src={brandMark} alt="" aria-hidden="true" />
          <span className="brand__name">{SITE.name}</span>
        </a>

        {/* Right navigation group */}
        <div className="nav-group nav-group--right">
          {rightNav.map((item) => (
            <motion.a
              key={item.path}
              href={hrefFor(item.path)}
              className={`nav-link${isActive(item.path) ? ' is-active' : ''}`}
              aria-current={isActive(item.path) ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "tween", duration: 0.6, delay: item.index * 0.1 + 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          ref={toggleRef}
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
        </button>

        {/* Mobile navigation */}
        <nav
          ref={navRef}
          id="primary-navigation"
          className={`primary-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="primary-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <motion.a
                  className={`nav-link${isActive(item.path) ? ' is-active' : ''}`}
                  href={hrefFor(item.path)}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "tween", duration: 0.6, delay: item.index * 0.1 + 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}