export type CategoryFilter =
  | 'All'
  | 'Makeup'
  | 'Skincare'
  | 'Haircare'
  | 'Hair Accessories';

export type DepartmentCategory = Exclude<CategoryFilter, 'All'>;

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: DepartmentCategory;
  subtitle: string;
  checkoutDetail: string;
  price: number;
  rating: string;
  reviewsCount: number;
  image: string;
  alt: string;
  story: string;
  ritualNotes: string[];
  shadesOrSizes?: string[];
  swatches?: string[];
  badge?: string;
}

export interface DepartmentCard {
  category: DepartmentCategory;
  title: string;
  mobileTitle: string;
  subtitle: string;
  countLabel: string;
  image: string;
  alt: string;
}

export interface CuratedSet {
  id: string;
  kicker: string;
  title: string;
  description: string;
  productIds: string[];
  packagingNote: string;
}

export interface BotanicalIngredient {
  index: string;
  name: string;
  origin: string;
  benefit: string;
}

export interface MuseTestimonial {
  quote: string;
  name: string;
  city: string;
  ritualUsed: string;
}

export interface BagItem {
  productId: string;
  name: string;
  shortName: string;
  detail: string;
  price: number;
  image: string;
  qty: number;
}

export type AppView = 'storefront' | 'checkout';
