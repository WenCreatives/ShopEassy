 
        // Product interaction functionality
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const cartCount = document.querySelector('.cart-count');
        let count = parseInt(cartCount.textContent);
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productTitle = productCard.querySelector('.product-title').textContent;
                
                // Update cart count
                count++;
                cartCount.textContent = count;
                
                // Show confirmation
                this.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
                this.style.backgroundColor = '#2ecc71';
                
                // Reset button after delay
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart';
                    this.style.backgroundColor = '';
                }, 2000);
                
                // In a real application, you would add the product to cart storage here
                console.log(`Added to cart: ${productTitle}`);
            });
        });
        
        // Wishlist functionality
        const wishlistButtons = document.querySelectorAll('.action-btn .fa-heart');
        wishlistButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('fas');
                this.classList.toggle('far');
                
                if (this.classList.contains('fas')) {
                    this.style.color = '#e74c3c';
                } else {
                    this.style.color = '';
                }
            });
        });
        
        // Filter functionality
        const filterSelects = document.querySelectorAll('.filter-select');
        filterSelects.forEach(select => {
            select.addEventListener('change', function() {
                // In a real application, you would filter products based on selection
                console.log(`Filter changed to: ${this.value}`);
            });
        });
