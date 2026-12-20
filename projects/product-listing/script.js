
// Product data
const products = [
    {
        name: "Wireless Headphones",
        category: "electronics",
        price: 1499,
        rating: 4.5,
        icon: "🎧"
    },
    {
        name: "Smart Watch",
        category: "electronics",
        price: 2499,
        rating: 4.7,
        icon: "⌚"
    },
    {
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 999,
        rating: 4.2,
        icon: "🔊"
    },
    {
        name: "Casual T-Shirt",
        category: "fashion",
        price: 599,
        rating: 4.1,
        icon: "👕"
    },
    {
        name: "Running Shoes",
        category: "fashion",
        price: 1799,
        rating: 4.6,
        icon: "👟"
    },
    {
        name: "Backpack",
        category: "fashion",
        price: 899,
        rating: 4.3,
        icon: "🎒"
    },
    {
        name: "Sunglasses",
        category: "accessories",
        price: 499,
        rating: 4.0,
        icon: "🕶️"
    },
    {
        name: "Wrist Watch",
        category: "accessories",
        price: 1299,
        rating: 4.8,
        icon: "⌚"
    },
    {
        name: "Wallet",
        category: "accessories",
        price: 399,
        rating: 4.2,
        icon: "👛"
    }
];

// Get HTML elements
const categoryFilter =
    document.getElementById("categoryFilter");

const maxPriceInput =
    document.getElementById("maxPrice");

const sortFilter =
    document.getElementById("sortFilter");

const productContainer =
    document.getElementById("productContainer");

const resultCount =
    document.getElementById("resultCount");

// Display products
function displayProducts() {

    const selectedCategory = categoryFilter.value;
    const maxPrice = maxPriceInput.value;
    const sortValue = sortFilter.value;

    // Filter products
    let filteredProducts = products.filter(function (product) {

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesPrice =
            maxPrice === "" ||
            product.price <= Number(maxPrice);

        return matchesCategory && matchesPrice;
    });

    // Sort products
    if (sortValue === "price-low") {
        filteredProducts.sort(function (a, b) {
            return a.price - b.price;
        });
    }

    else if (sortValue === "price-high") {
        filteredProducts.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    else if (sortValue === "rating-high") {
        filteredProducts.sort(function (a, b) {
            return b.rating - a.rating;
        });
    }

    // Clear previous products
    productContainer.innerHTML = "";

    resultCount.textContent =
        filteredProducts.length + " products found";

    // Show message if no products match
    if (filteredProducts.length === 0) {
        const message = document.createElement("p");
        message.className = "no-products";
        message.textContent =
            "No products found. Try changing your filters.";

        productContainer.appendChild(message);
        return;
    }

    // Create product cards
    filteredProducts.forEach(function (product) {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.icon;

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent =
            "₹" + product.price.toLocaleString("en-IN");

        const rating = document.createElement("p");
        rating.className = "product-rating";
        rating.textContent =
            "★ " + product.rating + " / 5";

        card.appendChild(image);
        card.appendChild(category);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(rating);

        productContainer.appendChild(card);
    });
}

// Run filters whenever the user changes an option
categoryFilter.addEventListener("change", displayProducts);
maxPriceInput.addEventListener("input", displayProducts);
sortFilter.addEventListener("change", displayProducts);

// Show all products when page opens
displayProducts();
