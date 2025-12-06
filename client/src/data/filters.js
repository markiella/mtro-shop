export const BRAND_OPTIONS = [
  'All brands',
  'Yamaha',
  'Honda',
  'Suzuki',
  'Kawasaki',
  'KTM',
];

export const CATEGORY_OPTIONS = [
  'All types',
  'scooter',
  'underbone',
  'moped',
  'bigbike',
];

export const ENGINE_CC_RANGES = [
  { label: 'All CC', value: null },
  { label: 'Under 150cc', value: { maxCc: 150 } },
  { label: '150cc - 250cc', value: { minCc: 150, maxCc: 250 } },
  { label: '250cc - 400cc', value: { minCc: 250, maxCc: 400 } },
  { label: '400cc and up', value: { minCc: 400 } },
];

export const PRICE_RANGES = [
  { label: 'All prices', value: null },
  { label: 'Below ₱100k', value: { maxPrice: 100000 } },
  { label: '₱100k - ₱200k', value: { minPrice: 100000, maxPrice: 200000 } },
  { label: '₱200k and up', value: { minPrice: 200000 } },
];
