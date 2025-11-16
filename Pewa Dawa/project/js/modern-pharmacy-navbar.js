/**
 * Modern Pharmacy Navbar JavaScript
 * Handles search functionality, mobile navigation, dropdowns, and cart management
 */

class ModernPharmacyNavbar {
  constructor() {
    this.searchInput = document.getElementById('main-search-input');
    this.searchDropdown = document.getElementById('search-dropdown');
    this.searchResultsContainer = document.getElementById('search-results-container');
    this.mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    this.mobileMenu = document.getElementById('mobile-menu');
    this.cartBadge = document.getElementById('cart-count-badge');
    
    this.searchTimeout = null;
    this.cart = this.getCartFromStorage();
    
    // Sample product database - in real app, this would come from API
    this.products = [
      {
        id: 1,
        name: "Paracetamol 500mg Tablets",
        category: "Pain Relief",
        price: 120.00,
        brand: "panadol",
        image: "Photos/Pain Relief/Panadol Advance 500mg Tablets 20_s.JPG",
        inStock: true
      },
      {
        id: 2,
        name: "Vitamin C 1000mg Tablets",
        category: "Supplements",
        price: 650.00,
        brand: "berocca",
        image: "Photos/Supplements/Vitamin C Gummies Lemon 30_s.webp",
        inStock: true
      },
      {
        id: 3,
        name: "Cetaphil Gentle Cleanser 200ml",
        category: "Skincare",
        price: 1200.00,
        brand: "cetaphil",
        image: null,
        inStock: true
      },
      {
        id: 4,
        name: "Dettol Antiseptic Liquid 500ml",
        category: "Hygiene",
        price: 450.00,
        brand: "dettol",
        image: null,
        inStock: true
      },
      {
        id: 5,
        name: "Pampers Baby Dry Size 3",
        category: "Baby Care",
        price: 2200.00,
        brand: "pampers",
        image: null,
        inStock: true
      },
      {
        id: 6,
        name: "Gaviscon Double Action Tablets",
        category: "Digestive",
        price: 780.00,
        brand: "gaviscon",
        image: "Photos/Acidity and Heartburns/Gaviscon Double Action Tablets 12_s.jpg",
        inStock: true
      },
      {
        id: 7,
        name: "Ibuprofen 400mg Tablets",
        category: "Pain Relief",
        price: 180.00,
        brand: "generic",
        image: null,
        inStock: true
      },
      {
        id: 8,
        name: "Hand Sanitizer 500ml",
        category: "Hygiene",
        price: 350.00,
        brand: "generic",
        image: null,
        inStock: true
      }
    ];
    
    this.init();
  }

