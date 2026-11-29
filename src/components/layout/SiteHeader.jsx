import { useEffect, useRef, useState } from 'react';
import { SITE } from '../../config/site.js';
import { NAV_ITEMS, hrefFor, ROUTES } from '../../config/routes.js';
import brandMark from '../../assets/brand-mark.svg';

export default function SiteHeader({ path }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    const handleScroll = () => {
      const ScrollY = window.scrollY;
      setScrolled(ScrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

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

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href={hrefFor(ROUTES.home)} aria-label={`${SITE.name} home`}>
          <img className="brand__mark" src={brandMark} alt="" aria-hidden="true" />
          <span className="brand__name">{SITE.name}</span>
        </a>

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

        <nav
          ref={navRef}
          id="primary-navigation"
          className={`primary-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="primary-nav__list">
            {NAV_ITEMS.map((item) => {
              const isActive = item.path === ROUTES.home
                ? path === item.path
                : path === item.path || path.startsWith(`${item.path}/`);
              return (
                <li key={item.path}>
                  <a
                    className={`primary-nav__link${isActive ? ' is-active' : ''}`}
                    href={hrefFor(item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
