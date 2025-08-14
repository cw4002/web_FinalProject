let cart = JSON.parse(localStorage.getItem("cart")) || [];
let quizScores = JSON.parse(localStorage.getItem("quizScores")) || {}; // Stores { bookId: score }

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartItemsContainer || !totalElement) return;

    // If cart is empty, show a message
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">Your cart is empty!</td>
            </tr>
        `;
        totalElement.textContent = "0";
        return;
    }

    // Render cart items
    cartItemsContainer.innerHTML = cart
        .map((item) => {
            const discountPerItem = item.price * (item.discount || 0); // Discount per item
            const totalDiscount = discountPerItem * item.quantity; // Total discount for the item
            const discountedPrice = item.price - discountPerItem;
            const subtotal = discountedPrice * item.quantity;

            return `
            <tr>
                <td><img src="${item.image}" alt="${item.title}" style="width: 50px; height: auto; border-radius: 5px;"></td>
                <td>${item.title}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}" class="form-control quantity-selector" data-id="${item.id}" style="width: 80px;">
                </td>
                <td>$${totalDiscount.toFixed(2)} (${(item.discount || 0) * 100}%)</td>
                <td>$${subtotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm delete-item" data-id="${item.id}">Delete</button>
                </td>
            </tr>
        `;
        })
        .join("");

    // Calculate total price
    const total = cart.reduce((acc, item) => {
        const discountPerItem = item.price * (item.discount || 0);
        const discountedPrice = item.price - discountPerItem;
        return acc + discountedPrice * item.quantity;
    }, 0);
    totalElement.textContent = `Total: $${total.toFixed(2)}`;
  

    // Add event listeners for quantity selectors
    document.querySelectorAll(".quantity-selector").forEach((input) => {
        input.addEventListener("change", (e) => {
            const id = parseInt(e.target.getAttribute("data-id"));
            const newQuantity = parseInt(e.target.value);
            if (newQuantity > 0) {
                const cartItem = cart.find((item) => item.id === id);
                cartItem.quantity = newQuantity;
                localStorage.setItem("cart", JSON.stringify(cart));
                updateCartDisplay();
            } else {
                alert("Quantity must be at least 1.");
                e.target.value = cart.find((item) => item.id === id).quantity;
            }
        });
    });

    // Add event listeners for delete buttons
    document.querySelectorAll(".delete-item").forEach((button) => {
        button.addEventListener("click", (e) => {
            const id = parseInt(button.getAttribute("data-id"));
            cart = cart.filter((item) => item.id !== id);
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartDisplay();
        });
    });
}
function showNotification(message) {
    // Create or select the notification element
    let notification = document.getElementById("notification");
    if (!notification) {
        notification = document.createElement("div");
        notification.id = "notification";
        notification.style.position = "fixed";
        notification.style.top = "0";
        notification.style.left = "0";
        notification.style.width = "100%";
        notification.style.padding = "10px";
        notification.style.backgroundColor = "#aa7643"; 
        notification.style.color = "#fff";
        notification.style.textAlign = "center";
        notification.style.fontSize = "1rem";
        notification.style.zIndex = "1000";
        document.body.appendChild(notification);
    }

    // Set the message and show the notification
    notification.textContent = message;
    notification.style.display = "block";

    // Hide the notification after 3 seconds
    setTimeout(() => {
        notification.style.display = "none";
    }, 3000);
}

function addToCart(bookId) {
    const quantityInput = document.querySelector(`input[data-book="${bookId}"]`);
    const quantity = parseInt(quantityInput.value);

    if (quantity <= 0 || isNaN(quantity)) {
        alert("Please enter a valid quantity.");
        return;
    }

    const books = [
        { id: 1, title: "When Breath Becomes Air", price: 12, image: "img/book1.jpeg" },
        { id: 2, title: "On Earth We're Briefly Gorgeous", price: 12, image: "img/book2.jpeg" },
        { id: 3, title: "Breast and Eggs", price: 15, image: "img/book3.jpeg" },
        { id: 4, title: "The Body Keeps the Score", price: 14, image: "img/book4.jpeg" },
        { id: 5, title: "On Tyranny", price: 13, image: "img/book5.jpeg" },
        { id: 6, title: "Wicked", price: 15, image: "img/book6.jpg" },
    ];

    const book = books.find((b) => b.id === bookId);
    const existingItem = cart.find((item) => item.id === bookId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...book, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Show notification
    showNotification(`You've added ${quantity} copy/copies of "${book.title}" to your cart!`);
    updateCartDisplay();
}

// Add to Cart buttons on the collection page
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const bookId = parseInt(button.getAttribute("data-book"));
        addToCart(bookId);
    });
});

// Initialize cart display on the shopping cart page
if (document.getElementById("cart-items")) {
    updateCartDisplay();
}

let checkout = document.getElementById("checkout");
checkout.addEventListener("click", function() {
    window.location.href = "checkout.html";
});

