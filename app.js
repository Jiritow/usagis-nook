const products = [
{
slug: "chocolate-chip-cookie",
name: "Chocolate Chip Cookie",
category: "cookies",
price: 85,
image: "cc_cookies.jpg",
shortDescription: "Soft, chewy, and full of chocolate chips.",
description: "This is the cookie we reach for when we want something familiar. It's soft and chewy in the middle, with chocolate chips scattered through every bite. Try it with a Caramel Macchiato if you like a little coffee with your chocolate."
},
{
slug: "red-velvet-cookie",
name: "Red Velvet Cookie",
category: "cookies",
price: 85,
image: "rv_cookies.jpg",
shortDescription: "A soft red velvet cookie with a hint of cocoa.",
description: "The deep red color catches your eye first, but the soft bite and gentle cocoa flavor are what make you reach for another piece. It's a good pick when you're in the mood for chocolate without going for the richest thing on the menu."
},
{
slug: "smores-cookie",
name: "S'mores Cookie",
category: "cookies",
price: 85,
image: "smores_cookie.jpg",
shortDescription: "Chocolate and gooey marshmallow in a soft cookie.",
description: "Pull this cookie apart and you'll see why we named it after s'mores. The marshmallow gets gooey, the chocolate melts into the middle, and the cookie holds it all together. It's the one to split with a friend if you can agree on who gets the bigger half."
},
{
slug: "biscoff-cookie",
name: "Biscoff Cookie",
category: "cookies",
price: 85,
image: "biscoff_cookie.jpg",
shortDescription: "A soft cookie with sweet, caramelized biscuit flavor.",
description: "If you've ever gone back for another spoonful of cookie butter, start here. There's a caramelized biscuit flavor throughout, with little pockets of Biscoff spread in the middle. A few bites go nicely with the earthy Matcha Latte."
},
{
slug: "matcha-latte",
name: "Matcha Latte",
category: "drinks",
price: 175,
image: "matcha_latte.jpg",
shortDescription: "Earthy matcha and creamy milk over ice.",
description: "Give it a stir and watch the green matcha swirl into the milk. The first sip is creamy and cool, with that slightly grassy finish that makes matcha taste like itself. Order it when you want something refreshing to sip between bites of a cookie."
},
{
slug: "caramel-macchiato",
name: "Caramel Macchiato",
category: "drinks",
price: 175,
image: "caramel_macchiato.jpg",
shortDescription: "Smooth coffee with milk and a caramel drizzle.",
description: "The caramel gives the first sip a little sweetness, and the coffee comes through as you keep sipping. It's the cup we'd pick for a slow afternoon with a Chocolate Chip Cookie on the side."
},
{
slug: "java-chip",
name: "Java Chip",
category: "drinks",
price: 175,
image: "java_chip.jpg",
shortDescription: "A creamy chocolate-coffee drink with a chocolatey topping.",
description: "If you're torn between coffee and dessert, this is the drink we'd point you to. It's creamy, with chocolate streaks along the glass and a crumbly topping that adds a bit of texture. A little coffee flavor comes through underneath the chocolate."
}
];


const CART_KEY = "usagisNookCart";

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    if (!Array.isArray(cart)) cart = [];
} catch {
    cart = [];
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function addToCart(slug) {
    const product = products.find(item => item.slug === slug);
    if (!product) return;

    const existingItem = cart.find(item => item.slug === slug);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    openCart();

}

function changeQuantity(slug, amount) {
    const item = cart.find(item => item.slug === slug);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.slug !== slug);
    }

    saveCart();
    renderCart();
}

function removeFromCart(slug) {
    cart = cart.filter(item => item.slug !== slug);
    saveCart();
    renderCart();
}

function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

function getCartCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}


const cartButton = document.createElement("button");
cartButton.className = "cart-nav-button";
cartButton.type = "button";
cartButton.innerHTML = `
    <span>Cart</span>
    <span class="cart-count" id="cartCount">0</span>
`;

const nav = document.querySelector(".navbar nav");

if (nav) {
    nav.insertBefore(cartButton, nav.querySelector(".button"));
}

const cartOverlay = document.createElement("div");
cartOverlay.className = "cart-overlay";
cartOverlay.id = "cartOverlay";

cartOverlay.innerHTML = `
    <div class="cart-panel" role="dialog"
         aria-modal="true" aria-labelledby="cartTitle">

        <div class="cart-header">
            <div>
                <p class="eyebrow">YOUR LITTLE PICKS</p>
                <h2 id="cartTitle">Your Cart</h2>
            </div>

            <button class="cart-close" id="closeCart"
                    aria-label="Close cart">&times;</button>
        </div>

        <div class="cart-items" id="cartItems"></div>

        <div class="cart-footer">
            <div class="cart-total">
                <span>Subtotal</span>
                <strong id="cartTotal">₱0.00</strong>
            </div>

            <button class="checkout-button" id="checkoutButton">
                Proceed to Checkout
            </button>

            <p class="cart-note">
                A hop away from happiness. ♡
            </p>
        </div>

    </div>
`;

