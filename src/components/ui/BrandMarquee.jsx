import { motion } from 'framer-motion';
import { useRef } from 'react';

/**
 * BrandMarquee - Horizontal scrolling marquee for brand storytelling phrases.
 *
 * Features:
 * - Smooth continuous scrolling via CSS translateX animation
 * - Pause on hover over the marquee
 * - Respects prefers-reduced-motion (static content instead of scroll)
 * - Accessible with aria-label and role="marquee"
 * - Responsive: inner items stack on small screens
 * SSR-safe: prefers-reduced-motion check uses vanilla JS, no window in state
 */

export default function BrandMarquee({ phrases, className = '' }) {
  const marqueeRef = useRef(null);

  // Check for reduced motion using vanilla JS (SSR-safe, client-only)
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // If reduced motion, render static content instead of scrolling
  if (reducedMotion) {
    return (
      <div className={`brand-marquee ${className}`} aria-hidden="true">
        {phrases.map((phrase, index) => (
          <span key={index} className="brand-marquee__item">
            {phrase}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={marqueeRef}
      className={`brand-marquee ${className}`}
      aria-label="Brand storytelling carousel"
      role="marquee"
    >
      <div className="brand-marquee__container">
        <div className="brand-marquee__inner">
          {phrases.map((phrase, index) => (
            <span key={index} className="brand-marquee__item">
              {phrase}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}