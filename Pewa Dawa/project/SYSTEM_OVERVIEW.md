# System Architecture Overview

## 📊 Component Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Interface                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │           AdvancedSearch Component                        │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  • Search Input with Icons (🔍 ❌ 🎤)             │ │ │
│  │  │  • Real-time Autocomplete Dropdown                 │ │ │
│  │  │  • Voice Search Integration                        │ │ │
│  │  │  • Recent & Trending Searches                      │ │ │
│  │  │  • Spell Suggestions                               │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                              ↓                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │           SearchResults Component                         │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  Header Section:                                   │ │ │
│  │  │  • Results count                                   │ │ │
│  │  │  • View toggle (Grid/List)                         │ │ │
│  │  │  • Sort dropdown                                   │ │ │
│  │  │  • Filter button (mobile)                          │ │ │
│  │  ├─────────────────────────────────────────────────────┤ │ │
│  │  │  Content Layout:                                   │ │ │
│  │  │  ┌──────────┐  ┌─────────────────────────────┐   │ │ │
│  │  │  │ Filters  │  │   Products Display          │   │ │ │
│  │  │  │ Sidebar  │  │   • Product Cards           │   │ │ │
│  │  │  │          │  │   • Highlighted Keywords    │   │ │ │
│  │  │  │ • Brand  │  │   • Add to Cart Buttons     │   │ │ │
│  │  │  │ • Price  │  │   • Badges & Ratings        │   │ │ │
│  │  │  │ • Rating │  │                             │   │ │ │
│  │  │  │ • Stock  │  │   Pagination:               │   │ │ │
│  │  │  │          │  │   [< 1 2 3 ... 10 >]        │   │ │ │
│  │  │  └──────────┘  └─────────────────────────────┘   │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                     Service Layer                               │
├─────────────────────────────────────────────────────────────────┤
│  searchService.ts                                               │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  • searchProducts()      - Main search function          │ │
│  │  • sortProducts()        - Sort results                  │ │
│  │  • fuzzyMatch()          - Relevance scoring             │ │
│  │  • getSpellSuggestion()  - Spell check                   │ │
│  │  • saveTrendingSearch()  - Analytics tracking            │ │
│  │  • getRecentSearches()   - History management            │ │
│  │  • getTrendingSearches() - Trending terms                │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                 │
├─────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ products.json  │  │ localStorage │  │ Flask Backend    │   │
│  │                │  │              │  │                  │   │
│  │ • Product data │  │ • Recent     │  │ • Analytics API  │   │
│  │ • Categories   │  │ • Trending   │  │ • Search logs    │   │
│  │ • Brands       │  │ • Analytics  │  │                  │   │
│  └────────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Search Flow Diagram

```
User Input
    ↓
[Debounce 300ms]
    ↓
Search Service
    ↓
    ├─→ Load Products (products.json)
    ↓
    ├─→ Calculate Relevance Scores
    │   ├─→ Name Match (weight: 3x)
    │   ├─→ Brand Match (weight: 2x)
    │   ├─→ Category Match (weight: 1.5x)
    │   ├─→ SKU Match (weight: 2.5x)
    │   └─→ Description Match (weight: 0.5x)
    ↓
    ├─→ Filter Results (score > 10)
    ↓
    ├─→ Apply Filters
    │   ├─→ Category
    │   ├─→ Brand
    │   ├─→ Price Range
    │   ├─→ Rating
    │   └─→ Stock Status
    ↓
    ├─→ Sort Results
    │   ├─→ Relevance
    │   ├─→ Price (Low/High)
    │   ├─→ Name (A-Z)
    │   ├─→ Rating
    │   └─→ Newest
    ↓
    ├─→ Check Spelling
    │   ├─→ Common corrections
    │   └─→ Levenshtein distance
    ↓
    ├─→ Track Analytics
    │   ├─→ Save to localStorage
    │   └─→ Send to backend
    ↓
Display Results
    ↓
    ├─→ Paginate (24 per page)
    ├─→ Highlight Keywords
    └─→ Render Product Cards
```

## 🎯 Feature Map

