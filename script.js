
// Food Menu Data
const foodItems = [
    {
        id: 1,
        name: "Classic Cheese Pizza",
        category: "Pizza",
        price: 299,
        description: "Delicious pizza topped with mozzarella cheese.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 349,
        description: "Classic pizza with spicy pepperoni toppings.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
    },
    {
        id: 3,
        name: "Cheese Burger",
        category: "Burgers",
        price: 199,
        description: "Juicy burger with cheese and fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 4,
        name: "Crispy Chicken Burger",
        category: "Burgers",
        price: 249,
        description: "Crispy chicken patty with a creamy sauce.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500"
    },
    {
        id: 5,
        name: "Masala Dosa",
        category: "Indian",
        price: 149,
        description: "Crispy dosa served with chutney and sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
        id: 6,
        name: "Paneer Butter Masala",
        category: "Indian",
        price: 279,
        description: "Rich and creamy paneer curry with spices.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
        id: 7,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 129,
        description: "Soft chocolate cake with rich chocolate cream.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 8,
        name: "Ice Cream",
        category: "Desserts",
        price: 99,
        description: "Delicious and creamy vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
        id: 9,
        name: "Cold Coffee",
        category: "Drinks",
        price: 119,
        description: "Refreshing chilled coffee with milk.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 10,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 79,
        description: "Freshly prepared lemonade to refresh your day.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    }
];


// Get HTML Elements
const foodGrid = document.getElementById("foodGrid");
const categories = document.getElementById("categories");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const navCartCount = document.getElementById("navCartCount");

const subtotalElement = document.getElementById("subtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const totalElement = document.getElementById("total");

const checkoutBtn = document.getElementById("checkoutBtn");


// Load Cart from Local Storage
let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("foodieCart"));

    if (Array.isArray(savedCart)) {
        cart = savedCart
            .filter(item =>
                foodItems.some(food => food.id === item.id) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            )
            .map(item => ({
                id: item.id,
                quantity: Math.min(item.quantity, 99)
            }));
    }
} catch (error) {
    cart = [];
}


// Format Prices
function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}


// Save Cart
function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
}


// Display Food Items
function displayFoodItems(category = "All") {

    foodGrid.innerHTML = "";

    const filteredItems = category === "All"
        ? foodItems
        : foodItems.filter(item => item.category === category);

    filteredItems.forEach(item => {

        const foodCard = document.createElement("div");
        foodCard.className = "food-card";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        image.onerror = () => {
            image.src = "https://placehold.co/500x300?text=Food+Image";
        };

        const content = document.createElement("div");
        content.className = "food-card-content";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description;

        const bottom = document.createElement("div");
        bottom.className = "food-card-bottom";

        const price = document.createElement("span");
        price.className = "food-price";
        price.textContent = formatPrice(item.price);

        const addButton = document.createElement("button");
        addButton.className = "add-btn";
        addButton.textContent = "+ Add";
        addButton.addEventListener("click", () => addToCart(item.id));

        bottom.append(price, addButton);
        content.append(name, description, bottom);
        foodCard.append(image, content);

        foodGrid.appendChild(foodCard);
    });
}


// Filter Food Categories
categories.addEventListener("click", (event) => {

    const button = event.target.closest(".category-btn");

    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayFoodItems(button.dataset.category);
});


// Add Item to Cart
function addToCart(id) {

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        if (existingItem.quantity >= 99) {
            alert("Maximum quantity reached.");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();
    updateCart();
}


// Change Quantity
function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    if (item.quantity > 99) {
        item.quantity = 99;
        alert("Maximum quantity is 99.");
    }

    saveCart();
    updateCart();
}


// Remove Item from Cart
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCart();
}


// Update Cart and Order Summary
function updateCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add some delicious food to get started!</p>
            </div>
        `;

    } else {

        cart.forEach(cartItem => {

            const food = foodItems.find(
                item => item.id === cartItem.id
            );

            if (!food) return;

            const itemTotal = food.price * cartItem.quantity;

            subtotal += itemTotal;
            totalQuantity += cartItem.quantity;

            const cartItemElement = document.createElement("div");
            cartItemElement.className = "cart-item";

            const image = document.createElement("img");
            image.src = food.image;
            image.alt = food.name;

            image.onerror = () => {
                image.src = "https://placehold.co/100x100?text=Food";
            };

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const name = document.createElement("h4");
            name.textContent = food.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(itemTotal);

            const controls = document.createElement("div");
            controls.className = "cart-controls";

            const decreaseBtn = document.createElement("button");
            decreaseBtn.className = "quantity-btn";
            decreaseBtn.textContent = "−";
            decreaseBtn.setAttribute("aria-label", "Decrease quantity");
            decreaseBtn.addEventListener("click", () => {
                changeQuantity(food.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.className = "quantity";
            quantity.textContent = cartItem.quantity;

            const increaseBtn = document.createElement("button");
            increaseBtn.className = "quantity-btn";
            increaseBtn.textContent = "+";
            increaseBtn.setAttribute("aria-label", "Increase quantity");
            increaseBtn.addEventListener("click", () => {
                changeQuantity(food.id, 1);
            });

            const removeBtn = document.createElement("button");
            removeBtn.className = "remove-btn";
            removeBtn.textContent = "Remove";
            removeBtn.addEventListener("click", () => {
                removeFromCart(food.id);
            });

            controls.append(
                decreaseBtn,
                quantity,
                increaseBtn,
                removeBtn
            );

            info.append(name, price, controls);
            cartItemElement.append(image, info);

            cartItems.appendChild(cartItemElement);
        });
    }


    // Calculate Delivery Fee and Total
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;


    // Update Cart Details
    cartCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

    navCartCount.textContent = totalQuantity;

    subtotalElement.textContent = formatPrice(subtotal);

    deliveryFeeElement.textContent = formatPrice(deliveryFee);

    totalElement.textContent = formatPrice(total);

    checkoutBtn.disabled = cart.length === 0;
}


// Place Order
checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        return;
    }

    const confirmed = confirm(
        `Your order total is ${totalElement.textContent}.\n\nWould you like to place your order?`
    );

    if (confirmed) {

        alert("Your order has been placed successfully! Thank you for ordering with Foodie.");

        cart = [];

        saveCart();
        updateCart();
    }
});


// Initialize Website
displayFoodItems();
updateCart();
