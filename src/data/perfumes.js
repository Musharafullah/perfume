const BOTTLE_PATH = '/images/perfume'

export const perfumes = [
  {
    id: 'ruby-passion',
    name: 'Ruby Passion',
    tag: 'Ruby',
    price: 72,
    rating: 4.8,
    reviews: 214,
    volume: '50ml',
    notes: ['Red Rose', 'Pomegranate', 'Musk'],
    description:
      'Velvet red roses and juicy pomegranate open into a warm musk base — romantic, rich, and unmistakably confident.',
    bottle: `${BOTTLE_PATH}/ruby-passion-bottle.webp`,
    scene: `${BOTTLE_PATH}/ruby-passion-bg.webp`,
    bottleIsCutout: true,
    bgColor: '#6e0f1c',
    circleColor: '#84172a',
    textColor: '#ffffff',
    subTextColor: 'rgba(255, 255, 255, 0.78)',
    accent: 'default',
  },
  {
    id: 'oud-wood',
    name: 'Oud Wood',
    tag: 'Oud',
    price: 84,
    rating: 4.9,
    reviews: 356,
    volume: '50ml',
    notes: ['Oud', 'Sandalwood', 'Amber'],
    description:
      'Rare oud and creamy sandalwood settle into warm amber — a deep, resinous signature built to last from day to night.',
    bottle: `${BOTTLE_PATH}/oud-wood-bottle.webp`,
    scene: `${BOTTLE_PATH}/oud-wood-bg.webp`,
    bottleIsCutout: true,
    bgColor: '#2e1c12',
    circleColor: '#3c2618',
    textColor: '#ffffff',
    subTextColor: 'rgba(255, 255, 255, 0.75)',
    accent: 'default',
  },
  {
    id: 'lavender-blossom',
    name: 'Lavender Blossom',
    tag: 'Lavender',
    price: 64,
    rating: 4.7,
    reviews: 189,
    volume: '50ml',
    notes: ['Lavender', 'Eucalyptus', 'White Petals'],
    description:
      'Fresh-cut lavender and eucalyptus rest on soft white petals — a calming, powdery bouquet for everyday wear.',
    bottle: `${BOTTLE_PATH}/lavender-blossom-bottle.webp`,
    scene: `${BOTTLE_PATH}/lavender-blossom-bg.webp`,
    bottleIsCutout: true,
    bgColor: '#756bc4',
    circleColor: '#8a80d0',
    textColor: '#ffffff',
    subTextColor: 'rgba(255, 255, 255, 0.8)',
    accent: 'purple',
  },
  {
    id: 'blue-wave',
    name: 'Blue Wave',
    tag: 'Blue Wave',
    price: 78,
    rating: 4.8,
    reviews: 128,
    volume: '50ml',
    notes: ['Sea Breeze', 'Bergamot', 'Blue Musk'],
    description:
      'A wave of freshness — crisp sea breeze and vibrant bergamot ride into a soft blue musk base. Clean, modern, and as unique as you are.',
    bottle: `${BOTTLE_PATH}/blue-wave-bottle.webp`,
    scene: `${BOTTLE_PATH}/blue-wave-bg.webp`,
    bottleIsCutout: true,
    bgColor: '#123f5e',
    circleColor: '#1c5378',
    textColor: '#ffffff',
    subTextColor: 'rgba(255, 255, 255, 0.8)',
    accent: 'default',
  },
]

// Size options shown in Quick View and the cart. 50ml is the listed price;
// the others are scaled from it and rounded to whole dollars.
export const SIZES = [
  { id: '30ml', label: '30 ml', factor: 0.7 },
  { id: '50ml', label: '50 ml', factor: 1 },
  { id: '100ml', label: '100 ml', factor: 1.6 },
]
export const DEFAULT_SIZE = '50ml'

export const priceFor = (perfume, sizeId = DEFAULT_SIZE) => {
  const size = SIZES.find((s) => s.id === sizeId) ?? SIZES[1]
  return Math.round(perfume.price * size.factor)
}

export const getPerfume = (id) => perfumes.find((p) => p.id === id)

export const FREE_SHIPPING_AT = 75
export const DISCOUNT_CODE = 'FRUITIVO20'
export const DISCOUNT_RATE = 0.2

// Fragrance pyramid: how each scent unfolds on skin over time.
export const PYRAMIDS = {
  'ruby-passion': {
    top: ['Pomegranate', 'Pink Pepper'],
    heart: ['Red Rose', 'Peony'],
    base: ['White Musk', 'Vanilla'],
  },
  'oud-wood': {
    top: ['Saffron', 'Cardamom'],
    heart: ['Oud', 'Damask Rose'],
    base: ['Sandalwood', 'Amber'],
  },
  'lavender-blossom': {
    top: ['Eucalyptus', 'Bergamot'],
    heart: ['Lavender', 'White Petals'],
    base: ['Tonka Bean', 'Soft Musk'],
  },
  'blue-wave': {
    top: ['Sea Breeze', 'Bergamot'],
    heart: ['Sea Salt', 'Geranium'],
    base: ['Blue Musk', 'Cedarwood'],
  },
}

export const PYRAMID_TIERS = [
  { key: 'top', label: 'Top notes', time: 'First 15 minutes', hint: 'The bright first impression' },
  { key: 'heart', label: 'Heart notes', time: '30 min – 4 hours', hint: 'The character of the scent' },
  { key: 'base', label: 'Base notes', time: '4 – 8+ hours', hint: 'What lingers on skin' },
]