```
┌──────────────────────────────────────────────────────────┐
│                   SEARCH FEATURES                        │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  INPUT                      OUTPUT                       │
│  ┌────────────────┐        ┌────────────────────────┐   │
│  │ Text Input     │───────→│ Autocomplete Results   │   │
│  │ Voice Input    │───────→│ Search Results Page    │   │
│  │ Recent Click   │───────→│ Filtered Products      │   │
│  │ Trending Click │───────→│ Sorted Display         │   │
│  └────────────────┘        └────────────────────────┘   │
│                                                          │
│  PROCESSING                                              │
│  ┌──────────────────────────────────────────────────┐   │
│  │ • Fuzzy Matching                                 │   │
│  │ • Spell Checking (Levenshtein)                   │   │
│  │ • Multi-field Search (name, brand, category...)  │   │
│  │ • Relevance Scoring                              │   │
│  │ • Real-time Updates (300ms debounce)             │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  INTELLIGENCE                                            │
│  ┌──────────────────────────────────────────────────┐   │
│  │ • Recent Searches (last 5)                       │   │
│  │ • Trending Searches (top 8)                      │   │
│  │ • "Did you mean..." suggestions                  │   │
│  │ • Analytics Tracking                             │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

## 🎨 User Interaction Flow

```
┌─────────────────────────────────────────────────────────┐
│                    USER JOURNEY                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. LANDING                                             │
│     User arrives → Sees search bar → Clicks/Focuses    │
│                         ↓                               │
│  2. INPUT                                               │
│     Types query OR uses voice OR clicks suggestion      │
│                         ↓                               │
│  3. SUGGESTIONS                                         │
│     Sees autocomplete → Recent searches → Trending      │
│                         ↓                               │
│  4. RESULTS                                             │
│     Views products → Applies filters → Changes sort     │
│                         ↓                               │
│  5. ACTION                                              │
│     Clicks product OR adds to cart OR refines search    │
│                         ↓                               │
│  6. CONVERSION                                          │
│     Views product details → Makes purchase decision     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 📱 Responsive Breakpoints

```
┌─────────────────────────────────────────────────────────┐
│  DESKTOP (> 1024px)                                     │
│  ┌───────────────────────────────────────────────────┐ │
│  │ [Search Bar - Full Width]                         │ │
│  │ ┌────────────┐  ┌──────────────────────────────┐ │ │
│  │ │  Filters   │  │     Products Grid (4 cols)   │ │ │
│  │ │  Sidebar   │  │                              │ │ │
│  │ │  (280px)   │  │     [Product Cards...]       │ │ │
│  │ └────────────┘  └──────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  TABLET (768px - 1024px)                                │
│  ┌───────────────────────────────────────────────────┐ │
│  │ [Search Bar]                                      │ │
│  │ [☰ Filters Button]  [Sort] [Grid/List]           │ │
│  │                                                   │ │
│  │ ┌──────────────────────────────────────────────┐ │ │
│  │ │    Products Grid (2-3 cols)                  │ │ │
│  │ │                                              │ │ │
│  │ │    [Product Cards...]                        │ │ │
│  │ └──────────────────────────────────────────────┘ │ │
│  │                                                   │ │
│  │ [Filters Drawer - slides in from left]           │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  MOBILE (< 768px)                                       │
│  ┌───────────────────────────────────────────────────┐ │
│  │ [Search Bar - Stacked]                            │ │
│  │ [🔍 Input]                                        │ │
│  │ [Search Button - Full Width]                      │ │
│  │                                                   │ │
│  │ [☰ Filters]  [Sort ▼]                            │ │
│  │                                                   │ │
│  │ ┌───────────────────────────────────────────────┐│ │
│  │ │  Products (1-2 cols)                          ││ │
│  │ │                                               ││ │
│  │ │  [Product Card - Full Width]                  ││ │
│  │ │  [Product Card - Full Width]                  ││ │
│  │ └───────────────────────────────────────────────┘│ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 🔐 Data & Security

```
┌─────────────────────────────────────────────────────────┐
│               DATA STORAGE & PRIVACY                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  CLIENT-SIDE (localStorage)                             │
│  • Recent searches (last 5)                             │
│  • Trending analytics (frequency counts)                │
│  • User preferences                                     │
│                                                         │
│  SERVER-SIDE (Flask)                                    │
│  • Search analytics log                                 │
│  • Query timestamps                                     │
│  • No personal data stored                              │
│                                                         │
│  SECURITY                                               │
│  • No authentication required                           │
│  • CORS configured                                      │
│  • XSS prevention (React escaping)                      │
│  • Input sanitization                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 📊 Performance Metrics

```
┌─────────────────────────────────────────────────────────┐
│               PERFORMANCE TARGETS                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Initial Load:     < 2s                                 │
│  Search Response:  < 300ms (debounced)                  │
│  Filter Apply:     < 100ms                              │
│  Sort Change:      < 100ms                              │
│  Page Change:      < 50ms                               │
│                                                         │
│  Bundle Sizes:                                          │
│  • JS:  ~50KB (gzipped)                                 │
│  • CSS: ~15KB (minified)                                │
│                                                         │
│  Lighthouse Scores (Target):                            │
│  • Performance:    > 90                                 │
│  • Accessibility:  100                                  │
│  • Best Practices: > 90                                 │
│  • SEO:            > 90                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Key Algorithms

### Fuzzy Matching Score Calculation
```
Score = (Name Match × 3) + 
        (Brand Match × 2) + 
        (Category Match × 1.5) + 
        (SKU Match × 2.5) + 
        (Description Match × 0.5)

Boosters:
• In Stock: score × 1.1
• High Rating: score × (1 + rating/10)

Threshold: score > 10 to display
```

### Levenshtein Distance (Spell Check)
```
For each word in query:
  For each word in product data:
    Calculate edit distance
    If distance ≤ 2:
      Suggest correction
```

### Trending Calculation
```
frequency[query] += 1
trending = top 8 by frequency
Update localStorage
```

---

This system overview provides a visual understanding of how all components work together to create a comprehensive search experience.
