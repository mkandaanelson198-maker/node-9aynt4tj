/**
 * Modern Pharmacy Navbar JavaScript
 * Handles all navbar functionality including search, mobile menu, dropdowns, and cart
 */

class ModernNavbar {
  constructor() {
    this.searchInput = document.getElementById('searchInput');
    this.searchDropdown = document.getElementById('searchDropdown');
    this.searchResults = document.getElementById('searchResults');
    this.resultsCount = document.getElementById('resultsCount');
    this.closeSearch = document.getElementById('closeSearch');
    this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
    this.mobileNav = document.getElementById('mobileNav');
    this.mobileNavClose = document.getElementById('mobileNavClose');
    this.mobileOverlay = document.getElementById('mobileOverlay');
    this.cartCount = document.getElementById('cartCount');
    
    this.searchTimeout = null;
    this.isSearching = false;
    this.cart = this.getCartFromStorage();
    
    this.init();
  }

  init() {
    this.setupSearch();
    this.setupMobileMenu();
    this.setupDropdowns();
    this.setupCartFunctionality();
    this.setupAccessibility();
    this.updateCartCount();
  }

  // Comprehensive Product Database (In real implementation, this would come from API)
  products = [
    // Pain Relief & Fever
    {
      id: 1,
      name: "Paracetamol 500mg Tablets",
      category: "pain-relief",
      subcategory: "fever-reducer",
      price: 120.00,
      originalPrice: null,
      image: "Photos/Pain Relief/Panadol Advance 500mg Tablets 20_s.JPG",
      description: "Effective pain relief and fever reducer for adults and children. Fast-acting formula for headaches, muscle pain, and cold symptoms.",
      badge: "Popular",
      rating: 4.6,
      inStock: true,
      brand: "Panadol",
      tags: ["headache", "fever", "pain", "tablets"]
    },
    {
      id: 2,
      name: "Ibuprofen 400mg Tablets",
      category: "pain-relief",
      subcategory: "anti-inflammatory",
      price: 180.00,
      originalPrice: 220.00,
      image: "Photos/Pain Relief/Ibrufen 400mg.jpg",
      description: "Anti-inflammatory pain relief tablets for muscle and joint pain, sprains, and dental pain.",
      badge: "Sale",
      rating: 4.3,
      inStock: true,
      brand: "Advil",
      tags: ["inflammation", "joint-pain", "muscle-pain", "dental"]
    },
    {
      id: 3,
      name: "Aspirin 300mg Tablets",
      category: "pain-relief",
      subcategory: "blood-thinner",
      price: 95.00,
      originalPrice: null,
      image: null,
      description: "Low-dose aspirin for pain relief and cardiovascular protection.",
      badge: null,
      rating: 4.2,
      inStock: true,
      brand: "Bayer",
      tags: ["heart-health", "blood-thinner", "pain"]
    },

    // Supplements & Vitamins
    {
      id: 4,
      name: "Vitamin C 1000mg",
      category: "supplements",
      subcategory: "vitamins",
      price: 650.00,
      originalPrice: null,
      image: "Photos/Supplements/Vitamin C Gummies Lemon 30_s.webp",
      description: "High strength vitamin C tablets for immune system support and antioxidant protection.",
      badge: "Best Seller",
      rating: 4.7,
      inStock: true,
      brand: "Nature's Way",
      tags: ["immunity", "antioxidant", "cold-prevention", "vitamin-c"]
    },
    {
      id: 5,
      name: "Multivitamin Complex",
      category: "supplements",
      subcategory: "multivitamin",
      price: 800.00,
      originalPrice: 950.00,
      image: "Photos/Supplements/Multivitamin.jpg",
      description: "Complete daily multivitamin for overall health and wellness with 23 essential nutrients.",
      badge: "Sale",
      rating: 4.5,
      inStock: true,
      brand: "Centrum",
      tags: ["daily-health", "energy", "wellness", "nutrients"]
    },
    {
      id: 6,
      name: "Omega-3 Fish Oil Capsules",
      category: "supplements",
      subcategory: "heart-health",
      price: 1200.00,
      originalPrice: null,
      image: null,
      description: "Premium omega-3 fish oil for heart, brain, and joint health.",
      badge: "Premium",
      rating: 4.6,
      inStock: true,
      brand: "Nordic Naturals",
      tags: ["heart-health", "brain-health", "omega-3", "dha-epa"]
    },
    {
      id: 7,
      name: "Calcium + Vitamin D3",
      category: "supplements",
      subcategory: "bone-health",
      price: 850.00,
      originalPrice: null,
      image: null,
      description: "Essential calcium and vitamin D3 for strong bones and teeth.",
      badge: null,
      rating: 4.4,
      inStock: true,
      brand: "Citracal",
      tags: ["bone-health", "calcium", "vitamin-d", "osteoporosis"]
    },

    // Skincare & Beauty
    {
      id: 8,
      name: "Cetaphil Gentle Cleanser 200ml",
      category: "skincare",
      subcategory: "cleansers",
      price: 1200.00,
      originalPrice: null,
      image: "Photos/Skincare/Cetaphil Cleanser.jpg",
      description: "Gentle daily cleanser suitable for all skin types including sensitive skin.",
      badge: null,
      rating: 4.5,
      inStock: true,
      brand: "Cetaphil",
      tags: ["sensitive-skin", "daily-cleanser", "gentle", "face-wash"]
    },
    {
      id: 9,
      name: "Neutrogena Hydrating Face Moisturizer",
      category: "skincare",
      subcategory: "moisturizers",
      price: 950.00,
      originalPrice: 1100.00,
      image: null,
      description: "24-hour hydrating moisturizer with hyaluronic acid for all skin types.",
      badge: "Sale",
      rating: 4.3,
      inStock: true,
      brand: "Neutrogena",
      tags: ["moisturizer", "hyaluronic-acid", "hydration", "face-cream"]
    },
    {
      id: 10,
      name: "Sunscreen SPF 50+",
      category: "skincare",
      subcategory: "sun-protection",
      price: 750.00,
      originalPrice: null,
      image: null,
      description: "Broad spectrum UVA/UVB protection with water-resistant formula.",
      badge: "Essential",
      rating: 4.4,
      inStock: true,
      brand: "La Roche-Posay",
      tags: ["sunscreen", "uv-protection", "spf-50", "water-resistant"]
    },

    // Gastrointestinal & Digestion
    {
      id: 11,
      name: "Omeprazole 20mg Capsules",
      category: "gastrointestinal",
      subcategory: "acid-reflux",
      price: 420.00,
      originalPrice: null,
      image: null,
      description: "Proton pump inhibitor for treating acid reflux and stomach ulcers.",
      badge: "Prescription Required",
      rating: 4.2,
      inStock: true,
      brand: "Generic",
      tags: ["acid-reflux", "stomach-ulcer", "heartburn", "ppi"]
    },
    {
      id: 12,
      name: "Probiotics 10 Billion CFU",
      category: "gastrointestinal",
      subcategory: "digestive-health",
      price: 1800.00,
      originalPrice: null,
      image: null,
      description: "Advanced probiotic formula for digestive and immune health.",
      badge: "Premium",
      rating: 4.6,
      inStock: true,
      brand: "Garden of Life",
      tags: ["probiotics", "digestive-health", "immune-support", "gut-health"]
    },

    // Allergies & Respiratory
    {
      id: 13,
      name: "Loratadine 10mg Tablets",
      category: "allergies",
      subcategory: "antihistamine",
      price: 320.00,
      originalPrice: null,
      image: null,
      description: "Non-drowsy antihistamine for hay fever and allergy relief.",
      badge: null,
      rating: 4.4,
      inStock: true,
      brand: "Claritin",
      tags: ["allergies", "hay-fever", "non-drowsy", "antihistamine"]
    },
    {
      id: 14,
      name: "Cough Syrup with Honey",
      category: "respiratory",
      subcategory: "cough-cold",
      price: 450.00,
      originalPrice: null,
      image: "Photos/Cold and Flu/Cough Syrup.jpg",
      description: "Natural honey-based cough syrup for dry and productive coughs.",
      badge: "Natural",
      rating: 4.1,
      inStock: true,
      brand: "Robitussin",
      tags: ["cough", "honey", "natural", "throat-soothing"]
    },

    // Antibiotics & Prescription
    {
      id: 15,
      name: "Amoxicillin 500mg Capsules",
      category: "antibiotics",
      subcategory: "bacterial-infection",
      price: 450.00,
      originalPrice: null,
      image: null,
      description: "Broad-spectrum antibiotic for bacterial infections.",
      badge: "Prescription Required",
      rating: 4.1,
      inStock: true,
      brand: "Generic",
      tags: ["antibiotic", "bacterial-infection", "prescription"]
    },

    // Personal Care & Hygiene
    {
      id: 16,
      name: "Hand Sanitizer 500ml",
      category: "hygiene",
      subcategory: "hand-care",
      price: 350.00,
      originalPrice: null,
      image: null,
      description: "70% alcohol-based hand sanitizer for effective germ protection.",
      badge: "Essential",
      rating: 4.3,
      inStock: true,
      brand: "Purell",
      tags: ["hand-sanitizer", "alcohol", "germ-protection", "hygiene"]
    },
    {
      id: 17,
      name: "Antibacterial Soap",
      category: "hygiene",
      subcategory: "soaps",
      price: 180.00,
      originalPrice: null,
      image: null,
      description: "Gentle antibacterial soap for hands and body.",
      badge: null,
      rating: 4.0,
      inStock: true,
      brand: "Dettol",
      tags: ["antibacterial", "soap", "hygiene", "protection"]
    },

    // Medical Devices & Equipment
    {
      id: 18,
      name: "Digital Thermometer",
      category: "medical-devices",
      subcategory: "thermometers",
      price: 1500.00,
      originalPrice: null,
      image: null,
      description: "Fast and accurate digital thermometer with fever alarm.",
      badge: null,
      rating: 4.6,
      inStock: true,
      brand: "Omron",
      tags: ["thermometer", "fever", "temperature", "digital"]
    },
    {
      id: 19,
      name: "Blood Pressure Monitor",
      category: "medical-devices",
      subcategory: "monitors",
      price: 3500.00,
      originalPrice: 4000.00,
      image: null,
      description: "Automatic upper arm blood pressure monitor with memory.",
      badge: "Sale",
      rating: 4.5,
      inStock: true,
      brand: "Omron",
      tags: ["blood-pressure", "monitor", "hypertension", "automatic"]
    },
    {
      id: 20,
      name: "Glucose Test Strips",
      category: "medical-devices",
      subcategory: "diabetes-care",
      price: 2200.00,
      originalPrice: null,
      image: null,
      description: "Accurate glucose test strips for diabetes monitoring.",
      badge: "Essential",
      rating: 4.3,
      inStock: true,
      brand: "Accu-Chek",
      tags: ["diabetes", "glucose", "test-strips", "blood-sugar"]
    },

    // Baby Care
    {
      id: 21,
      name: "Baby Diapers Size M",
      category: "babycare",
      subcategory: "diapers",
      price: 1200.00,
      originalPrice: null,
      image: null,
      description: "Soft and absorbent baby diapers with wetness indicator.",
      badge: "Popular",
      rating: 4.4,
      inStock: true,
      brand: "Pampers",
      tags: ["baby", "diapers", "absorbent", "comfort"]
    },
    {
      id: 22,
      name: "Baby Lotion 200ml",
      category: "babycare",
      subcategory: "skincare",
      price: 650.00,
      originalPrice: null,
      image: null,
      description: "Gentle and hypoallergenic baby lotion for sensitive skin.",
      badge: null,
      rating: 4.5,
      inStock: true,
      brand: "Johnson's",
      tags: ["baby-lotion", "sensitive-skin", "hypoallergenic", "moisturizer"]
    },

    // Women's Health
    {
      id: 23,
      name: "Prenatal Vitamins",
      category: "women-health",
      subcategory: "pregnancy",
      price: 1800.00,
      originalPrice: null,
      image: null,
      description: "Complete prenatal vitamin with folic acid and iron.",
      badge: "Essential",
      rating: 4.7,
      inStock: true,
      brand: "Nature Made",
      tags: ["pregnancy", "prenatal", "folic-acid", "iron"]
    },
    {
      id: 24,
      name: "Sanitary Pads Regular",
      category: "women-health",
      subcategory: "menstrual-care",
      price: 450.00,
      originalPrice: null,
      image: null,
      description: "Ultra-soft sanitary pads with wings for maximum comfort.",
      badge: null,
      rating: 4.2,
      inStock: true,
      brand: "Always",
      tags: ["sanitary-pads", "menstrual", "comfort", "protection"]
    },

    // Men's Health
    {
      id: 25,
      name: "Men's Multivitamin 50+",
      category: "men-health",
      subcategory: "vitamins",
      price: 1500.00,
      originalPrice: null,
      image: null,
      description: "Specially formulated multivitamin for men over 50.",
      badge: "Age-Specific",
      rating: 4.3,
      inStock: true,
      brand: "One A Day",
      tags: ["men-health", "50-plus", "multivitamin", "energy"]
    }
  ];