  init() {
    this.setupSearch();
    this.setupMobileMenu();
    this.setupDropdowns();
    this.setupCartFunctionality();
    this.updateCartBadge();
    this.setupEventListeners();
  }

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
    const filteredProducts = this.products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6); // Limit to 6 results

    this.displaySearchResults(filteredProducts, query);
    this.showSearchResults();
  }

  displaySearchResults(products, query) {
    if (!this.searchResultsContainer) return;

    if (products.length === 0) {
      this.searchResultsContainer.innerHTML = `
        <div class="search-empty">
          <div class="search-empty-icon">
            <i class="fas fa-search"></i>
          </div>
          <p>No products found for "${query}"</p>
          <div class="mt-2">
            <a href="products.html" class="text-green-600 hover:text-green-700">Browse all products</a>
          </div>
        </div>
      `;
      return;
    }

    const resultsHTML = products.map(product => this.createSearchResultItem(product)).join('');
    this.searchResultsContainer.innerHTML = resultsHTML;

    // Add click handlers for search results
    this.searchResultsContainer.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const productId = parseInt(item.dataset.productId);
        this.handleProductSelect(productId);
      });
    });
  }

  createSearchResultItem(product) {
    const imageHTML = product.image ? 
      `<img src="${product.image}" alt="${product.name}" class="search-result-image" />` :
      `<div class="search-result-image bg-gray-100 flex items-center justify-center">
         <i class="fas fa-pills text-gray-400"></i>
       </div>`;

    return `
      <div class="search-result-item" data-product-id="${product.id}">
        ${imageHTML}
        <div class="search-result-content">
          <div class="search-result-name">${product.name}</div>
          <div class="search-result-category">${product.category}</div>
        </div>
        <div class="search-result-price">KES ${product.price.toFixed(0)}</div>
      </div>
    `;
  }

  showSearchResults() {
    if (this.searchDropdown) {
      this.searchDropdown.classList.remove('hidden');
      this.searchDropdown.classList.add('show');
    }
  }

  hideSearchResults() {
    if (this.searchDropdown) {
      this.searchDropdown.classList.add('hidden');
      this.searchDropdown.classList.remove('show');
    }
  }

  handleProductSelect(productId) {
    const product = this.products.find(p => p.id === productId);
    if (product) {
      // Navigate to product page - in real app, this would be a proper route
      window.location.href = `product.html?id=${productId}`;
    }
  }

  setupMobileMenu() {
    if (!this.mobileMenuToggle || !this.mobileMenu) return;

    this.mobileMenuToggle.addEventListener('click', () => {
      this.toggleMobileMenu();
    });

    // Setup mobile dropdown triggers
    document.querySelectorAll('.mobile-dropdown-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        const dropdownId = trigger.getAttribute('data-mobile-dropdown');
        const dropdown = document.getElementById(`mobile-${dropdownId}-dropdown`);
        
        if (dropdown) {
          const isActive = trigger.classList.contains('active');
          
          // Close all other dropdowns
          document.querySelectorAll('.mobile-dropdown-trigger').forEach(t => {
            t.classList.remove('active');
          });
          document.querySelectorAll('.mobile-dropdown-content').forEach(d => {
            d.classList.remove('show');
          });
          
          // Toggle current dropdown
          if (!isActive) {
            trigger.classList.add('active');
            dropdown.classList.add('show');
          }
        }
      });
    });
  }

  toggleMobileMenu() {
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    
    if (this.mobileMenu.classList.contains('hidden')) {
      // Show mobile menu
      this.mobileMenu.classList.remove('hidden');
      this.mobileMenu.classList.add('show');
      menuIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Hide mobile menu
      this.mobileMenu.classList.add('hidden');
      this.mobileMenu.classList.remove('show');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
      
      // Restore body scroll
      document.body.style.overflow = '';
    }
  }

  setupDropdowns() {
    const dropdownTriggers = document.querySelectorAll('.nav-dropdown-trigger');
    
    dropdownTriggers.forEach(trigger => {
      const dropdownType = trigger.getAttribute('data-dropdown');
      const dropdown = document.getElementById(`${dropdownType}-dropdown`);
      
      if (dropdown) {
        trigger.addEventListener('mouseenter', () => {
          this.showDropdown(dropdown);
        });
        
        trigger.parentElement.addEventListener('mouseleave', () => {
          this.hideDropdown(dropdown);
        });
        
        // Keyboard support
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.toggleDropdown(dropdown);
          }
        });
      }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-dropdown')) {
        this.hideAllDropdowns();
      }
    });
  }

  showDropdown(dropdown) {
    dropdown.classList.remove('hidden');
    dropdown.classList.add('show');
  }

  hideDropdown(dropdown) {
    dropdown.classList.add('hidden');
    dropdown.classList.remove('show');
  }

  toggleDropdown(dropdown) {
    if (dropdown.classList.contains('hidden')) {
      this.showDropdown(dropdown);
    } else {
      this.hideDropdown(dropdown);
    }
  }

  hideAllDropdowns() {
    document.querySelectorAll('.nav-dropdown-menu').forEach(dropdown => {
      this.hideDropdown(dropdown);
    });
  }

  setupCartFunctionality() {
    this.updateCartBadge();
    
    // Listen for cart updates from other parts of the application
    window.addEventListener('cartUpdated', () => {
      this.cart = this.getCartFromStorage();
      this.updateCartBadge();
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
    this.updateCartBadge();
    this.showCartNotification(product, quantity);
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('cartUpdated', { 
      detail: { product, quantity, cart: this.cart } 
    }));
  }

  updateCartBadge() {
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (this.cartBadge) {
      if (totalItems > 0) {
        this.cartBadge.textContent = totalItems;
        this.cartBadge.classList.remove('hidden');
      } else {
        this.cartBadge.classList.add('hidden');
      }
    }
  }

  showCartNotification(product, quantity) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-white border border-green-500 border-l-4 border-l-green-500 rounded-lg shadow-xl p-4 z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <i class="fas fa-check-circle text-green-500 text-lg"></i>
        <div class="flex-1">
          <div class="font-medium text-gray-900">${product.name} added to cart</div>
          <div class="text-sm text-gray-600">Quantity: ${quantity}</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  getCartFromStorage() {
    try {
      const cart = localStorage.getItem('pewa_dawa_cart');
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      return [];
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem('pewa_dawa_cart', JSON.stringify(this.cart));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }

  setupEventListeners() {
    // Store location button
    const storeLocationBtn = document.querySelector('.store-location-btn');
    if (storeLocationBtn) {
      storeLocationBtn.addEventListener('click', () => {
        this.showLocationModal();
      });
    }

    // Prescription button
    const prescriptionBtn = document.querySelector('.prescription-btn');
    if (prescriptionBtn) {
      prescriptionBtn.addEventListener('click', () => {
        this.handlePrescriptionRequest();
      });
    }

    // Location selector
    const locationSelector = document.querySelector('.location-selector');
    if (locationSelector) {
      locationSelector.addEventListener('click', () => {
        this.showLocationModal();
      });
    }
  }

  showLocationModal() {
    // Simple alert for now - in real app, this would show a proper modal
    alert('Location services coming soon! Currently serving Nairobi area.');
  }

  handlePrescriptionRequest() {
    // Redirect to contact page or show prescription form
    window.location.href = 'contact.html?service=prescription';
  }

  // Public API methods
  getProducts() {
    return this.products;
  }

  searchProducts(query) {
    return this.products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase())
    );
  }

  getCart() {
    return this.cart;
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}

// Initialize navbar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.modernPharmacyNavbar = new ModernPharmacyNavbar();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ModernPharmacyNavbar;
}