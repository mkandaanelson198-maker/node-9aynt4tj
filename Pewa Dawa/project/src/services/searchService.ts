import type { Product, SearchResult, SearchFilters } from '../types/search';

// Levenshtein distance for spell checking
function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];
  const len1 = str1.length;
  const len2 = str2.length;

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1].toLowerCase() === str2[j - 1].toLowerCase() ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[len1][len2];
}

// Common misspellings and corrections
const commonCorrections: Record<string, string> = {
  'paracetmol': 'paracetamol',
  'paracetomol': 'paracetamol',
  'ibuprofin': 'ibuprofen',
  'vitamine': 'vitamin',
  'antibiotic': 'antibiotics',
  'suppliment': 'supplement',
  'supplemnt': 'supplement',
  'skincar': 'skincare',
  'haircar': 'haircare',
  'babycre': 'babycare',
  'shampoo': 'shampoo',
  'vitmin': 'vitamin',
  'medcine': 'medicine',
  'medecine': 'medicine',
  'presciption': 'prescription',
};

// Get spell suggestion
function getSpellSuggestion(query: string, products: Product[]): string | null {
  const words = query.toLowerCase().split(' ');
  let bestSuggestion: string | null = null;
  let minDistance = Infinity;

  // Check common corrections first
  for (const word of words) {
    if (commonCorrections[word]) {
      return query.replace(new RegExp(word, 'gi'), commonCorrections[word]);
    }
  }

  // Check against product names, brands, and categories
  const searchableTerms = new Set<string>();
  products.forEach(product => {
    product.name.toLowerCase().split(' ').forEach(word => searchableTerms.add(word));
    if (product.brand) product.brand.toLowerCase().split(' ').forEach(word => searchableTerms.add(word));
    product.category.toLowerCase().split(' ').forEach(word => searchableTerms.add(word));
  });

  for (const word of words) {
    if (word.length < 3) continue;
    
    for (const term of searchableTerms) {
      if (term.length < 3) continue;
      const distance = levenshteinDistance(word, term);
      
      // If distance is 1-2 and the term is longer than 3 chars, suggest it
      if (distance > 0 && distance <= 2 && distance < minDistance && term.length > 3) {
        minDistance = distance;
        bestSuggestion = query.replace(new RegExp(word, 'gi'), term);
      }
    }
  }

  return minDistance <= 2 ? bestSuggestion : null;
}

// Fuzzy search matching
function fuzzyMatch(text: string, query: string): number {
  const textLower = text.toLowerCase();
  const queryLower = query.toLowerCase();
  
  // Exact match
  if (textLower === queryLower) return 100;
  
  // Starts with query
  if (textLower.startsWith(queryLower)) return 90;
  
  // Contains query
  if (textLower.includes(queryLower)) return 80;
  
  // Word boundary match
  const words = queryLower.split(' ');
  let matchCount = 0;
  for (const word of words) {
    if (textLower.includes(word)) matchCount++;
  }
  if (matchCount > 0) return (matchCount / words.length) * 70;
  
  // Character-by-character fuzzy match
  let score = 0;
  let queryIndex = 0;
  for (let i = 0; i < textLower.length && queryIndex < queryLower.length; i++) {
    if (textLower[i] === queryLower[queryIndex]) {
      score += 1;
      queryIndex++;
    }
  }
  
  return (score / queryLower.length) * 60;
}

// Calculate relevance score
function calculateRelevance(product: Product, query: string): number {
  let score = 0;
  const queryLower = query.toLowerCase();
  
  // Name match (highest priority)
  score += fuzzyMatch(product.name, query) * 3;
  
  // Brand match
  if (product.brand) {
    score += fuzzyMatch(product.brand, query) * 2;
  }
  
  // Category match
  score += fuzzyMatch(product.category, query) * 1.5;
  
  // SKU match
  if (product.sku) {
    score += fuzzyMatch(product.sku, query) * 2.5;
  }
  
  // Description match
  if (product.description) {
    score += fuzzyMatch(product.description, query) * 0.5;
  }
  
  // Boost for in-stock items
  if (product.inStock) {
    score *= 1.1;
  }
  
  // Boost for higher ratings
  if (product.rating) {
    score *= (1 + (product.rating / 10));
  }
  
  return score;
}

