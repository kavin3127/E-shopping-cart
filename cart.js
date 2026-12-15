function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
window.addToCart = function() {
    let name = document.getElementById("productName")?.innerText.trim();
    let priceText = document.getElementById("productPrice")?.innerText;
    let image = document.getElementById("productImage")?.getAttribute("src");
    if (!name || !priceText || !image) {
        alert("Product details not found!");
        return;
    }
    let price = Number(priceText.replace(/[^\d.]/g, ""));
    if (!Number.isFinite(price) || price <= 0) {
        alert("Invalid product price!");
        return;
    }
    let selectedSize = document.querySelector(".size-btn.active, .size-btn.selected");
    let size = selectedSize ? selectedSize.innerText.trim() : "";
    let selectedColor = document.querySelector(
        "#colorOptions .active, #colorOptions .selected"
    );
    let color = selectedColor ?
        (selectedColor.dataset.color || selectedColor.innerText.trim()) : "";
    let id = [
        name.toLowerCase(),
        image,
        size,
        color
    ].join("|");
    let cart = getCart();
    let existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            size: size,
            color: color,
            quantity: 1
        });
    }
    saveCart(cart);
    alert("Product added to cart successfully!");
};
function displayCart() {
    let cart = getCart();
    let container = document.getElementById("cart-items");
    if (!container) return;
    container.innerHTML = "";
    let subtotal = 0;
    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        let details = [];
        if (item.size) details.push("Size: " + item.size);
        if (item.color) details.push("Color: " + item.color);
        let productDetails = details.join(" • ");
        container.innerHTML += `
            <div class="cart-item">
                <div class="product-info">
                    <img
                        src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}">
                    <div>
                        <h3>${escapeHTML(item.name)}</h3>
                        <p>${escapeHTML(productDetails)}</p>
                    </div>
                </div>
                <span>${formatPrice(item.price)}</span>
                <div class="quantity">
                    <button onclick="cartChangeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="cartChangeQuantity(${index}, 1)">+</button>
                </div>
                <span>${formatPrice(itemTotal)}</span>
                <button
                    class="delete"
                    onclick="removeCartItem(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });
    let shipping = 0;
    let total = subtotal + shipping;
    document.getElementById("subtotal").innerText =
        formatPrice(subtotal);
    document.getElementById("shipping").innerText =
        formatPrice(shipping);
    document.getElementById("total").innerText =
        formatPrice(total);
if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <h3>Your Cart is Empty!</h3>
                <p>Add your favourite products to continue shopping.</p>
            </div>`;
    }
}
function cartChangeQuantity(index, amount) {
    let cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity += amount;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    displayCart();
}
function removeCartItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    displayCart();
}
window.buyNow = function() {
    window.addToCart();
    let cart = getCart();
    if (cart.length > 0) {
        window.location.href = "cart.html";
    }
};
function checkout() {
    let cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Checkout page will be connected soon!");

}
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("size-btn")) {
        document.querySelectorAll(".size-btn").forEach(btn => {
            btn.classList.remove("active");
        });
        event.target.classList.add("active");
    }
});
displayCart();