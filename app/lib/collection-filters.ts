export const COLLECTION_SORTS = {
  featured: {sortKey: 'COLLECTION_DEFAULT', reverse: false},
  newest: {sortKey: 'CREATED', reverse: true},
  priceAscending: {sortKey: 'PRICE', reverse: false},
  priceDescending: {sortKey: 'PRICE', reverse: true},
} as const;

export type CollectionSort = keyof typeof COLLECTION_SORTS;

export function getCollectionSort(value: string | null): CollectionSort {
  return value && value in COLLECTION_SORTS
    ? (value as CollectionSort)
    : 'featured';
}

export function parsePriceRange(
  minimum: string | null,
  maximum: string | null,
) {
  const min = minimum ? Number(minimum) : undefined;
  const max = maximum ? Number(maximum) : undefined;

  if (
    (min !== undefined && (!Number.isFinite(min) || min < 0)) ||
    (max !== undefined && (!Number.isFinite(max) || max < 0)) ||
    (min !== undefined && max !== undefined && min > max)
  ) {
    return null;
  }

  if (min === undefined && max === undefined) return null;
  return {min, max};
}
