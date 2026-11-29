import { describe, it, expect } from 'vitest';
import {
  PRODUCT_CONFIGURATIONS,
  CATALOGUE_SUMMARY,
  getProductConfiguration,
  findProductConfiguration,
} from './products.js';
import { FLAVOURS } from './flavours.js';
import { PACKAGING_FAMILIES } from './packaging.js';

describe('product catalogue integrity', () => {
  it('has 25 unique configurations', () => {
    expect(PRODUCT_CONFIGURATIONS).toHaveLength(25);
    expect(CATALOGUE_SUMMARY.totalConfigurations).toBe(25);
    const ids = new Set(PRODUCT_CONFIGURATIONS.map((item) => item.id));
    const keys = new Set(PRODUCT_CONFIGURATIONS.map((item) => item.configurationKey));
    expect(ids.size).toBe(PRODUCT_CONFIGURATIONS.length);
    expect(keys.size).toBe(PRODUCT_CONFIGURATIONS.length);
  });

  it('has 15 glass jar, 5 honey stick and 5 portion pack configurations', () => {
    expect(CATALOGUE_SUMMARY.glassJarConfigurations).toBe(15);
    expect(CATALOGUE_SUMMARY.honeyStickConfigurations).toBe(5);
    expect(CATALOGUE_SUMMARY.portionPackConfigurations).toBe(5);
  });

  it('marks all flavours as unconfirmed', () => {
    PRODUCT_CONFIGURATIONS.forEach((configuration) => {
      expect(configuration.formulationStatus).toBe('unconfirmed');
      expect(configuration.price).toBeNull();
      expect(configuration.sku).toBeNull();
      expect(configuration.availability).toBeNull();
    });
  });

  it('treats the 1 litre jar as a volume specification', () => {
    const litre = PRODUCT_CONFIGURATIONS.find((item) => item.sizeId === '1-litre');
    expect(litre).toBeTruthy();
    expect(litre.netContent.unitType).toBe('volume');
    expect(litre.netContent.unit).toBe('litre');
  });

  it('finds configurations by packaging, flavour and size', () => {
    const originalGlass250 = findProductConfiguration({
      packagingId: 'glass-jars',
      flavourId: 'original-honey',
      sizeId: '250-g',
    });
    expect(originalGlass250).toBeTruthy();
    expect(getProductConfiguration(originalGlass250.id)).toEqual(originalGlass250);
  });

  it('has 5 flavours and 3 packaging families', () => {
    expect(FLAVOURS).toHaveLength(5);
    expect(PACKAGING_FAMILIES).toHaveLength(3);
  });
});
