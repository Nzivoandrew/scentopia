import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'noir-veil',
    name: 'Noir Veil',
    description: 'Dark vanilla, smoked cedar, and a hint of black pepper. Made to linger.',
    price: 4500,
    size: '50ml',
    category: 'woody',
    image: '/images/product-noir-veil.jpg',
    notes: ['Vanilla', 'Cedar', 'Black Pepper'],
  },
  {
    id: 'satin-oud',
    name: 'Satin Oud',
    description: 'Rich oud wood wrapped in silky amber and warm spices.',
    price: 4800,
    size: '50ml',
    category: 'oriental',
    image: '/images/product-satin-oud.jpg',
    notes: ['Oud', 'Amber', 'Spices'],
  },
  {
    id: 'moss-silk',
    name: 'Moss Silk',
    description: 'Fresh green moss blended with soft florals and clean musk.',
    price: 4200,
    size: '50ml',
    category: 'fresh',
    image: '/images/product-moss-silk.jpg',
    notes: ['Green Moss', 'Florals', 'Musk'],
  },
  {
    id: 'petals-smoke',
    name: 'Petals & Smoke',
    description: 'Delicate rose petals meet smoky incense for a mysterious allure.',
    price: 3200,
    size: '30ml',
    category: 'floral',
    image: '/images/product-petals-smoke.jpg',
    notes: ['Rose', 'Incense', 'Sandalwood'],
  },
  {
    id: 'coastline',
    name: 'Coastline',
    description: 'Ocean breeze, sea salt, and citrus for a refreshing escape.',
    price: 3000,
    size: '30ml',
    category: 'fresh',
    image: '/images/product-coastline.jpg',
    notes: ['Sea Salt', 'Citrus', 'Ocean Breeze'],
  },
  {
    id: 'after-hours',
    name: 'After Hours',
    description: 'Deep amber, musk, and vanilla for unforgettable evenings.',
    price: 4600,
    size: '50ml',
    category: 'oriental',
    image: '/images/product-after-hours.jpg',
    notes: ['Amber', 'Musk', 'Vanilla'],
  },
];

export const categories = [
  { id: 'all', name: 'All' },
  { id: 'floral', name: 'Floral' },
  { id: 'woody', name: 'Woody' },
  { id: 'fresh', name: 'Fresh' },
  { id: 'oriental', name: 'Oriental' },
];

export const formatPrice = (price: number): string => {
  return `KSh ${price.toLocaleString('en-KE')}`;
};
