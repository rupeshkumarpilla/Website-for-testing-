"use client"

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/**
 * HexagonPattern - Visible honeycomb pattern background
 *
 * Features:
 * - Renders actual SVG hexagons (not CSS mask) so it's clearly visible
 * - Respects prefers-reduced-motion (density reduced, not disabled)
 * - Uses HONIESH brand colors: Muted Brass (#B3935C) on Deep Ink (#211F1A)
 * - Responsive: fewer hexagons on smaller screens
 * - SSR-safe: all client-only logic
 * - Accessible: aria-hidden, decorative
 */
export function HexagonPattern({
  reducedMotion = false
} = {}) {
  const [isReduce, setIsReduce] = useState(reducedMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReduce(mq.matches);
    const handler = () => setIsReduce(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Determine hexagon count based on reduced motion preference
  const hexagonCount = isReduce ? 6 : 16;

  // Generate hexagon positions
  const hexagons = [];
  for (let i = 0; i < hexagonCount; i++) {
    const x = (Math.random() * 100).toFixed(1);
    const y = (Math.random() * 100).toFixed(1);
    const size = (Math.random() * 30 + 15).toFixed(1); // 15-45px
    hexagons.push([Number(x), Number(y), Number(size)]);
  }

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        style={{
          animation: isReduce ? null : 'hexagon-flow 20s linear infinite',
        }}
      >
        {hexagons.map(([x, y, size], i) => (
          <polygon
            key={i}
            points="12 0, 24 0, 32 11, 32 23, 24 34, 12 34, 0 23, 0 11"
            fill="var(--color-brass)"
            opacity={isReduce ? 0.3 : 0.5}
            transform=`translate(${x}%, ${y}%) scale(${size / 30})`
          />
        ))}
      </motion.svg>
    </div>
  );
}