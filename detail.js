const products = {
    shirt: {
        name: "Men's Classic Shirt",
        price: "₹1,999",
        oldPrice: "₹2,499",
        image: "/img/shirt.jpeg",
        description: "A classic men's shirt designed for everyday comfort and style.",
        details: "Made with premium quality fabric. Perfect for casual and formal occasions.",
        colors: ["#e9d9bd", "#222222", "#ffffff"]
    },
    trenchcoat: {
        name: "Women's Trench Coat",
        price: "₹3,499",
        oldPrice: "₹4,999",
        image: "/img/trenchcoat.jpeg",
        description: "A timeless trench coat crafted for modern elegance and everyday comfort.",
        details: "Beautiful double-breasted design with a stylish belt and premium fabric.",
        colors: ["#d9b99b", "#111111"]
    },
    hoodie: {
        name: "Men's Hoodie",
        price: "₹2,499",
        oldPrice: "₹3,499",
        image: "/img/hoodie.jpeg",
        description: "A comfortable men's hoodie perfect for everyday casual wear.",
        details: "Soft, comfortable fabric with an adjustable hood and front kangaroo pocket.",
        colors: ["#d3d3d3", "#111111", "#808080"]
    },
    womentop: {
        name: "Women's Top",
        price: "₹1,499",
        oldPrice: "₹1,999",
        image: "/img/womentop.jpeg",
        description: "A stylish women's top with an elegant design and comfortable fit.",
        details: "Features a beautiful square neckline, puff sleeves and a fitted waist.",
        colors: ["#91a879", "#ffffff", "#f2b6c1"]
    },
    sweater: {
        name: "Men's Sweater",
        price: "₹2,999",
        oldPrice: "₹3,999",
        image: "/img/sweater.jpeg",
        description: "A classic sweater designed to keep you comfortable and stylish.",
        details: "Premium soft knit fabric with a classic round neckline.",
        colors: ["#111111", "#808080", "#d9b99b"]
    },
    dress: {
        name: "Women's Dress",
        price: "₹3,999",
        oldPrice: "₹4,999",
        image: "/img/womendress.jpeg",
        description: "A beautiful floral dress perfect for parties and special occasions.",
        details: "Elegant floral pattern with puff sleeves and a flattering waist design.",
        colors: ["#c9a3e8", "#ffffff", "#e8a1b5"]
    }
};
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const selectedProduct = products[productId];
let quantity = 1;
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function getProductPrice() {
    return Number(
        selectedProduct.price.replace(/[^\d.]/g, "")
    );
}
function getSelectedSize() {
    const selected = document.querySelector(".size-btn.active");
    return selected ? selected.textContent.trim() : "";
}
function getSelectedColor() {
    const selected = document.querySelector(".color-btn.selected");
    return selected ? selected.dataset.color : "";
}
function getCurrentProductId() {
    return productId + "|" +
        getSelectedSize() + "|" +
        getSelectedColor();
}
if (selectedProduct) {
    document.getElementById("productName").textContent =
        selectedProduct.name;
    document.getElementById("productPrice").textContent =
        selectedProduct.price;
    document.getElementById("oldPrice").textContent =
        selectedProduct.oldPrice;
    document.getElementById("productImage").src =
        selectedProduct.image;
    document.getElementById("thumb1").src =
        selectedProduct.image;
    document.getElementById("productDescription").textContent =
        selectedProduct.description;
    document.getElementById("extraDetails").textContent =
        selectedProduct.details;
    const colorContainer =
        document.getElementById("colorOptions");
    colorContainer.innerHTML = "";
    selectedProduct.colors.forEach((color, index) => {
        const button = document.createElement("button");
        button.className = "color-btn";
        button.style.backgroundColor = color;
        button.dataset.color = color;
        if (index === 0) {
            button.classList.add("selected");
        }
        button.addEventListener("click", function() {
            document.querySelectorAll(".color-btn").forEach(btn => {
                btn.classList.remove("selected");
            });
            button.classList.add("selected");
        });
        colorContainer.appendChild(button);
    });
} else {
    document.querySelector(".product-details").innerHTML =
        "<h2>Product not found! Please return to the products page.</h2>";
}
const sizeButtons = document.querySelectorAll(".size-btn");
sizeButtons.forEach(button => {
    button.addEventListener("click", function() {
        sizeButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
    });
});
function addToCart() {
    if (!selectedProduct) return;
    const size = getSelectedSize();
    if (!size) {
        alert("Please select a size!");
        return;
    }
    const color = getSelectedColor();
    const id = getCurrentProductId();
    let cart = getCart();
    let existingProduct = cart.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: id,
            name: selectedProduct.name,
            price: getProductPrice(),
            image: selectedProduct.image,
            size: size,
            color: color,
            quantity: 1
        });
    }
    saveCart(cart);
    let currentProduct = cart.find(item => item.id === id);
    quantity = currentProduct.quantity;
    document.getElementById("quantityControls").hidden = false;
    document.getElementById("addCartBtn").style.display = "none";
    document.getElementById("quantity").textContent = quantity;
    alert("Product added to cart successfully!");
}
function changeQuantity(value) {
    if (!selectedProduct) return;
    let cart = getCart();
    const id = getCurrentProductId();
    let existingProduct = cart.find(item => item.id === id);
    if (!existingProduct) return;
    existingProduct.quantity += value;
    if (existingProduct.quantity < 1) {
        existingProduct.quantity = 1;
    }
    quantity = existingProduct.quantity;
    saveCart(cart);
    document.getElementById("quantity").textContent = quantity;
}
function buyNow() {
    if (!selectedProduct) return;
    const size = getSelectedSize();
    if (!size) {
        alert("Please select a size!");
        return;
    }

    const id = getCurrentProductId();
    let cart = getCart();
    let existingProduct = cart.find(item => item.id === id);
if (!existingProduct) {
        cart.push({
            id: id,
            name: selectedProduct.name,
            price: getProductPrice(),
            image: selectedProduct.image,
            size: size,
            color: getSelectedColor(),
            quantity: 1
        });
        saveCart(cart);
    }
    window.location.href = "cart.html";
}
function toggleInfo(element) {
    const item = element.parentElement;
    item.classList.toggle("open");
    const symbol = element.querySelector("span");
    if (item.classList.contains("open")) {
        symbol.textContent = "-";
    } else {
        symbol.textContent = "+";
    }
}