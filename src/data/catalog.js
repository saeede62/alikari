/**
 * The catalogue is data-driven: every category and product is keyed into the
 * translation dictionaries under `catalog.categories.<slug>` and
 * `catalog.products.<id>`, so adding an entry only means adding content.
 */
export const categories = [
  { slug: 'agricultural-products', image: '/images/cat-agricultural.jpg', accent: 'olive', layout: 'large' },
  { slug: 'fruits-vegetables', image: '/images/cat-fruits.jpg', accent: 'copper', layout: 'normal' },
  { slug: 'nuts-dried-fruits', image: '/images/cat-nuts.jpg', accent: 'olive', layout: 'tall' },
  { slug: 'food-products', image: '/images/cat-food.jpg', accent: 'copper', layout: 'normal' },
  { slug: 'industrial-products', image: '/images/cat-industrial.jpg', accent: 'steel', layout: 'normal' },
  { slug: 'minerals-building-materials', image: '/images/cat-minerals.jpg', accent: 'steel', layout: 'wide' },
  { slug: 'petroleum-products', image: '/images/cat-petroleum.jpg', accent: 'charcoal', layout: 'normal' },
  { slug: 'paraffin-lime', image: '/images/cat-paraffin.jpg', accent: 'steel', layout: 'normal' },
  { slug: 'gas-cylinders', image: '/images/cat-cylinders.jpg', accent: 'charcoal', layout: 'tall' },
]

export const products = [
  { id: 'saffron-sargol', category: 'agricultural-products' },
  { id: 'cumin-seed', category: 'agricultural-products' },
  { id: 'dried-rose-buds', category: 'agricultural-products' },
  { id: 'pomegranate', category: 'fruits-vegetables' },
  { id: 'fresh-dates', category: 'fruits-vegetables' },
  { id: 'kiwi', category: 'fruits-vegetables' },
  { id: 'pistachio', category: 'nuts-dried-fruits' },
  { id: 'almond', category: 'nuts-dried-fruits' },
  { id: 'raisins', category: 'nuts-dried-fruits' },
  { id: 'honey', category: 'food-products' },
  { id: 'date-paste', category: 'food-products' },
  { id: 'rock-candy', category: 'food-products' },
  { id: 'steel-pipe', category: 'industrial-products' },
  { id: 'ceramic-tiles', category: 'industrial-products' },
  { id: 'cables', category: 'industrial-products' },
  { id: 'travertine', category: 'minerals-building-materials' },
  { id: 'clinker', category: 'minerals-building-materials' },
  { id: 'iron-ore', category: 'minerals-building-materials' },
  { id: 'bitumen', category: 'petroleum-products' },
  { id: 'base-oil', category: 'petroleum-products' },
  { id: 'urea', category: 'petroleum-products' },
  { id: 'paraffin-wax', category: 'paraffin-lime' },
  { id: 'hydrated-lime', category: 'paraffin-lime' },
  { id: 'quicklime', category: 'paraffin-lime' },
  { id: 'lpg-cylinder', category: 'gas-cylinders' },
  { id: 'oxygen-cylinder', category: 'gas-cylinders' },
  { id: 'cng-cylinder', category: 'gas-cylinders' },
]

export const importSlugs = [
  'imported-products',
  'international-suppliers',
  'product-sourcing',
  'import-requests',
  'supplier-partnerships',
]

export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug)
export const productsByCategory = (slug) => products.filter((p) => p.category === slug)
export const categoryOfProduct = (product) => categoryBySlug(product.category)
