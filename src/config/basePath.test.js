import { describe, it, expect } from 'vitest';
import {
  BASE_PATH,
  normalizeSitePathname,
  withBasePath,
  hrefFor,
  sitePathFromPathname,
} from './basePath.js';

describe('base path helpers', () => {
  it('uses the HONIESH GitHub Pages base path', () => {
    expect(BASE_PATH).toBe('/Website-for-testing-/');
  });

  it('normalizes site pathnames', () => {
    expect(normalizeSitePathname('products')).toBe('/products/');
    expect(normalizeSitePathname('/products')).toBe('/products/');
    expect(normalizeSitePathname('/')).toBe('/');
  });

  it('prefixes paths with the base path', () => {
    expect(withBasePath('/')).toBe(BASE_PATH);
    expect(withBasePath('/products/')).toBe(`${BASE_PATH}products/`);
  });

  it('builds hrefs with query strings', () => {
    expect(hrefFor('/products?product=abc')).toBe(`${BASE_PATH}products/?product=abc`);
  });

  it('strips the base path from a browser pathname', () => {
    expect(sitePathFromPathname(`${BASE_PATH}products/`)).toBe('/products/');
    expect(sitePathFromPathname('/Website-for-testing-/')).toBe('/');
  });
});
