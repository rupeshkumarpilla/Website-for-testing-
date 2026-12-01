import { useRef, useEffect, useState } from 'react';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';

export default function SiteLayout({ path, children }) {
  const mainRef = useRef(null);
  const [hasRendered, setHasRendered] = useState(false);

  const handleSkip = (event) => {
    event.preventDefault();
    if (mainRef.current) mainRef.current.focus();
  };

  // Page transition fade on route change
  useEffect(() => {
    // Only run on client side, after initial render
    setHasRendered(true);

    // Add persistent styles for transitions
    const style = document.createElement('style');
    style.textContent = `
      .route-view {
        opacity: 1;
        transition: opacity 400ms ease-out;
      }
      .section {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 500ms ease-out, transform 500ms ease-out;
      }
      .section.visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);

    // Observer for staggered section reveals
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach((section) => {
      observer.observe(section);
    });

    // Cleanup on unmount
    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content" onClick={handleSkip}>
        Skip to main content
      </a>
      <SiteHeader path={path} />
      <main id="main-content" className="site-main" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
