document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            id: 1,
            name: 'Stylish T-Shirt',
            image: 'tshirt.jpg',
            price: 25.00,
            description: 'Comfortable and stylish cotton t-shirt.'
        },
        {
            id: 2,
            name: 'Wireless Headphones',
            image: 'headphones.webp',
            price: 79.99,
            description: 'High-quality sound with noise cancellation.'
        },
        {
            id: 3,
            name: 'Smartwatch',
            image: 'smartwatch.jpg',
            price: 199.99,
            description: 'Track your fitness and stay connected.'
        },
        {
            id: 4,
            name: 'Leather Backpack',
            image: 'leather bag.jpg',
            price: 89.00,
            description: 'Durable and fashionable leather backpack.'
        },
        {
            id: 5,
            name: 'Gaming Mouse',
            image: 'Gaming Mouse.jpg',
            price: 45.50,
            description: 'Precision gaming mouse with customizable RGB.'
        },
        {
            id: 6,
            name: 'Portable Speaker',
            image: 'Portable Speaker.jpg',
            price: 55.00,
            description: 'Compact speaker with powerful bass.'
        }
    ];

    const productGrid = document.getElementById('product-grid');
    const cartCountSpan = document.querySelector('.cart-count');
    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeModalBtn = document.querySelector('.close-button');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceSpan = document.getElementById('cart-total-price');

    let cart = [];

    function renderProducts() {
        productGrid.innerHTML = '';
        products.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.style.setProperty('--animation-delay', `${index * 0.1}s`); // Staggered delay

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3 style="--text-delay: ${index * 0.1 + 0.3}s;">${product.name}</h3>
                <p style="--text-delay: ${index * 0.1 + 0.4}s;">${product.description}</p>
                <div class="price" style="--text-delay: ${index * 0.1 + 0.5}s;">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push(product);
            updateCartCount();
            alert(`${product.name} added to cart!`);
        }
    }

    function updateCartCount() {
        cartCountSpan.textContent = cart.length;
        // Add and remove pulsate class for animation
        cartCountSpan.classList.add('pulsate');
        setTimeout(() => {
            cartCountSpan.classList.remove('pulsate');
        }, 500);
    }

    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p>$${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
                totalPrice += item.price;
            });
        }
        cartTotalPriceSpan.textContent = totalPrice.toFixed(2);
    }

    function openCartModal() {
        cartModal.classList.add('active');
        renderCartItems();
    }

    function closeCartModal() {
        cartModal.classList.remove('active');
    }

    // Event listener for adding to cart
    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(event.target.dataset.id);
            addToCart(productId);
        }
    });

    // Event listeners for cart modal
    cartIcon.addEventListener('click', openCartModal);
    closeModalBtn.addEventListener('click', closeCartModal);
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            closeCartModal();
        }
    });

    renderProducts();
    updateCartCount();
});
