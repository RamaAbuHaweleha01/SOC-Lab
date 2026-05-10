// Product Data
const products = [
    {
        id: 1,
        name: "MacBook Pro 14",
        price: 1999,
        category: "laptops",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
        rating: 4.8,
        description: "Latest M2 Pro chip, stunning display"
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        price: 999,
        category: "phones",
        image: "https://images.unsplash.com/photo-1695906324585-5d9b1aa3b7c9?w=400",
        rating: 4.9,
        description: "Titanium design, A17 Pro chip"
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 399,
        category: "audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        rating: 4.7,
        description: "Industry-leading noise cancellation"
    },
    {
        id: 4,
        name: "Dell XPS 13",
        price: 1299,
        category: "laptops",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
        rating: 4.6,
        description: "Ultra-thin, powerful performance"
    },
    {
        id: 5,
        name: "Samsung Galaxy S24",
        price: 899,
        category: "phones",
        image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400",
        rating: 4.8,
        description: "AI-powered photography"
    },
    {
        id: 6,
        name: "AirPods Pro 2",
        price: 249,
        category: "audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        rating: 4.7,
        description: "Spatial audio with dynamic head tracking"
    },
    {
        id: 7,
        name: "Wireless Mouse",
        price: 49,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1610945262588-8f5f3f67b9d5?w=400",
        rating: 4.5,
        description: "Ergonomic design, long battery life"
    },
    {
        id: 8,
        name: "USB-C Hub",
        price: 79,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83addb?w=400",
        rating: 4.6,
        description: "7-in-1 connectivity solution"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const featuredProductsEl = document.getElementById('featuredProducts');
const productsGridEl = document.getElementById('productsGrid');
const cartCountEl = document.querySelector('.cart-count');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const searchInput = document.getElementById('searchInput');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Load featured products on home page
    if (featuredProductsEl) {
        displayFeaturedProducts();
    }
    
    // Load all products on products page
    if (productsGridEl) {
        displayProducts(products);
        setupFilters();
    }
    
    // Hero slider
    initHeroSlider();
    
    // Mobile menu
    setupMobileMenu();
    
    // Category cards navigation
    setupCategoryCards();
});

// Display Featured Products (Home page)
function displayFeaturedProducts() {
    const featured = products.slice(0, 4);
    featuredProductsEl.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// Display Products (Products page)
function displayProducts(productsToShow) {
    productsGridEl.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
}

// Create Product Card HTML
function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>(${product.rating})</span>
                </div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Visual feedback
    const button = event.target.closest('.add-to-cart');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.style.background = '#10b981';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '#2563eb';
    }, 1500);
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
    });
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Mobile Menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Category Cards Navigation
function setupCategoryCards() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            window.location.href = `products.html?category=${category}`;
        });
    });
}

// Products Page Filters
function setupFilters() {
    categoryFilter.addEventListener('change', filterProducts);
    sortFilter.addEventListener('change', filterProducts);
    searchInput.addEventListener('input', filterProducts);
}

function filterProducts() {
    let filteredProducts = [...products];
    
    // Category filter
    const category = categoryFilter.value;
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Search filter
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort
    const sort = sortFilter.value;
    filteredProducts.sort((a, b) => {
        if (sort === 'price-low') {
            return a.price - b.price;
        } else if (sort === 'price-high') {
            return b.price - a.price;
        } else {
            return a.name.localeCompare(b.name);
        }
    });
    
    displayProducts(filteredProducts);
}

// Product Detail Page Functions (for product-detail.html)
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    
    if (product && productDetailContainer) {
        // Populate product detail
        document.getElementById('productName').textContent = product.name;
        document.getElementById('productPrice').textContent = `$${product.price.toLocaleString()}`;
        document.getElementById('productImage').src = product.image;
        document.getElementById('productDescription').textContent = product.description;
        // Add rating stars, etc.
    }
}
