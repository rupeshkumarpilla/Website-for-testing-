import { describe, it, expect } from 'vitest';
import {
  ROUTE_MANIFEST,
  PRERENDER_ROUTES,
  assertRouteManifest,
} from './routeManifest.js';

describe('route manifest', () => {
  it('validates without throwing', () => {
    expect(() => assertRouteManifest()).not.toThrow();
  });

  it('has 27 manifest entries', () => {
    expect(ROUTE_MANIFEST).toHaveLength(27);
  });

  it('prerenders 25 canonical routes', () => {
    expect(PRERENDER_ROUTES).toHaveLength(25);
  });

  it('contains exactly one fallback and one query-only route', () => {
    expect(ROUTE_MANIFEST.filter((route) => route.kind === 'fallback')).toHaveLength(1);
    expect(ROUTE_MANIFEST.filter((route) => route.queryOnly)).toHaveLength(1);
  });
});
