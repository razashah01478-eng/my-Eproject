document.addEventListener('DOMContentLoaded', function() {
            // Variables
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            const loginBtn = document.getElementById('loginBtn');
            const registerBtn = document.getElementById('registerBtn');
            const logoutBtn = document.getElementById('logoutBtn');
            const userBtn = document.getElementById('userBtn');
            const closeModal = document.getElementById('closeModal');
            const closeRegisterModal = document.getElementById('closeRegisterModal');
            const showRegister = document.getElementById('showRegister');
            const showLogin = document.getElementById('showLogin');
            const loginModal = document.getElementById('loginModal');
            const registerModal = document.getElementById('registerModal');
            const reservationBtn = document.getElementById('reservationBtn');
            const heroReservationBtn = document.getElementById('heroReservationBtn');
            const closeReservation = document.getElementById('closeReservation');
            const reservationModal = document.getElementById('reservationModal');
            const cartBtn = document.getElementById('cartBtn');
            const closeCart = document.getElementById('closeCart');
            const cartSidebar = document.getElementById('cartSidebar');
            const checkoutBtn = document.getElementById('checkoutBtn');
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            const cartItems = document.querySelector('.cart-items');
            const cartTotal = document.getElementById('cartTotal');
            const cartCount = document.querySelector('.cart-count');
            const loginRequired = document.getElementById('loginRequired');
            const goToLogin = document.getElementById('goToLogin');
            const closeLoginRequired = document.getElementById('closeLoginRequired');
            
            // Check if user is logged in
            let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            updateUserUI();
            
            // Mobile Menu Toggle
            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('show');
            });
            
            // Dropdown functionality
            const dropdowns = document.querySelectorAll('.dropdown');
            dropdowns.forEach(dropdown => {
                dropdown.addEventListener('click', function(e) {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        this.querySelector('.dropdown-content').classList.toggle('show');
                    }
                });
            });
            
            // Login Modal
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.style.display = 'flex';
            });
            
            // Register Modal
            registerBtn.addEventListener('click', function(e) {
                e.preventDefault();
                registerModal.style.display = 'flex';
            });
            
            // Show Register from Login
            showRegister.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.style.display = 'none';
                registerModal.style.display = 'flex';
            });
            
            // Show Login from Register
            showLogin.addEventListener('click', function(e) {
                e.preventDefault();
                registerModal.style.display = 'none';
                loginModal.style.display = 'flex';
            });
            
            // Close Modals
            closeModal.addEventListener('click', function() {
                loginModal.style.display = 'none';
            });
            
            closeRegisterModal.addEventListener('click', function() {
                registerModal.style.display = 'none';
            });
            
            // Close modals when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === loginModal) {
                    loginModal.style.display = 'none';
                }
                if (e.target === registerModal) {
                    registerModal.style.display = 'none';
                }
                if (e.target === reservationModal) {
                    reservationModal.style.display = 'none';
                }
                if (e.target === loginRequired) {
                    loginRequired.style.display = 'none';
                }
            });
            
            // Reservation Modal
            reservationBtn.addEventListener('click', function(e) {
                e.preventDefault();
                reservationModal.style.display = 'flex';
            });
            
            heroReservationBtn.addEventListener('click', function(e) {
                e.preventDefault();
                reservationModal.style.display = 'flex';
            });
            
            closeReservation.addEventListener('click', function() {
                reservationModal.style.display = 'none';
            });
            
            // Cart Sidebar
            cartBtn.addEventListener('click', function(e) {
                e.preventDefault();
                cartSidebar.classList.add('open');
            });
            
            closeCart.addEventListener('click', function() {
                cartSidebar.classList.remove('open');
            });
            
            // Login Required
            goToLogin.addEventListener('click', function() {
                loginRequired.style.display = 'none';
                loginModal.style.display = 'flex';
            });
            
            closeLoginRequired.addEventListener('click', function() {
                loginRequired.style.display = 'none';
            });
            
            // Add to Cart
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    if (!isLoggedIn) {
                        loginRequired.style.display = 'flex';
                        return;
                    }
                    
                    const id = this.getAttribute('data-id');
                    const name = this.getAttribute('data-name');
                    const price = parseFloat(this.getAttribute('data-price'));
                    const image = this.getAttribute('data-image');
                    
                    addToCart(id, name, price, image);
                    updateCartCount();
                    updateCartTotal();
                });
            });
            
            // Checkout
            checkoutBtn.addEventListener('click', function() {
                if (cartItems.querySelector('.cart-item')) {
                    alert('Thank you for your order! It will be ready soon.');
                    clearCart();
                    cartSidebar.classList.remove('open');
                } else {
                    alert('Your cart is empty!');
                }
            });
            
            // Login Form
            document.getElementById('loginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                // Simple validation
                if (email && password) {
                    isLoggedIn = true;
                    localStorage.setItem('isLoggedIn', 'true');
                    updateUserUI();
                    loginModal.style.display = 'none';
                    alert('Login successful!');
                }
            });
            
            // Register Form
            document.getElementById('registerForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('name').value;
                const email = document.getElementById('register-email').value;
                const password = document.getElementById('register-password').value;
                const confirmPassword = document.getElementById('confirm-password').value;
                
                // Simple validation
                if (password !== confirmPassword) {
                    alert('Passwords do not match!');
                    return;
                }
                
                if (name && email && password) {
                    isLoggedIn = true;
                    localStorage.setItem('isLoggedIn', 'true');
                    updateUserUI();
                    registerModal.style.display = 'none';
                    alert('Registration successful! You are now logged in.');
                }
            });
            
            // Logout
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                isLoggedIn = false;
                localStorage.setItem('isLoggedIn', 'false');
                updateUserUI();
                clearCart();
                alert('You have been logged out.');
            });
            
            // Form Submissions
            document.getElementById('reservationForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Reservation request received! We will confirm shortly.');
                this.reset();
                reservationModal.style.display = 'none';
            });
            
            document.getElementById('contactForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Message sent! We will get back to you soon.');
                this.reset();
            });
            
            // Functions
            function updateUserUI() {
                if (isLoggedIn) {
                    document.getElementById('loginBtn').style.display = 'none';
                    document.getElementById('registerBtn').style.display = 'none';
                    document.getElementById('logoutBtn').style.display = 'block';
                    userBtn.innerHTML = '<i class="fas fa-user"></i> <i class="fas fa-chevron-down"></i>';
                } else {
                    document.getElementById('loginBtn').style.display = 'block';
                    document.getElementById('registerBtn').style.display = 'block';
                    document.getElementById('logoutBtn').style.display = 'none';
                    userBtn.innerHTML = '<i class="fas fa-user"></i> <i class="fas fa-chevron-down"></i>';
                }
            }
            
            function addToCart(id, name, price, image) {
                // Check if item already exists in cart
                const existingItem = cartItems.querySelector(`.cart-item[data-id="${id}"]`);
                
                if (existingItem) {
                    // Increase quantity
                    const quantityInput = existingItem.querySelector('.quantity-input');
                    quantityInput.value = parseInt(quantityInput.value) + 1;
                } else {
                    // Create new cart item
                    const cartItem = document.createElement('div');
                    cartItem.classList.add('cart-item');
                    cartItem.setAttribute('data-id', id);
                    
                    cartItem.innerHTML = `
                        <div class="cart-item-img">
                            <img src="${image}" alt="${name}">
                        </div>
                        <div class="cart-item-details">
                            <h4>${name}</h4>
                            <div class="cart-item-price">$${price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn minus">-</button>
                                <input type="number" class="quantity-input" value="1" min="1">
                                <button class="quantity-btn plus">+</button>
                                <button class="remove-item"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                    `;
                    
                    // Hide empty cart message
                    cartItems.querySelector('.empty-cart').style.display = 'none';
                    
                    // Add to cart
                    cartItems.appendChild(cartItem);
                    
                    // Add event listeners to quantity buttons
                    const minusBtn = cartItem.querySelector('.minus');
                    const plusBtn = cartItem.querySelector('.plus');
                    const quantityInput = cartItem.querySelector('.quantity-input');
                    const removeBtn = cartItem.querySelector('.remove-item');
                    
                    minusBtn.addEventListener('click', function() {
                        if (parseInt(quantityInput.value) > 1) {
                            quantityInput.value = parseInt(quantityInput.value) - 1;
                            updateCartTotal();
                        }
                    });
                    
                    plusBtn.addEventListener('click', function() {
                        quantityInput.value = parseInt(quantityInput.value) + 1;
                        updateCartTotal();
                    });
                    
                    quantityInput.addEventListener('change', function() {
                        if (parseInt(this.value) < 1) this.value = 1;
                        updateCartTotal();
                    });
                    
                    removeBtn.addEventListener('click', function() {
                        cartItem.remove();
                        updateCartCount();
                        updateCartTotal();
                        
                        // Show empty cart message if cart is empty
                        if (!cartItems.querySelector('.cart-item')) {
                            cartItems.querySelector('.empty-cart').style.display = 'block';
                        }
                    });
                }
                
                updateCartTotal();
            }
            
            function updateCartCount() {
                let totalCount = 0;
                const items = cartItems.querySelectorAll('.cart-item');
                
                items.forEach(item => {
                    const quantity = parseInt(item.querySelector('.quantity-input').value);
                    totalCount += quantity;
                });
                
                cartCount.textContent = totalCount;
            }
            
            function updateCartTotal() {
                let total = 0;
                const items = cartItems.querySelectorAll('.cart-item');
                
                items.forEach(item => {
                    const price = parseFloat(item.querySelector('.cart-item-price').textContent.replace('$', ''));
                    const quantity = parseInt(item.querySelector('.quantity-input').value);
                    total += price * quantity;
                });
                
                cartTotal.textContent = total.toFixed(2);
                updateCartCount();
            }
            
            function clearCart() {
                cartItems.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 15px; opacity: 0.3;"></i><p>Your cart is empty</p></div>';
                cartTotal.textContent = '0.00';
                cartCount.textContent = '0';
            }
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    if (this.getAttribute('href') === '#' || this.getAttribute('href') === '#!') return;
                    
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        window.scrollTo({
                            top: target.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        if (navMenu.classList.contains('show')) {
                            navMenu.classList.remove('show');
                        }
                    }
                });
            });
            
            // Set current year for copyright
            document.querySelector('.copyright p').innerHTML = `&copy; ${new Date().getFullYear()} Dreamrewar Vinegar Restaurant. All rights reserved.`;
        });