document.body.appendChild(cartOverlay);

function updateCartCount() {
    const count = document.getElementById("cartCount");
    if (count) {
        count.textContent = getCartCount();
    }
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is looking a little empty.</p>
                <span>Find something delicious on our menu! ♡</span>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">

                <img src="./${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₱${item.price.toFixed(2)}</p>

                    <div class="quantity-controls">
                        <button type="button"
                            data-action="decrease"
                            data-slug="${item.slug}">−</button>

                        <span>${item.quantity}</span>

                        <button type="button"
                            data-action="increase"
                            data-slug="${item.slug}">+</button>
                    </div>
                </div>

                <div class="cart-item-end">
                    <strong>₱${(item.price * item.quantity).toFixed(2)}</strong>

                    <button type="button"
                        class="remove-item"
                        data-action="remove"
                        data-slug="${item.slug}">
                        Remove
                    </button>
                </div>

            </div>
        `).join("");
    }

    cartTotal.textContent = `₱${getCartTotal().toFixed(2)}`;
    updateCartCount();
}


function openCart() {
    cartOverlay.classList.add("active");
    document.body.classList.add("cart-open");
}

function closeCart() {
    cartOverlay.classList.remove("active");
    document.body.classList.remove("cart-open");
}

cartButton.addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        closeCart();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
});

document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const slug = button.dataset.slug;
    const action = button.dataset.action;

    if (action === "increase") changeQuantity(slug, 1);
    if (action === "decrease") changeQuantity(slug, -1);
    if (action === "remove") removeFromCart(slug);
});

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your cart is ready! Checkout functionality will be added next.");
});


const productGrid = document.getElementById("productGrid");
const categoryButtons = document.querySelectorAll(".category-button");

function displayProducts(category) {
    productGrid.innerHTML = "";

    for (const product of products) {
        if (category !== "all" && product.category !== category) continue;

        productGrid.insertAdjacentHTML("beforeend", `
            <div class="product-card">

                <a class="product-link"
                   href="./product.html?item=${product.slug}">

                    <img src="./${product.image}"
                         alt="${product.name}" loading="lazy">

                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.shortDescription}</p>
                        <strong>₱${product.price.toFixed(2)}</strong>
                    </div>

                </a>

                <button class="add-cart-button"
                    type="button"
                    data-add-cart="${product.slug}">
                    Add to Cart
                </button>

            </div>
        `);
    }
}

if (productGrid) {
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            categoryButtons.forEach(option => {
                option.setAttribute(
                    "aria-pressed",
                    option === button ? "true" : "false"
                );
            });

            displayProducts(button.dataset.filter);
        });
    });

    productGrid.addEventListener("click", event => {
        const button = event.target.closest("[data-add-cart]");
        if (!button) return;

        event.preventDefault();
        addToCart(button.dataset.addCart);
    });

    displayProducts("all");
}


const productDetails = document.getElementById("productDetails");

if (productDetails) {
    const item = new URLSearchParams(window.location.search).get("item");
    const product = products.find(entry => entry.slug === item);

    if (product) {
        document.title = product.name + " | Usagi's Nook";

        productDetails.innerHTML = `
            <img class="detail-photo"
                 src="./${product.image}"
                 alt="${product.name}">

            <div>
                <p class="detail-category">${product.category}</p>
                <h1>${product.name}</h1>
                <p>${product.description}</p>

                <h2 class="detail-price">
                    ₱${product.price.toFixed(2)}
                </h2>

                <button class="add-cart-button detail-add-button"
                    type="button"
                    data-add-cart="${product.slug}">
                    Add to Cart
                </button>
            </div>
        `;

        productDetails.addEventListener("click", event => {
            const button = event.target.closest("[data-add-cart]");
            if (!button) return;

            addToCart(button.dataset.addCart);
        });
    }
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const confirmation = document.getElementById("contactConfirmation");
    const email = document.getElementById("contact-email");
    const emailError = document.getElementById("email-error");

    function updateEmailError() {
        if (email.validity.valid) {
            email.removeAttribute("aria-invalid");
            emailError.textContent = "";
            return;
        }

        email.setAttribute("aria-invalid", "true");
        emailError.textContent = email.validity.valueMissing
            ? "Enter your email address."
            : "Invalid email format. Enter an address like name@example.com.";
    }

    email.addEventListener("invalid", updateEmailError);

    email.addEventListener("input", () => {
        if (email.hasAttribute("aria-invalid")) updateEmailError();
    });

    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        confirmation.showModal();
        contactForm.reset();
    });
}

renderCart();
