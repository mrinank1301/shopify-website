import {describe, expect, it} from 'vitest';
import {
  getCollectionSort,
  parsePriceRange,
} from '../app/lib/collection-filters';

describe('collection filters', () => {
  it('uses featured sorting for missing or unknown values', () => {
    expect(getCollectionSort(null)).toBe('featured');
    expect(getCollectionSort('unexpected')).toBe('featured');
  });

  it('accepts each supported sort option', () => {
    expect(getCollectionSort('newest')).toBe('newest');
    expect(getCollectionSort('priceAscending')).toBe('priceAscending');
    expect(getCollectionSort('priceDescending')).toBe('priceDescending');
  });

  it('parses open ended and bounded price ranges', () => {
    expect(parsePriceRange('12.5', null)).toEqual({min: 12.5, max: undefined});
    expect(parsePriceRange(null, '80')).toEqual({min: undefined, max: 80});
    expect(parsePriceRange('12', '80')).toEqual({min: 12, max: 80});
    expect(parsePriceRange(null, null)).toBeNull();
  });

  it('rejects invalid or reversed price ranges', () => {
    expect(parsePriceRange('-1', null)).toBeNull();
    expect(parsePriceRange('NaN', null)).toBeNull();
    expect(parsePriceRange('100', '20')).toBeNull();
  });
});
