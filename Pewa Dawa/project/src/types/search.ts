export interface Product {
  id: string | number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description?: string;
  features?: string[];
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
  sku?: string;
  brand?: string;
  badge?: string;
  tags?: string[];
}

export interface SearchResult {
  results: Product[];
  total: number;
  query: string;
  spellSuggestion?: string | null;
}

export interface SearchFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  minRating?: number;
}

export interface SearchAnalytics {
  query: string;
  timestamp: string;
  resultCount: number;
  clicked?: boolean;
}
