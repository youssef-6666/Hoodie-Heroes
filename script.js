document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const cartIcon = document.querySelector('.cart-icon');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const closeCart = document.querySelector('.close-cart');
    const overlay = document.querySelector('.overlay');
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const quickViewModal = document.querySelector('.quick-view-modal');
    const closeModal = document.querySelector('.close-modal');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const colorOptions = document.querySelectorAll('.color-option');
    const sizeOptions = document.querySelectorAll('.size-option');
    const quantityInput = document.querySelector('.quantity-input');
    const minusBtn = document.querySelector('.minus');
    const plusBtn = document.querySelector('.plus');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const addToCartModal = document.querySelector('.add-to-cart-modal');
    const cartCount = document.querySelector('.cart-count');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        this.classList.toggle('active');
        
        if (this.classList.contains('active')) {
            this.children[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            this.children[1].style.opacity = '0';
            this.children[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            this.children[0].style.transform = 'none';
            this.children[1].style.opacity = '1';
            this.children[2].style.transform = 'none';
        }
    });
    
    // Cart Sidebar Toggle
    cartIcon.addEventListener('click', function(e) {
        e.preventDefault();
        cartSidebar.classList.add('open');
        overlay.classList.add('active');
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
    
    // Quick View Modal
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            quickViewModal.classList.add('open');
            overlay.classList.add('active');
            
            // Get product info from the card and update the modal
            const card = this.closest('.product-card');
            const productName = card.querySelector('h3').textContent;
            const productPrice = card.querySelector('.product-price').textContent;
            const productImage = card.querySelector('img').src;
            
            // Update modal content
            document.querySelector('.modal-product-info h2').textContent = productName;
            document.querySelector('.modal-product-price').textContent = productPrice;
            document.querySelector('.modal-product-image img').src = productImage;
        });
    });
    
    closeModal.addEventListener('click', function() {
        quickViewModal.classList.remove('open');
        overlay.classList.remove('active');
    });
    
    // Close mobile menu, cart sidebar, and modal when clicking overlay
    overlay.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        cartSidebar.classList.remove('open');
        quickViewModal.classList.remove('open');
        overlay.classList.remove('active');
        
        if (mobileMenuBtn.classList.contains('active')) {
            mobileMenuBtn.classList.remove('active');
            mobileMenuBtn.children[0].style.transform = 'none';
            mobileMenuBtn.children[1].style.opacity = '1';
            mobileMenuBtn.children[2].style.transform = 'none';
        }
    });
    
    // Product Filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Toggle active class
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            const filter = this.dataset.filter;
            
            productCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.dataset.category.includes(filter)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
    
    // Color Selection
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Size Selection
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Quantity Controls
    minusBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value);
        if (value > 1) {
            quantityInput.value = value - 1;
        }
    });
    
    plusBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value);
        quantityInput.value = value + 1;
    });
    
    // Shopping Cart Functionality
    let cartItems = [];
    
    function updateCartCount() {
        const count = cartItems.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }
    
    function updateCartUI() {
        const cartItemsContainer = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.cart-total span:last-child');
        
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Your cart is empty</p>
                    <a href="#shop" class="btn primary-btn">Shop Now</a>
                </div>
            `;
            cartTotal.textContent = '$0.00';
            return;
        }
        
        let cartHTML = '';
        let total = 0;
        
        cartItems.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                        <div class="cart-item-meta">
                            <span>Size: ${item.size}</span>
                            <span>Color: ${item.color}</span>
                        </div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-index="${index}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" data-index="${index}">+</button>
                        </div>
                    </div>
                    <button class="remove-item" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = cartHTML;
        cartTotal.textContent = `$${total.toFixed(2)}`;
        
        // Add event listeners to new cart item buttons
        document.querySelectorAll('.cart-item .minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                if (cartItems[index].quantity > 1) {
                    cartItems[index].quantity -= 1;
                    updateCartUI();
                    updateCartCount();
                }
            });
        });
        
        document.querySelectorAll('.cart-item .plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                cartItems[index].quantity += 1;
                updateCartUI();
                updateCartCount();
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                cartItems.splice(index, 1);
                updateCartUI();
                updateCartCount();
            });
        });
    }
    
    function addToCart(product) {
        // Check if the product already exists in the cart
        const existingItem = cartItems.find(item => 
            item.name === product.name && 
            item.size === product.size && 
            item.color === product.color
        );
        
        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            cartItems.push(product);
        }
        
        updateCartCount();
        updateCartUI();
        
        // Show cart sidebar
        cartSidebar.classList.add('open');
        overlay.classList.add('active');
    }
    
    // Add to Cart from Product Cards
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const name = card.querySelector('h3').textContent;
            const priceStr = card.querySelector('.product-price').textContent;
            const price = parseFloat(priceStr.replace('$', ''));
            const image = card.querySelector('img').src;
            
            const product = {
                name,
                price,
                image,
                size: 'M', // Default size
                color: 'Default', // Default color
                quantity: 1
            };
            
            addToCart(product);
        });
    });
    
    // Add to Cart from Modal
    addToCartModal.addEventListener('click', function() {
        const name = document.querySelector('.modal-product-info h2').textContent;
        const priceStr = document.querySelector('.modal-product-price').textContent;
        const price = parseFloat(priceStr.replace('$', ''));
        const image = document.querySelector('.modal-product-image img').src;
        const size = document.querySelector('.size-option.active').dataset.size;
        const color = document.querySelector('.color-option.active').dataset.color || 'Default';
        const quantity = parseInt(quantityInput.value);
        
        const product = {
            name,
            price,
            image,
            size,
            color,
            quantity
        };
        
        addToCart(product);
        quickViewModal.classList.remove('open');
    });
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                // Simulate subscription success
                emailInput.value = '';
                alert('Thanks for subscribing to our newsletter!');
            }
        });
    }
    
    // Initialize cart UI
    updateCartUI();
});