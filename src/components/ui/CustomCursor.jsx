import { useEffect, useRef, useState } from 'react';

// Custom cursor component
// Creates an elegant cursor with dot and ring that follows pointer
// Enlarges on hover over interactive elements
// Respects prefers-reduced-motion for accessibility
// Falls back to standard cursor on touch devices
// Server-safe: only accesses window after client-side check

export default function CustomCursor() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  // State
  const [cursorStyle, setCursorStyle] = useState({
    left: '50%', top: '50%', opacity: 1,
    width: '8px', height: '8px', borderWidth: '2px'
  });

  const [ringStyle, setRingStyle] = useState({
    left: '50%', top: '50%', width: '40px', height: '40px', opacity: 1
  });

  const [enlarged, setEnlarged] = useState(false);

  // Check for reduced motion and touch device on mount (client-side only)
  useEffect(() => {
    // This runs only on client side after SSR
    const reducedMotion = window?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const isTouchDevice = 'ontouchstart' in window || navigator?.maxTouchPoints > 0;

    if (reducedMotion || isTouchDevice) {
      // Hide custom cursor, show regular cursor
      if (cursorDotRef.current) cursorDotRef.current.style.display = 'none';
      if (cursorRingRef.current) cursorRingRef.current.style.display = 'none';
      return;
    }

    // Initialize elements
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;

    if (!dot || !ring) return;

    // Set initial styles
    function initStyles() {
      dot.style.transition = 'opacity 0.1s ease';
      ring.style.transition = 'opacity 0.3s ease, width 0.3s ease, height 0.3s ease';
    }
    initStyles();

    // Mouse move handler
    const handleMouseMove = (e) => {
      dot.style.left = `${e.clientX - 4}px`; // 4px offset for centering
      dot.style.top = `${e.clientY - 4}px`;
      ring.style.left = `${e.clientX - 20}px`; // 20px offset for ring centering
      ring.style.top = `${e.clientY - 20}px`;
    };

    // Hover target detection
    const targets = [
      ...document.querySelectorAll('a'),
      ...document.querySelectorAll('button'),
      ...document.querySelectorAll('[role="button"]'),
      ...document.querySelectorAll('.nav-link'),
      ...document.querySelectorAll('.product-card'),
      ...document.querySelectorAll('.button'),
    ];

    const handleMouseOver = (e) => {
      if (reducedMotion) return;
      setEnlarged(true);
    };

    const handleMouseOut = (e) => {
      if (reducedMotion) return;
      setEnlarged(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9999,
        ...cursorStyle,
        ...ringStyle,
      }}
    >
      {/* Ring first (behind) */}
      <div
        ref={cursorRingRef}
        style={{
          border: '2px solid var(--color-brass)',
          borderRadius: '50%',
          pointerEvents: 'none',
          opacity: ringStyle.opacity,
          transition: 'opacity 0.3s ease, width 0.3s ease, height 0.3s ease',
        }}
      />
      {/* Dot on top */}
      <div
        ref={cursorDotRef}
        style={{
          border: '2px solid var(--color-ink)',
          borderRadius: '50%',
          pointerEvents: 'none',
          background: 'var(--color-brass)',
          transition: 'width 0.1s ease, height 0.1s ease, border-width 0.1s ease',
        }}
      />
    </div>
  );
}