// Cart Utility
const Cart = {
    getItems: () => {
        return JSON.parse(localStorage.getItem("cart")) || [];
    },

    addToCart: (book) => {
        const cart = Cart.getItems();
        const existingItem = cart.find(item => item.id === book.id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cart.push({ ...book, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        Cart.updateBadge();

        // Show a custom notification instead of a blocking alert
        Cart.showToast(`${book.title} added to cart!`);
    },

    updateQuantity: (index, delta) => {
        const cart = Cart.getItems();
        if (cart[index]) {
            cart[index].quantity = (cart[index].quantity || 1) + delta;
            if (cart[index].quantity < 1) {
                cart.splice(index, 1);
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            Cart.updateBadge();
            return true;
        }
        return false;
    },

    removeFromCart: (index) => {
        const cart = Cart.getItems();
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        Cart.updateBadge();
    },

    clearCart: () => {
        localStorage.removeItem("cart");
        Cart.updateBadge();
    },

    getTotal: () => {
        const cart = Cart.getItems();
        return cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
    },

    updateBadge: () => {
        const cart = Cart.getItems();
        const badge = document.getElementById("cart-count");
        if (badge) {
            const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? "inline-block" : "none";
        }
    },

    showToast: (message) => {
        const toast = document.createElement("div");
        toast.className = "cart-toast";
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add("show"), 100);
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
};

// Initialize badge on load
document.addEventListener("DOMContentLoaded", () => {
    Cart.updateBadge();
});
