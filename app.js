const products = [
{
slug: "chocolate-chip-cookie",
name: "Chocolate Chip Cookie",
category: "cookies",
image: "cc_cookies.jpg",
shortDescription: "Soft, chewy, and full of chocolate chips.",
description: "This is the cookie we reach for when we want something familiar. It's soft and chewy in the middle, with chocolate chips scattered through every bite. Try it with a Caramel Macchiato if you like a little coffee with your chocolate."
},
{
slug: "red-velvet-cookie",
name: "Red Velvet Cookie",
category: "cookies",
image: "rv_cookies.jpg",
shortDescription: "A soft red velvet cookie with a hint of cocoa.",
description: "The deep red color catches your eye first, but the soft bite and gentle cocoa flavor are what make you reach for another piece. It's a good pick when you're in the mood for chocolate without going for the richest thing on the menu."
},
{
slug: "smores-cookie",
name: "S'mores Cookie",
category: "cookies",
image: "smores_cookie.jpg",
shortDescription: "Chocolate and gooey marshmallow in a soft cookie.",
description: "Pull this cookie apart and you'll see why we named it after s'mores. The marshmallow gets gooey, the chocolate melts into the middle, and the cookie holds it all together. It's the one to split with a friend if you can agree on who gets the bigger half."
},
{
slug: "biscoff-cookie",
name: "Biscoff Cookie",
category: "cookies",
image: "biscoff_cookie.jpg",
shortDescription: "A soft cookie with sweet, caramelized biscuit flavor.",
description: "If you've ever gone back for another spoonful of cookie butter, start here. There's a caramelized biscuit flavor throughout, with little pockets of Biscoff spread in the middle. A few bites go nicely with the earthy Matcha Latte."
},
{
slug: "matcha-latte",
name: "Matcha Latte",
category: "drinks",
image: "matcha_latte.jpg",
shortDescription: "Earthy matcha and creamy milk over ice.",
description: "Give it a stir and watch the green matcha swirl into the milk. The first sip is creamy and cool, with that slightly grassy finish that makes matcha taste like itself. Order it when you want something refreshing to sip between bites of a cookie."
},
{
slug: "caramel-macchiato",
name: "Caramel Macchiato",
category: "drinks",
image: "caramel_macchiato.jpg",
shortDescription: "Smooth coffee with milk and a caramel drizzle.",
description: "The caramel gives the first sip a little sweetness, and the coffee comes through as you keep sipping. It's the cup we'd pick for a slow afternoon with a Chocolate Chip Cookie on the side."
},
{
slug: "java-chip",
name: "Java Chip",
category: "drinks",
image: "java_chip.jpg",
shortDescription: "A creamy chocolate-coffee drink with a chocolatey topping.",
description: "If you're torn between coffee and dessert, this is the drink we'd point you to. It's creamy, with chocolate streaks along the glass and a crumbly topping that adds a bit of texture. A little coffee flavor comes through underneath the chocolate."
}
];

const productGrid = document.getElementById("productGrid");
const categoryButtons = document.querySelectorAll(".category-button");

function displayProducts(category) {
productGrid.innerHTML = "";
for (const product of products) {
if (category !== "all" && product.category !== category) continue;

productGrid.insertAdjacentHTML("beforeend", `
<a class="product-card" href="./product.html?item=${product.slug}">
<img src="./${product.image}" alt="" loading="lazy">
<div class="product-info">
<h3>${product.name}</h3>
<p>${product.shortDescription}</p>
</div>
</a>
`);
}
}

if (productGrid) {
categoryButtons.forEach(button => {
button.addEventListener("click", () => {
categoryButtons.forEach(option => {
option.setAttribute("aria-pressed", option === button);
});
displayProducts(button.dataset.filter);
});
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
<img class="detail-photo" src="./${product.image}" alt="${product.name}">
<div>
<p class="detail-category">${product.category}</p>
<h1>${product.name}</h1>
<p>${product.description}</p>
</div>
`;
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