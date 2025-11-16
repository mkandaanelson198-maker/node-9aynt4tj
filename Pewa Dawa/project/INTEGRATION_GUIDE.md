# Quick Integration Guide

## How to Add the Advanced Search to Your Website

### Option 1: Replace Existing Search in index.html

1. **Import the CSS** - Add to `<head>` section:
```html
<link rel="stylesheet" href="/src/styles/search.css">
```

2. **Add React root** - Replace existing search div (lines 407-447 in index.html):
```html
<!-- Replace the entire .search-container div with: -->
<div id="advanced-search-root"></div>
```

3. **Add initialization script** - Add before closing `</body>`:
```html
<script type="module">
  import { createRoot } from 'react-dom/client';
  import { AdvancedSearch } from './src/components/AdvancedSearch.tsx';
  
  const root = createRoot(document.getElementById('advanced-search-root'));
  root.render(<AdvancedSearch />);
</script>
```

### Option 2: Standalone Search Page

Create a new `search.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Search - Pewa Dawa</title>
  <link rel="stylesheet" href="/src/styles/search.css">
  <link rel="stylesheet" href="/src/styles/searchResults.css">
</head>
<body>
  <!-- Include your navigation here -->
  
  <main style="padding: 2rem;">
    <div id="search-root"></div>
    <div id="results-root"></div>
  </main>
  
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

Create `src/main.tsx`:

```tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { AdvancedSearch } from './components/AdvancedSearch';
import { SearchResults } from './components/SearchResults';
import './styles/search.css';
import './styles/searchResults.css';

// Render search bar
const searchRoot = document.getElementById('search-root');
if (searchRoot) {
  createRoot(searchRoot).render(<AdvancedSearch />);
}

// Render search results
const resultsRoot = document.getElementById('results-root');
if (resultsRoot) {
  const urlParams = new URLSearchParams(window.location.search);
  const query = urlParams.get('search') || '';
  
  createRoot(resultsRoot).render(
    <SearchResults initialQuery={query} />
  );
}
```

### Option 3: Add to products.html

1. **Import CSS** in `<head>`:
```html
<link rel="stylesheet" href="/src/styles/search.css">
<link rel="stylesheet" href="/src/styles/searchResults.css">
```

2. **Add search bar** at the top:
```html
<div id="search-bar-root"></div>
```

3. **Replace products section** with:
```html
<div id="products-results-root"></div>
```

4. **Initialize** before `</body>`:
```html
<script type="module">
  import { createRoot } from 'react-dom/client';
  import { AdvancedSearch } from './src/components/AdvancedSearch.tsx';
  import { SearchResults } from './src/components/SearchResults.tsx';
  
  // Search bar
  const searchRoot = document.getElementById('search-bar-root');
  if (searchRoot) {
    createRoot(searchRoot).render(<AdvancedSearch />);
  }
  
  // Results
  const resultsRoot = document.getElementById('products-results-root');
  if (resultsRoot) {
    const query = new URLSearchParams(window.location.search).get('search') || '';
    createRoot(resultsRoot).render(<SearchResults initialQuery={query} />);
  }
</script>
```

## Testing the Search

### 1. Start Development Server
```powershell
npm run dev
```

### 2. Start Flask Backend
```powershell
python app.py
```

### 3. Test Search Features

#### Basic Search:
- Type "vitamin" → should show vitamin products
- Type "pain" → should show pain relief products

#### Spell Check:
- Type "paracetmol" → should suggest "paracetamol"
- Type "vitamine" → should suggest "vitamin"

#### Voice Search:
- Click microphone icon
- Say "paracetamol"
- Should search automatically

#### Filtering:
- Select a category → results filter
- Set price range → results filter
- Check "In Stock Only" → shows only available items

#### Sorting:
- Select "Price: Low to High" → sorts by price
- Select "Highest Rated" → sorts by rating

## Common Issues & Fixes

### Issue: Search not appearing
**Fix**: 
```bash
# Make sure Vite is running
npm run dev

# Check console for errors
# Press F12 in browser
```

### Issue: Products not loading
**Fix**:
```bash
# Verify products.json exists
ls products.json

# Check file is valid JSON
python -m json.tool products.json
```

### Issue: Voice search not working
**Fix**:
- Use Chrome, Edge, or Safari (Firefox not supported)
- Must be on HTTPS or localhost
- Grant microphone permissions when prompted

### Issue: Styling looks wrong
**Fix**:
```bash
# Clear browser cache
# Hard reload: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# Check CSS is imported in HTML
```

## Quick Start Commands

```powershell
# 1. Navigate to project
cd "C:\Users\AA\Downloads\New folder (2)\Pewa Dawa\project"

# 2. Install dependencies (first time only)
npm install

# 3. Start development
npm run dev

# 4. In a new terminal, start Flask
python app.py

# 5. Open browser
# http://localhost:5173
```

## Next Steps

1. ✅ Verify search works on localhost
2. ✅ Test all features (voice, filters, sorting)
3. ✅ Test on mobile devices
4. ✅ Customize colors in CSS files
5. ✅ Add your product data to products.json
6. ✅ Deploy to production

## Production Deployment

### Build for Production:
```powershell
npm run build
```

This creates optimized files in `/dist` folder.

### Deploy:
1. Upload `dist/` folder contents to your web server
2. Update paths in HTML to point to `/dist/assets/`
3. Ensure Flask backend is running on server
4. Update API endpoints if backend URL changes

## Need Help?

- Check `SEARCH_DOCUMENTATION.md` for detailed docs
- Review source code comments
- Test individual components
- Check browser console for errors

---

That's it! Your advanced search system is ready to use. 🎉