  // Search Functionality
  setupSearch() {
    if (!this.searchInput) return;

    this.searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();
      
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout);
      }
      
      this.searchTimeout = setTimeout(() => {
        if (query.length >= 2) {
          this.performSearch(query);
        } else {
          this.hideSearchResults();
        }
      }, 300);
    });

    this.searchInput.addEventListener('focus', () => {
      const query = this.searchInput.value.trim();
      if (query.length >= 2) {
        this.showSearchResults();
      }
    });

    if (this.closeSearch) {
      this.closeSearch.addEventListener('click', () => {
        this.hideSearchResults();
        this.searchInput.value = '';
        this.searchInput.blur();
      });
    }

    // Close search when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        this.hideSearchResults();
      }
    });

    // Handle keyboard navigation
    this.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hideSearchResults();
        this.searchInput.blur();
      }
    });
  }

  performSearch(query) {
    this.isSearching = true;
    
    // Enhanced search with multiple criteria and scoring
    const filteredProducts = this.products.filter(product => {
      const queryLower = query.toLowerCase();
      
      // Search in multiple fields with different weights
      const nameMatch = product.name.toLowerCase().includes(queryLower);
      const categoryMatch = product.category.toLowerCase().includes(queryLower);
      const subcategoryMatch = product.subcategory && product.subcategory.toLowerCase().includes(queryLower);
      const descriptionMatch = product.description.toLowerCase().includes(queryLower);
      const brandMatch = product.brand && product.brand.toLowerCase().includes(queryLower);
      const tagsMatch = product.tags && product.tags.some(tag => tag.toLowerCase().includes(queryLower));
      
      return nameMatch || categoryMatch || subcategoryMatch || descriptionMatch || brandMatch || tagsMatch;
    })
    .map(product => {
      // Calculate relevance score for sorting
      const queryLower = query.toLowerCase();
      let score = 0;
      
      if (product.name.toLowerCase().includes(queryLower)) score += 10;
      if (product.name.toLowerCase().startsWith(queryLower)) score += 5;
      if (product.category.toLowerCase().includes(queryLower)) score += 8;
      if (product.subcategory && product.subcategory.toLowerCase().includes(queryLower)) score += 6;
      if (product.brand && product.brand.toLowerCase().includes(queryLower)) score += 7;
      if (product.tags && product.tags.some(tag => tag.toLowerCase().includes(queryLower))) score += 4;
      if (product.description.toLowerCase().includes(queryLower)) score += 2;
      if (product.badge) score += 1; // Boost products with badges
      if (product.rating >= 4.5) score += 1; // Boost highly rated products
      
      return { ...product, relevanceScore: score };
    })
    .sort((a, b) => {
      // Sort by relevance score first, then by rating, then by popularity
      if (b.relevanceScore !== a.relevanceScore) {
        return b.relevanceScore - a.relevanceScore;
      }
      if (b.rating !== a.rating) {
        return b.rating - a.rating;
      }
      // Prioritize in-stock items
      if (a.inStock !== b.inStock) {
        return b.inStock - a.inStock;
      }
      return 0;
    })
    .slice(0, 8); // Limit to 8 results

    this.displaySearchResults(filteredProducts, query);
    this.showSearchResults();
    this.isSearching = false;
  }

  displaySearchResults(products, query) {
    if (!this.searchResults || !this.resultsCount) return;

    this.resultsCount.textContent = products.length;

    if (products.length === 0) {
      // Dynamic suggestions based on popular categories
      const popularSuggestions = this.getPopularSearchSuggestions();
      
      this.searchResults.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">
            <i class="fas fa-search"></i>
          </div>
          <p class="no-results-text">No products found for "${query}"</p>
          <p class="no-results-suggestion">Popular searches:</p>
          <div class="search-suggestions">
            ${popularSuggestions.map(suggestion => 
              `<span class="suggestion-tag" onclick="document.getElementById('searchInput').value='${suggestion}'; window.modernNavbar.performSearch('${suggestion}')">${suggestion}</span>`
            ).join('')}
          </div>
        </div>
      `;
      return;
    }

    const resultsHTML = products.map(product => this.createProductSearchItem(product)).join('');
    this.searchResults.innerHTML = resultsHTML;

    // Add click handlers for search results
    this.searchResults.querySelectorAll('.search-product-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const productId = parseInt(item.dataset.productId);
        const product = this.products.find(p => p.id === productId);
        if (product) {
          this.handleProductSelect(product);
        }
      });

      // Add to cart button handler
      const addToCartBtn = item.querySelector('.add-to-cart-btn');
      if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const productId = parseInt(item.dataset.productId);
          const product = this.products.find(p => p.id === productId);
          if (product) {
            this.addToCart(product);
          }
        });
      }
    });
  }

  createProductSearchItem(product) {
    const categoryColors = {
      'pain-relief': 'bg-red-100 text-red-700',
      'supplements': 'bg-green-100 text-green-700',
      'skincare': 'bg-purple-100 text-purple-700',
      'gastrointestinal': 'bg-blue-100 text-blue-700',
      'allergies': 'bg-orange-100 text-orange-700',
      'antibiotics': 'bg-yellow-100 text-yellow-700',
      'hygiene': 'bg-teal-100 text-teal-700',
      'medical-devices': 'bg-gray-100 text-gray-700'
    };

    const categoryColor = categoryColors[product.category] || 'bg-gray-100 text-gray-700';
    const discountPercentage = product.originalPrice ? 
      Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return `
      <div class="search-product-item" data-product-id="${product.id}" role="button" tabindex="0">
        <div class="product-image">
          ${product.image ? 
            `<img src="${product.image}" alt="${product.name}" loading="lazy" />` :
            `<div class="placeholder-image"><i class="fas fa-pills"></i></div>`
          }
          ${!product.inStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
        </div>
        
        <div class="product-details">
          <div class="product-header">
            <h4 class="product-name">${product.name}</h4>
            <div class="product-badges">
              <span class="category-badge ${categoryColor}">${this.formatCategory(product.category)}</span>
              ${product.badge ? `<span class="special-badge ${this.getBadgeClass(product.badge)}">${product.badge}</span>` : ''}
            </div>
          </div>
          
          <p class="product-description">${product.description}</p>
          
          <div class="product-footer">
            <div class="pricing">
              <span class="current-price">KES ${product.price.toFixed(0)}</span>
              ${product.originalPrice ? 
                `<span class="original-price">KES ${product.originalPrice.toFixed(0)}</span>
                 <span class="discount-badge">${discountPercentage}% OFF</span>` : ''
              }
            </div>
            
            <div class="product-meta">
              <div class="rating">
                <span class="rating-stars">${this.generateStars(product.rating)}</span>
                <span class="rating-value">${product.rating}</span>
              </div>
              ${product.inStock ? 
                `<span class="stock-status in-stock"><i class="fas fa-check-circle"></i> In Stock</span>` :
                `<span class="stock-status out-of-stock"><i class="fas fa-times-circle"></i> Out of Stock</span>`
              }
            </div>
          </div>
        </div>
        
        <div class="product-actions">
          ${product.inStock ? 
            `<button class="add-to-cart-btn" title="Add to Cart">
               <i class="fas fa-shopping-bag"></i>
             </button>` :
            `<button class="notify-btn" title="Notify When Available">
               <i class="fas fa-bell"></i>
             </button>`
          }
        </div>
      </div>
    `;
  }

  formatCategory(category) {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }

  getBadgeClass(badge) {
    const badgeClasses = {
      'Popular': 'badge-popular',
      'Sale': 'badge-sale',
      'Best Seller': 'badge-bestseller',
      'Prescription Required': 'badge-prescription',
      'Essential': 'badge-essential'
    };
    return badgeClasses[badge] || 'badge-default';
  }

  generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
      stars += '★';
    }
    if (halfStar) {
      stars += '☆';
    }
    
    return stars;
  }

  showSearchResults() {
    if (this.searchDropdown) {
      this.searchDropdown.style.display = 'block';
      this.searchDropdown.classList.add('fade-in');
    }
  }

  hideSearchResults() {
    if (this.searchDropdown) {
      this.searchDropdown.style.display = 'none';
      this.searchDropdown.classList.remove('fade-in');
    }
  }

  handleProductSelect(product) {
    console.log('Product selected:', product);
    // Navigate to product page or show product details
    // In a real implementation, this would navigate to the product detail page
    window.location.href = `product.html?id=${product.id}`;
  }

  // Mobile Menu Functionality
  setupMobileMenu() {
    if (this.mobileMenuToggle) {
      this.mobileMenuToggle.addEventListener('click', () => {
        this.toggleMobileMenu();
      });
    }

    if (this.mobileNavClose) {
      this.mobileNavClose.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    }

    if (this.mobileOverlay) {
      this.mobileOverlay.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    }

    // Setup mobile submenu toggles
    document.querySelectorAll('.mobile-menu-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        const target = toggle.getAttribute('data-target');
        const submenu = document.getElementById(target);
        if (submenu) {
          submenu.classList.toggle('active');
          const icon = toggle.querySelector('i');
          if (icon) {
            icon.style.transform = submenu.classList.contains('active') ? 
              'rotate(90deg)' : 'rotate(0deg)';
          }
        }
      });
    });

    // Handle escape key for mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mobileNav && this.mobileNav.classList.contains('active')) {
        this.closeMobileMenu();
      }
    });
  }

  toggleMobileMenu() {
    if (this.mobileNav && this.mobileOverlay) {
      const isActive = this.mobileNav.classList.contains('active');
      
      if (isActive) {
        this.closeMobileMenu();
      } else {
        this.openMobileMenu();
      }
    }
  }

  openMobileMenu() {
    if (this.mobileNav && this.mobileOverlay) {
      this.mobileNav.classList.add('active');
      this.mobileOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Animate hamburger to X
      const lines = this.mobileMenuToggle.querySelectorAll('.hamburger-line');
      if (lines.length === 3) {
        lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      }
    }
  }

  closeMobileMenu() {
    if (this.mobileNav && this.mobileOverlay) {
      this.mobileNav.classList.remove('active');
      this.mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Reset hamburger animation
      const lines = this.mobileMenuToggle.querySelectorAll('.hamburger-line');
      if (lines.length === 3) {
        lines[0].style.transform = '';
        lines[1].style.opacity = '';
        lines[2].style.transform = '';
      }
    }
  }

  // Dropdown Functionality
  setupDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      const menu = dropdown.querySelector('.dropdown-menu');
      
      if (toggle && menu) {
        // Mouse events
        dropdown.addEventListener('mouseenter', () => {
          menu.classList.add('slide-down');
          toggle.setAttribute('aria-expanded', 'true');
        });
        
        dropdown.addEventListener('mouseleave', () => {
          menu.classList.remove('slide-down');
          toggle.setAttribute('aria-expanded', 'false');
        });
        
        // Keyboard events
        toggle.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isExpanded);
            menu.classList.toggle('slide-down');
          }
          
          if (e.key === 'Escape') {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('slide-down');
            toggle.focus();
          }
        });
      }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        dropdowns.forEach(dropdown => {
          const toggle = dropdown.querySelector('.dropdown-toggle');
          const menu = dropdown.querySelector('.dropdown-menu');
          if (toggle && menu) {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('slide-down');
          }
        });
      }
    });
  }

  // Cart Functionality
  setupCartFunctionality() {
    this.updateCartCount();
    
    // Listen for cart updates from other parts of the application
    window.addEventListener('cartUpdated', () => {
      this.cart = this.getCartFromStorage();
      this.updateCartCount();
    });
  }

  addToCart(product, quantity = 1) {
    const existingItem = this.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
        category: product.category
      });
    }
    
    this.saveCartToStorage();
    this.updateCartCount();
    this.showCartNotification(product, quantity);
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('cartUpdated', { 
      detail: { product, quantity, cart: this.cart } 
    }));
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCartToStorage();
    this.updateCartCount();
    
    window.dispatchEvent(new CustomEvent('cartUpdated', { 
      detail: { cart: this.cart } 
    }));
  }

  updateCartQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.saveCartToStorage();
        this.updateCartCount();
      }
    }
  }

  updateCartCount() {
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (this.cartCount) {
      this.cartCount.textContent = totalItems;
      this.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
  }

  showCartNotification(product, quantity) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="cart-notification-content">
        <i class="fas fa-check-circle"></i>
        <div class="cart-notification-text">
          <strong>${product.name}</strong> added to cart
          <br><small>Quantity: ${quantity}</small>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  getCartFromStorage() {
    try {
      const cart = localStorage.getItem('pharmacy_cart');
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      return [];
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem('pharmacy_cart', JSON.stringify(this.cart));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Accessibility Setup
  setupAccessibility() {
    // Add ARIA labels and keyboard navigation support
    const focusableElements = document.querySelectorAll(
      'a, button, [tabindex]:not([tabindex="-1"]), input, select, textarea'
    );
    
    // Improve focus visibility
    focusableElements.forEach(element => {
      element.addEventListener('focus', (e) => {
        e.target.setAttribute('data-user-focus', 'true');
      });
      
      element.addEventListener('blur', (e) => {
        e.target.removeAttribute('data-user-focus');
      });
    });

    // Skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      const mainContent = document.getElementById('main-content') || document.querySelector('main');
      if (mainContent) {
        mainContent.focus();
        mainContent.scrollIntoView();
      }
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  // Utility Methods
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Public API Methods
  getProducts() {
    return this.products;
  }

  getPopularSearchSuggestions() {
    // Get popular search terms based on product data
    const suggestions = [
      "Paracetamol", "Vitamins", "Hand Sanitizer", "Thermometer", 
      "Supplements", "Skincare", "Pain Relief", "Antibiotics",
      "Baby Care", "Multivitamin", "Cough Syrup", "Blood Pressure"
    ];
    return suggestions.slice(0, 8);
  }

  searchProducts(query) {
    return this.products.filter(product => {
      const queryLower = query.toLowerCase();
      return (
        product.name.toLowerCase().includes(queryLower) ||
        product.category.toLowerCase().includes(queryLower) ||
        product.subcategory?.toLowerCase().includes(queryLower) ||
        product.description.toLowerCase().includes(queryLower) ||
        product.brand?.toLowerCase().includes(queryLower) ||
        product.tags?.some(tag => tag.toLowerCase().includes(queryLower))
      );
    }).sort((a, b) => {
      // Sort by rating and availability
      if (a.inStock !== b.inStock) return b.inStock - a.inStock;
      if (a.rating !== b.rating) return b.rating - a.rating;
      return 0;
    });
  }

  // Category-based search
  searchByCategory(category) {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase() ||
      product.subcategory?.toLowerCase() === category.toLowerCase()
    ).sort((a, b) => b.rating - a.rating);
  }

  // Get products by price range
  getProductsByPriceRange(minPrice, maxPrice) {
    return this.products.filter(product => 
      product.price >= minPrice && product.price <= maxPrice
    ).sort((a, b) => a.price - b.price);
  }

  // Get featured/popular products
  getFeaturedProducts() {
    return this.products
      .filter(product => product.badge && ['Popular', 'Best Seller', 'Premium'].includes(product.badge))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10);
  }
}

// Initialize navbar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.modernNavbar = new ModernNavbar();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ModernNavbar;
}