// Load products from JSON
async function loadProducts(): Promise<Product[]> {
  try {
    const response = await fetch('/products.json');
    if (!response.ok) throw new Error('Failed to load products');
    const products = await response.json();
    return products;
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
}

// Main search function
export async function searchProducts(
  query: string,
  filters?: SearchFilters
): Promise<SearchResult> {
  const products = await loadProducts();
  
  if (!query.trim()) {
    return {
      results: products,
      total: products.length,
      query: '',
    };
  }

  // Calculate relevance scores
  const scoredProducts = products
    .map(product => ({
      product,
      score: calculateRelevance(product, query),
    }))
    .filter(item => item.score > 10) // Minimum relevance threshold
    .sort((a, b) => b.score - a.score);

  let results = scoredProducts.map(item => item.product);

  // Apply filters
  if (filters) {
    if (filters.category) {
      results = results.filter(p => 
        p.category.toLowerCase() === filters.category!.toLowerCase()
      );
    }
    
    if (filters.brand) {
      results = results.filter(p => 
        p.brand?.toLowerCase() === filters.brand!.toLowerCase()
      );
    }
    
    if (filters.minPrice !== undefined) {
      results = results.filter(p => p.price >= filters.minPrice!);
    }
    
    if (filters.maxPrice !== undefined) {
      results = results.filter(p => p.price <= filters.maxPrice!);
    }
    
    if (filters.inStockOnly) {
      results = results.filter(p => p.inStock);
    }
    
    if (filters.minRating !== undefined) {
      results = results.filter(p => (p.rating || 0) >= filters.minRating!);
    }
  }

  // Get spell suggestion
  const spellSuggestion = results.length === 0 ? getSpellSuggestion(query, products) : null;

  // Track search query
  trackSearch(query);

  return {
    results,
    total: results.length,
    query,
    spellSuggestion,
  };
}

// Sort products
export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'rating':
      return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'newest':
      // Assuming higher IDs are newer
      return sorted.sort((a, b) => 
        parseInt(String(b.id)) - parseInt(String(a.id))
      );
    default:
      return sorted; // Relevance (already sorted)
  }
}

// Local storage helpers
const RECENT_SEARCHES_KEY = 'recentSearches';
const TRENDING_SEARCHES_KEY = 'trendingSearches';
const SEARCH_ANALYTICS_KEY = 'searchAnalytics';
const MAX_RECENT = 5;
const MAX_TRENDING = 8;

export function getRecentSearches(): string[] {
  try {
    const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(query: string): void {
  if (!query.trim()) return;
  
  try {
    const recent = getRecentSearches();
    const filtered = recent.filter(s => s.toLowerCase() !== query.toLowerCase());
    const updated = [query, ...filtered].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving recent search:', error);
  }
}

export function getTrendingSearches(): string[] {
  try {
    const stored = localStorage.getItem(TRENDING_SEARCHES_KEY);
    if (stored) {
      const trending = JSON.parse(stored);
      return trending.slice(0, MAX_TRENDING);
    }
    
    // Default trending searches
    return [
      'Paracetamol',
      'Vitamin C',
      'Face cream',
      'Baby wipes',
      'Pain relief',
      'First aid',
      'Supplements',
      'Antiseptic'
    ];
  } catch {
    return [];
  }
}

export function saveTrendingSearch(query: string): void {
  if (!query.trim()) return;
  
  try {
    saveRecentSearch(query);
    const analytics = getSearchAnalytics();
    const normalized = query.toLowerCase();
    analytics[normalized] = (analytics[normalized] || 0) + 1;
    localStorage.setItem(SEARCH_ANALYTICS_KEY, JSON.stringify(analytics));
    
    // Update trending based on frequency
    const trending = Object.entries(analytics)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_TRENDING)
      .map(([term]) => term);
    
    localStorage.setItem(TRENDING_SEARCHES_KEY, JSON.stringify(trending));
  } catch (error) {
    console.error('Error saving trending search:', error);
  }
}

function getSearchAnalytics(): Record<string, number> {
  try {
    const stored = localStorage.getItem(SEARCH_ANALYTICS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function trackSearch(query: string): void {
  saveTrendingSearch(query);
  
  // Send to backend analytics (if available)
  if (typeof fetch !== 'undefined') {
    fetch('/api/analytics/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, timestamp: new Date().toISOString() }),
    }).catch(() => {
      // Silently fail - analytics not critical
    });
  }
}

export function clearSearchHistory(): void {
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch (error) {
    console.error('Error clearing search history:', error);
  }
}
