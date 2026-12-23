export type ViewId = 'home' | 'collection' | 'product' | 'wishlist' | 'profile';

export type CategorySlug =
  | 'all'
  | 'dresses'
  | 'outerwear'
  | 'accessories'
  | 'footwear'
  | 'tailoring';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'OS';

export type ColorFilter = 'ALL' | 'MONO' | 'OBSIDIAN' | 'CHALK' | 'GRAPHITE';

export type FabricFilter = 'ALL' | 'WOOL' | 'SILK' | 'LEATHER' | 'COTTON' | 'CANVAS';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  season?: string;
  collection: string;
  price: number;
  category: Exclude<CategorySlug, 'all'>;
  fabric: Exclude<FabricFilter, 'ALL'>;
  fabricLabel: string;
  color: Exclude<ColorFilter, 'ALL'>;
  colorLabel: string;
  origin: string;
  sizes: ProductSize[];
  defaultSize: ProductSize;
  description: string;
  sustainability: string;
  care: string;
  images: string[];
  aspectHint?: 'portrait' | 'square' | 'tall' | 'landscape' | 'editorial';
  grayscale?: boolean;
  editionLabel?: string;
  featuredInCollection?: boolean;
  relatedIds?: string[];
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'all'>;
  label: string;
  image: string;
  alt: string;
}

export interface CartItem {
  productId: string;
  size: ProductSize;
  quantity: number;
}

export interface FilterState {
  category: CategorySlug;
  size: 'ALL' | ProductSize;
  color: ColorFilter;
  fabric: FabricFilter;
  sortBy: 'editorial' | 'price-asc' | 'price-desc';
}

export interface OrderRecord {
  id: string;
  date: string;
  items: Array<{
    productId: string;
    name: string;
    size: ProductSize;
    quantity: number;
    price: number;
    image: string;
  }>;
  subtotal: number;
  shippingAddress: string;
  status: string;
}

export interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  preferredSize: ProductSize;
}
