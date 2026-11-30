/**
 * FoodOrder - Complete Client-Side Application Engine
 * Supports: Restaurants, Categories, Menus, Modals, Full Cart Drawer & Checkout,
 * Promo codes, Live Order Tracking, Reordering, Saved Addresses, Profiles,
 * Multi-role Auth (Customer, Restaurant Owner, Admin), and Dashboard CRUD.
 */

// Initial Seed Data
const DEFAULT_RESTAURANTS = [
  {
    id: 1,
    name: "Golden Crust Pizza",
    category: "Pizza",
    rating: 4.8,
    reviewsCount: 142,
    deliveryTime: "25-35 mins",
    minOrder: "$12.00",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
    description: "Authentic wood-fired Neapolitan pizzas crafted with imported mozzarella & fresh basil.",
    menu: [
      { id: 101, name: "Artisan Margherita", category: "Pizza", price: 13.99, description: "San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil, extra virgin olive oil.", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&auto=format&fit=crop&q=80", rating: 4.9 },
      { id: 102, name: "Spicy Pepperoni Diablo", category: "Pizza", price: 16.49, description: "Crisp pepperoni cups, hot honey drizzle, fresh jalapeño and smoked provolone.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&auto=format&fit=crop&q=80", rating: 4.8 },
      { id: 103, name: "Truffle Mushroom Melt", category: "Pizza", price: 17.99, description: "Wild forest mushrooms, white truffle cream, caramelized onions, fresh thyme.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&auto=format&fit=crop&q=80", rating: 4.7 },
      { id: 104, name: "Cheesy Garlic Knots", category: "Desserts", price: 6.99, description: "Baked fresh to order with roasted garlic butter, parsley & parmesan marinara dip.", image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=400&auto=format&fit=crop&q=80", rating: 4.6 }
    ]
  },
  {
    id: 2,
    name: "Burger Craft & Shakes",
    category: "Burgers",
    rating: 4.7,
    reviewsCount: 98,
    deliveryTime: "20-30 mins",
    minOrder: "$10.00",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    description: "Smashed Black Angus prime burgers, golden brioche buns, and house secret sauces.",
    menu: [
      { id: 201, name: "The Double Smashed Angus", category: "Burgers", price: 12.99, description: "Two 100% prime patties, double aged cheddar, grilled onion relish, secret aioli.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80", rating: 4.9 },
      { id: 202, name: "Crispy Buttermilk Chicken Burger", category: "Burgers", price: 11.49, description: "24hr herb-brined crispy chicken breast, spicy coleslaw, sweet dill pickles.", image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=400&auto=format&fit=crop&q=80", rating: 4.8 },
      { id: 203, name: "Loaded Truffle Fries", category: "Salads", price: 6.49, description: "Crisp hand-cut potato fries, white truffle oil, grated parmesan, chives.", image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=400&auto=format&fit=crop&q=80", rating: 4.6 },
      { id: 204, name: "Salted Caramel Shake", category: "Beverages", price: 5.99, description: "Vanilla custard milkshake blended with homemade sea salt caramel swirl.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop&q=80", rating: 4.9 }
    ]
  },
  {
    id: 3,
    name: "Sakura Blossom Sushi Bar",
    category: "Sushi",
    rating: 4.9,
    reviewsCount: 215,
    deliveryTime: "30-45 mins",
    minOrder: "$15.00",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80",
    description: "Freshly sliced sashimi grade salmon, handcrafted maki rolls, and nigiri platters.",
    menu: [
      { id: 301, name: "Dragon Roll Special", category: "Sushi", price: 15.99, description: "Tempura shrimp, cucumber wrapped with avocado slices, glazed unagi sauce & tobiko.", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&auto=format&fit=crop&q=80", rating: 4.9 },
      { id: 302, name: "Spicy Salmon Crunch Roll", category: "Sushi", price: 13.50, description: "Atlantic salmon, sriracha mayo, scallions, tempura flakes, sesame seeds.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&auto=format&fit=crop&q=80", rating: 4.8 },
      { id: 303, name: "Sashimi Deluxe Platter", category: "Sushi", price: 21.99, description: "9 pieces of premium tuna, salmon, and yellowtail with pickled ginger & wasabi.", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&auto=format&fit=crop&q=80", rating: 5.0 }
    ]
  },
  {
    id: 4,
    name: "Tokyo Ramen & Noodle House",
    category: "Noodles",
    rating: 4.7,
    reviewsCount: 165,
    deliveryTime: "25-35 mins",
    minOrder: "$12.00",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80",
    description: "Rich 16-hour simmered pork bone tonkotsu broth with springy noodles.",
    menu: [
      { id: 401, name: "Signature Tonkotsu Ramen", category: "Noodles", price: 14.50, description: "Rich bone broth, tender chashu pork belly, soft-boiled ajitsuke egg, woodear mushrooms.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&auto=format&fit=crop&q=80", rating: 4.9 },
      { id: 402, name: "Spicy Miso Dan Dan Noodles", category: "Noodles", price: 13.99, description: "Handmade wheat noodles in spicy sesame miso chili broth with minced chicken.", image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&auto=format&fit=crop&q=80", rating: 4.7 }
    ]
  },
  {
    id: 5,
    name: "Green Garden & Bowls",
    category: "Salads",
    rating: 4.6,
    reviewsCount: 84,
    deliveryTime: "15-25 mins",
    minOrder: "$10.00",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80",
    description: "Farm-to-table organic power bowls, tossed artisan salads and cold-pressed juices.",
    menu: [
      { id: 501, name: "Mediterranean Quinoa Bowl", category: "Salads", price: 11.99, description: "Organic quinoa, kalamata olives, crisp cucumbers, feta crumble, lemon-herb dressing.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop&q=80", rating: 4.8 },
      { id: 502, name: "Avocado Crunch Caesar", category: "Salads", price: 10.99, description: "Romaine lettuce, shaved parmesan, garlic croutons, avocado and light caesar sauce.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&auto=format&fit=crop&q=80", rating: 4.6 }
    ]
  },
  {
    id: 6,
    name: "Sweet Dreams Patisserie",
    category: "Desserts",
    rating: 4.9,
    reviewsCount: 190,
    deliveryTime: "20-30 mins",
    minOrder: "$8.00",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    description: "Handcrafted Belgian chocolate lava cakes, French macarons, and refreshing fruit teas.",
    menu: [
      { id: 601, name: "Molten Chocolate Lava Cake", category: "Desserts", price: 7.99, description: "Warm Valrhona chocolate cake with molten flowing center and Madagascar vanilla cream.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop&q=80", rating: 5.0 },
      { id: 602, name: "Iced Passionfruit Lemonade", category: "Beverages", price: 4.99, description: "Real passionfruit pulp, freshly squeezed lemons, mint leaves and cane sugar.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&auto=format&fit=crop&q=80", rating: 4.7 }
    ]
  }
];

// Available Promo Codes
const VALID_PROMOS = {
  "FOOD10": { discountPercent: 10, minSpend: 15, desc: "10% off on orders above $15" },
  "GOLD20": { discountPercent: 20, minSpend: 25, desc: "20% off on orders above $25" },
  "INTERN50": { discountPercent: 50, minSpend: 20, desc: "Special 50% discount for demo evaluation!" }
};

// Backend REST API Configuration
const BACKEND_API = "http://localhost:5000/api";

const BackendSync = {
  async checkHealth() {
    try {
      const res = await fetch(`${BACKEND_API}/health`, { signal: AbortSignal.timeout(2000) });
      return res.ok;
    } catch (e) {
      return false;
    }
  },
  async syncOrderToBackend(order) {
    try {
      await fetch(`${BACKEND_API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
        signal: AbortSignal.timeout(3000)
      });
      console.log("Order synced to backend server:", order.id);
    } catch (e) {
      console.warn("Backend server not responding, stored in local storage.");
    }
  },
  async updateOrderStatusOnBackend(orderId, status) {
    try {
      await fetch(`${BACKEND_API}/orders/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderId, status: status }),
        signal: AbortSignal.timeout(3000)
      });
    } catch (e) {
      // fallback to local
    }
  }
};

// State Manager with LocalStorage fallback
const AppState = {
  getRestaurants() {
    const data = localStorage.getItem("foodorder_restaurants");
    if (!data) {
      localStorage.setItem("foodorder_restaurants", JSON.stringify(DEFAULT_RESTAURANTS));
      return DEFAULT_RESTAURANTS;
    }
    return JSON.parse(data);
  },
  saveRestaurants(data) {
    localStorage.setItem("foodorder_restaurants", JSON.stringify(data));
  },
  getCart() {
    return JSON.parse(localStorage.getItem("foodorder_cart") || "[]");
  },
  saveCart(cart) {
    localStorage.setItem("foodorder_cart", JSON.stringify(cart));
    UI.updateCartBadge();
  },
  getOrders() {
    return JSON.parse(localStorage.getItem("foodorder_orders") || "[]");
  },
  saveOrders(orders) {
    localStorage.setItem("foodorder_orders", JSON.stringify(orders));
  },
  getUser() {
    const user = localStorage.getItem("foodorder_user");
    return user ? JSON.parse(user) : {
      name: "Alex Morgan",
      email: "alex@example.com",
      role: "Customer", // 'Customer', 'Restaurant Owner', or 'Admin'
      phone: "+1 (555) 349-8201",
      addresses: ["742 Evergreen Terrace, Springfield", "Flat 4B, Baker St, London"]
    };
  },
  saveUser(user) {
    localStorage.setItem("foodorder_user", JSON.stringify(user));
    UI.renderUserStatus();
  },
  getPromo() {
    return JSON.parse(localStorage.getItem("foodorder_active_promo") || "null");
  },
  setPromo(promo) {
    localStorage.setItem("foodorder_active_promo", JSON.stringify(promo));
  }
};

// UI and Interactivity Engine
const UI = {
  activeCategory: "All",
  activeSearch: "",
  activeRestaurant: null,

  init() {
    this.setupTheme();
    this.updateCartBadge();
    this.renderUserStatus();
    this.renderCategoriesBar();
    this.renderRestaurants();
    this.setupEventListeners();

    // Check if URL has direct restaurant parameter or order parameter
    const params = new URLSearchParams(window.location.search);
    if (params.get("order")) {
      this.openOrderTracking(params.get("order"));
    }
    if (params.get("restaurant")) {
      const rest = AppState.getRestaurants().find(r => r.id === Number(params.get("restaurant")));
      if (rest) this.openRestaurantModal(rest);
    }
  },

  setupTheme() {
    const savedTheme = localStorage.getItem("foodorder_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.innerHTML = savedTheme === "dark" ? "☀️" : "🌙";
      themeBtn.title = savedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const nextTheme = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("foodorder_theme", nextTheme);
    this.setupTheme();
    this.showToast(`Switched to ${nextTheme} mode!`, "info");
  },

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container") || (() => {
      const el = document.createElement("div");
      el.id = "toast-container";
      el.className = "toast-container";
      document.body.appendChild(el);
      return el;
    })();

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "success" ? "✅" : (type === "error" ? "❌" : "🔔");
    toast.innerHTML = `<span style="font-size:1.2rem;">${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(40px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  updateCartBadge() {
    const cart = AppState.getCart();
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const badge = document.getElementById("nav-cart-badge");
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? "flex" : "none";
    }
  },

  renderUserStatus() {
    const user = AppState.getUser();
    const pill = document.getElementById("user-pill");
    const roleEl = document.getElementById("dashboard-nav-link");
    if (pill) {
      pill.innerHTML = `
        <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
        <span>${user.name.split(" ")[0]}</span>
        <span class="role-badge">${user.role}</span>
      `;
    }
    // Show dashboard link for Admin or Restaurant Owner
    if (roleEl) {
      if (user.role === "Admin" || user.role === "Restaurant Owner") {
        roleEl.style.display = "inline-flex";
      } else {
        roleEl.style.display = "none";
      }
    }
  },

  renderCategoriesBar() {
    const categories = [
      { id: "All", name: "All Foods", icon: "🍽️" },
      { id: "Pizza", name: "Pizza", icon: "🍕" },
      { id: "Burgers", name: "Burgers", icon: "🍔" },
      { id: "Sushi", name: "Sushi", icon: "🍣" },
      { id: "Noodles", name: "Noodles", icon: "🍜" },
      { id: "Salads", name: "Salads", icon: "🥗" },
      { id: "Desserts", name: "Desserts", icon: "🍰" },
      { id: "Beverages", name: "Beverages", icon: "🍹" }
    ];

    const container = document.getElementById("categories-bar");
    if (!container) return;

    container.innerHTML = categories.map(cat => `
      <div class="category-chip ${this.activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
      </div>
    `).join("");

    container.querySelectorAll(".category-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        this.activeCategory = chip.dataset.cat;
        this.renderCategoriesBar();
        this.renderRestaurants();
      });
    });
  },

  renderRestaurants() {
    const container = document.getElementById("restaurants-grid");
    if (!container) return;

    let list = AppState.getRestaurants();

    // Category filter
    if (this.activeCategory !== "All") {
      list = list.filter(r => r.category === this.activeCategory || r.menu.some(m => m.category === this.activeCategory));
    }

    // Search filter
    if (this.activeSearch.trim()) {
      const q = this.activeSearch.toLowerCase();
      list = list.filter(r => 
        r.name.toLowerCase().includes(q) || 
        r.description.toLowerCase().includes(q) ||
        r.menu.some(m => m.name.toLowerCase().includes(q))
      );
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: var(--surface); border-radius: var(--radius-md); border: 1px dashed var(--surface-border);">
          <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</p>
          <h3>No matching restaurants or food items found</h3>
          <p style="color: var(--text-muted); margin-top: 0.5rem;">Try choosing a different category or clearing your search term.</p>
          <button class="btn btn-primary" style="margin-top: 1rem;" onclick="UI.clearFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(r => `
      <div class="restaurant-card" onclick="UI.openRestaurantModalById(${r.id})">
        <div class="card-img-wrap">
          <img src="${r.image}" alt="${r.name}" loading="lazy" />
          <span class="card-tag">${r.category}</span>
          <span class="card-rating">⭐ ${r.rating}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${r.name}</h3>
          <p class="card-desc">${r.description}</p>
          <div class="card-footer">
            <span>⏱️ <strong>${r.deliveryTime}</strong></span>
            <span>💰 Min: <strong>${r.minOrder}</strong></span>
            <span style="color: var(--primary); font-weight: 700;">View Menu →</span>
          </div>
        </div>
      </div>
    `).join("");
  },

  clearFilters() {
    this.activeCategory = "All";
    this.activeSearch = "";
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";
    this.renderCategoriesBar();
    this.renderRestaurants();
  },

  openRestaurantModalById(id) {
    const restaurant = AppState.getRestaurants().find(r => r.id === id);
    if (restaurant) this.openRestaurantModal(restaurant);
  },

  openRestaurantModal(restaurant) {
    this.activeRestaurant = restaurant;
    const modal = document.getElementById("restaurant-modal");
    const title = document.getElementById("rest-modal-title");
    const body = document.getElementById("rest-modal-body");

    title.textContent = restaurant.name;

    body.innerHTML = `
      <div style="position: relative; height: 220px; border-radius: var(--radius-md); overflow: hidden; margin-bottom: 1.5rem;">
        <img src="${restaurant.image}" style="width: 100%; height: 100%; object-fit: cover;" />
        <div style="position: absolute; bottom: 0; inset-inline: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); padding: 1rem; color: white;">
          <h2 style="font-size: 1.6rem;">${restaurant.name}</h2>
          <p style="font-size: 0.9rem; opacity: 0.9;">⭐ ${restaurant.rating} (${restaurant.reviewsCount} reviews) • ${restaurant.category} • Delivery in ${restaurant.deliveryTime}</p>
        </div>
      </div>

      <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem; overflow-x: auto; padding-bottom: 0.5rem;">
        <button class="btn btn-sm btn-primary menu-filter-btn" data-filter="All">All Menu (${restaurant.menu.length})</button>
        ${[...new Set(restaurant.menu.map(m => m.category))].map(cat => `
          <button class="btn btn-sm btn-secondary menu-filter-btn" data-filter="${cat}">${cat}</button>
        `).join("")}
      </div>

      <div id="restaurant-menu-items" style="display: flex; flex-direction: column; gap: 1rem;">
        ${this.renderMenuItemsHtml(restaurant.menu, restaurant)}
      </div>

      <!-- Rating & Review Section -->
      <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--surface-border);">
        <h3 style="margin-bottom: 1rem;">Customer Reviews & Ratings</h3>
        <div style="background: var(--bg); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
          <p style="font-weight: 700; margin-bottom: 0.5rem;">Leave a Review for ${restaurant.name}</p>
          <div style="display: flex; gap: 0.5rem; margin-bottom: 0.8rem;" id="star-rating-select">
            ${[1, 2, 3, 4, 5].map(star => `
              <span class="star-btn" data-value="${star}" style="font-size: 1.4rem; cursor: pointer; color: ${star <= 5 ? '#F59E0B' : '#ccc'};">★</span>
            `).join("")}
          </div>
          <input type="text" id="review-comment-input" class="form-control" placeholder="Share your experience (e.g. Delicious pizza, arrived hot!)..." style="margin-bottom: 0.8rem;" />
          <button class="btn btn-primary btn-sm" onclick="UI.submitReview(${restaurant.id})">Post Review</button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.8rem;">
          <div style="padding: 0.8rem; background: var(--surface); border: 1px solid var(--surface-border); border-radius: var(--radius-sm);">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">
              <strong>Sarah W.</strong>
              <span>⭐⭐⭐⭐⭐ Yesterday</span>
            </div>
            <p style="font-size: 0.95rem;">Absolutely incredible quality! Best food experience on the platform hands down.</p>
          </div>
          <div style="padding: 0.8rem; background: var(--surface); border: 1px solid var(--surface-border); border-radius: var(--radius-sm);">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">
              <strong>David K.</strong>
              <span>⭐⭐⭐⭐ 3 days ago</span>
            </div>
            <p style="font-size: 0.95rem;">Fast delivery and warm packaging. The spicy sauce is heavenly.</p>
          </div>
        </div>
      </div>
    `;

    // Menu category filter click handling
    body.querySelectorAll(".menu-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        body.querySelectorAll(".menu-filter-btn").forEach(b => {
          b.className = "btn btn-sm btn-secondary menu-filter-btn";
        });
        btn.className = "btn btn-sm btn-primary menu-filter-btn";
        const cat = btn.dataset.filter;
        const filteredMenu = cat === "All" ? restaurant.menu : restaurant.menu.filter(m => m.category === cat);
        document.getElementById("restaurant-menu-items").innerHTML = this.renderMenuItemsHtml(filteredMenu, restaurant);
      });
    });

    modal.classList.add("open");
  },

  renderMenuItemsHtml(items, restaurant) {
    return items.map(item => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: var(--bg); border: 1px solid var(--surface-border); border-radius: var(--radius-md); gap: 1rem;">
        <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-sm);" />
        <div style="flex: 1;">
          <h4 style="font-size: 1.05rem; margin-bottom: 0.2rem;">${item.name}</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.4rem;">${item.description}</p>
          <div style="display: flex; align-items: center; gap: 0.8rem;">
            <span style="font-weight: 800; color: var(--primary); font-size: 1.1rem;">$${item.price.toFixed(2)}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">⭐ ${item.rating || 4.8}</span>
          </div>
        </div>
        <div>
          <button class="btn btn-primary btn-sm" onclick="UI.addToCart(${restaurant.id}, ${item.id})">
            + Add to Cart
          </button>
        </div>
      </div>
    `).join("");
  },

  submitReview(restaurantId) {
    const input = document.getElementById("review-comment-input");
    if (!input || !input.value.trim()) {
      this.showToast("Please write a quick comment before submitting!", "warning");
      return;
    }
    this.showToast("Thank you for your rating & review!", "success");
    input.value = "";
  },

  addToCart(restaurantId, itemId) {
    const restaurants = AppState.getRestaurants();
    const rest = restaurants.find(r => r.id === restaurantId);
    if (!rest) return;
    const item = rest.menu.find(m => m.id === itemId);
    if (!item) return;

    let cart = AppState.getCart();

    // Check if adding from a different restaurant
    if (cart.length > 0 && cart[0].restaurantId !== restaurantId) {
      if (!confirm(`Your cart currently has items from "${cart[0].restaurantName}". Clear cart and start a new order from "${rest.name}"?`)) {
        return;
      }
      cart = [];
    }

    const existing = cart.find(c => c.itemId === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        itemId: item.id,
        restaurantId: rest.id,
        restaurantName: rest.name,
        name: item.name,
        price: item.price,
        image: item.image,
        qty: 1
      });
    }

    AppState.saveCart(cart);
    this.showToast(`Added ${item.name} to cart!`, "success");
    this.renderCartDrawer();
  },

  openCartDrawer() {
    this.renderCartDrawer();
    document.getElementById("cart-drawer-overlay").classList.add("open");
    document.getElementById("cart-drawer").classList.add("open");
  },

  closeCartDrawer() {
    document.getElementById("cart-drawer-overlay").classList.remove("open");
    document.getElementById("cart-drawer").classList.remove("open");
  },

  renderCartDrawer() {
    const cart = AppState.getCart();
    const container = document.getElementById("cart-drawer-items");
    const subtotalEl = document.getElementById("cart-drawer-subtotal");
    const discountEl = document.getElementById("cart-drawer-discount");
    const totalEl = document.getElementById("cart-drawer-total");
    const promoEl = document.getElementById("applied-promo-info");

    if (cart.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <p style="font-size: 3rem; margin-bottom: 1rem;">🛒</p>
          <h3>Your cart is empty</h3>
          <p style="color: var(--text-muted); margin-top: 0.5rem;">Explore our delicious restaurants and add your favorite meals.</p>
        </div>
      `;
      subtotalEl.textContent = "$0.00";
      discountEl.textContent = "-$0.00";
      totalEl.textContent = "$0.00";
      if (promoEl) promoEl.style.display = "none";
      return;
    }

    container.innerHTML = cart.map(item => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p style="font-size: 0.8rem; color: var(--text-muted);">${item.restaurantName}</p>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="qty-control">
          <button onclick="UI.updateCartQty(${item.itemId}, -1)">−</button>
          <span style="font-weight: 700; padding: 0 4px;">${item.qty}</span>
          <button onclick="UI.updateCartQty(${item.itemId}, 1)">+</button>
        </div>
      </div>
    `).join("");

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const activePromo = AppState.getPromo();
    let discount = 0;

    if (activePromo && subtotal >= activePromo.minSpend) {
      discount = (subtotal * activePromo.discountPercent) / 100;
      if (promoEl) {
        promoEl.style.display = "block";
        promoEl.innerHTML = `🎉 Code <strong>${activePromo.code}</strong> applied (${activePromo.discountPercent}% OFF) <button onclick="UI.removePromo()" style="background:none;border:none;color:var(--danger);cursor:pointer;font-weight:bold;margin-left:4px;">✕</button>`;
      }
    } else {
      if (promoEl) promoEl.style.display = "none";
    }

    const deliveryFee = 2.99;
    const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    discountEl.textContent = `-$${discount.toFixed(2)}`;
    totalEl.textContent = `$${finalTotal.toFixed(2)}`;
  },

  updateCartQty(itemId, delta) {
    let cart = AppState.getCart();
    const item = cart.find(c => c.itemId === itemId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(c => c.itemId !== itemId);
    }
    AppState.saveCart(cart);
    this.renderCartDrawer();
  },

  applyPromoCode() {
    const input = document.getElementById("promo-code-input");
    if (!input || !input.value.trim()) {
      this.showToast("Please enter a coupon code", "warning");
      return;
    }
    const code = input.value.trim().toUpperCase();
    const promo = VALID_PROMOS[code];

    if (!promo) {
      this.showToast("Invalid promo code! Try FOOD10, GOLD20, or INTERN50", "error");
      return;
    }

    const cart = AppState.getCart();
    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    if (subtotal < promo.minSpend) {
      this.showToast(`Minimum order amount for ${code} is $${promo.minSpend.toFixed(2)}`, "warning");
      return;
    }

    AppState.setPromo({ code, ...promo });
    this.showToast(`Coupon ${code} applied successfully!`, "success");
    input.value = "";
    this.renderCartDrawer();
  },

  removePromo() {
    AppState.setPromo(null);
    this.showToast("Promo code removed", "info");
    this.renderCartDrawer();
  },

  openCheckoutModal() {
    const cart = AppState.getCart();
    if (cart.length === 0) {
      this.showToast("Your cart is empty! Add food items first.", "warning");
      return;
    }

    this.closeCartDrawer();
    const modal = document.getElementById("checkout-modal");
    const summary = document.getElementById("checkout-order-summary");
    const user = AppState.getUser();

    // Populate user saved addresses
    const addressSelect = document.getElementById("checkout-address-select");
    if (addressSelect && user.addresses) {
      addressSelect.innerHTML = user.addresses.map(addr => `
        <option value="${addr}">${addr}</option>
      `).join("") + `<option value="new">+ Deliver to a new address...</option>`;
    }

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const activePromo = AppState.getPromo();
    const discount = (activePromo && subtotal >= activePromo.minSpend) ? (subtotal * activePromo.discountPercent) / 100 : 0;
    const finalTotal = subtotal - discount + 2.99;

    summary.innerHTML = `
      <div style="background: var(--bg); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--surface-border); margin-bottom: 1.25rem;">
        <h4 style="margin-bottom: 0.5rem;">Ordering from: ${cart[0].restaurantName}</h4>
        <p style="font-size: 0.9rem; color: var(--text-muted);">${cart.length} unique items (${cart.reduce((a,b)=>a+b.qty,0)} total)</p>
        <div style="margin-top: 0.5rem; font-weight: 800; font-size: 1.15rem; color: var(--primary);">
          Total Payable: $${finalTotal.toFixed(2)}
        </div>
      </div>
    `;

    modal.classList.add("open");
  },

  processCheckout(e) {
    e.preventDefault();
    const cart = AppState.getCart();
    if (cart.length === 0) return;

    const addressSelect = document.getElementById("checkout-address-select");
    const customAddressInput = document.getElementById("checkout-custom-address");
    let deliveryAddress = addressSelect.value;
    if (deliveryAddress === "new" && customAddressInput.value.trim()) {
      deliveryAddress = customAddressInput.value.trim();
    }

    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Credit Card";

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const activePromo = AppState.getPromo();
    const discount = (activePromo && subtotal >= activePromo.minSpend) ? (subtotal * activePromo.discountPercent) / 100 : 0;
    const total = subtotal - discount + 2.99;

    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      restaurantName: cart[0].restaurantName,
      restaurantId: cart[0].restaurantId,
      items: [...cart],
      total: total,
      deliveryAddress: deliveryAddress,
      paymentMethod: paymentMethod,
      status: "Pending", // Pending -> Preparing -> Out for Delivery -> Delivered
      timeline: [
        { status: "Pending", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), done: true }
      ]
    };

    const orders = AppState.getOrders();
    orders.unshift(newOrder);
    AppState.saveOrders(orders);

    // Sync to Backend Server (if running)
    BackendSync.syncOrderToBackend(newOrder);

    // Clear cart and promo
    AppState.saveCart([]);
    AppState.setPromo(null);

    // Close checkout modal
    document.getElementById("checkout-modal").classList.remove("open");

    // Simulated email confirmation
    this.showToast(`Order #${orderId} confirmed! Check your order tracking.`, "success");

    // Open Tracking view
    this.openOrderTracking(orderId);

    // Simulate order progress in background
    this.simulateOrderProgression(orderId);
  },

  simulateOrderProgression(orderId) {
    const statuses = ["Preparing", "Out for Delivery", "Delivered"];
    let stepIndex = 0;

    const interval = setInterval(() => {
      const orders = AppState.getOrders();
      const order = orders.find(o => o.id === orderId);
      if (!order || stepIndex >= statuses.length) {
        clearInterval(interval);
        return;
      }

      order.status = statuses[stepIndex];
      order.timeline.push({
        status: statuses[stepIndex],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        done: true
      });
      AppState.saveOrders(orders);

      this.showToast(`Order #${order.id} update: Status changed to "${order.status}"!`, "info");

      // If tracking modal is open for this order, refresh it
      const currentModalOrder = document.getElementById("tracking-order-id")?.textContent;
      if (currentModalOrder === orderId) {
        this.renderTrackingModalContent(order);
      }

      stepIndex++;
    }, 7000); // changes status every 7 seconds for interactive demonstration
  },

  openOrderTracking(orderId) {
    const orders = AppState.getOrders();
    const order = orders.find(o => o.id === orderId) || orders[0];
    const modal = document.getElementById("order-tracking-modal");

    if (!order) {
      this.showToast("No active orders found. Place an order first!", "info");
      return;
    }

    this.renderTrackingModalContent(order);
    modal.classList.add("open");
  },

  renderTrackingModalContent(order) {
    document.getElementById("tracking-order-id").textContent = order.id;
    const body = document.getElementById("tracking-modal-body");

    const steps = [
      { name: "Pending", label: "Order Placed", icon: "⏳" },
      { name: "Preparing", label: "Kitchen Preparing", icon: "🍳" },
      { name: "Out for Delivery", label: "Out for Delivery", icon: "🛵" },
      { name: "Delivered", label: "Delivered & Enjoyed", icon: "✅" }
    ];

    const currentIdx = steps.findIndex(s => s.name === order.status);

    body.innerHTML = `
      <div style="background: var(--bg); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--surface-border); margin-bottom: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <h3 style="color: var(--primary);">${order.restaurantName}</h3>
          <span class="role-badge" style="background: var(--success); font-size: 0.85rem;">${order.status}</span>
        </div>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Ordered on: ${order.date} • Paid via ${order.paymentMethod}</p>
        <p style="font-size: 0.95rem; margin-top: 0.5rem;">📍 <strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
      </div>

      <!-- Real-time Progress Bar -->
      <div class="status-timeline">
        ${steps.map((step, idx) => {
          let stateClass = "";
          if (idx < currentIdx) stateClass = "completed";
          else if (idx === currentIdx) stateClass = "active";
          return `
            <div class="timeline-step ${stateClass}">
              <div class="step-node">${step.icon}</div>
              <div class="step-label">${step.label}</div>
            </div>
          `;
        }).join("")}
      </div>

      <div style="margin-top: 2rem;">
        <h4 style="margin-bottom: 0.8rem;">Ordered Items (${order.items.length})</h4>
        <div style="display: flex; flex-direction: column; gap: 0.6rem;">
          ${order.items.map(item => `
            <div style="display: flex; justify-content: space-between; font-size: 0.95rem; border-bottom: 1px dashed var(--surface-border); padding-bottom: 0.4rem;">
              <span>${item.qty}x ${item.name}</span>
              <span style="font-weight: 700;">$${(item.price * item.qty).toFixed(2)}</span>
            </div>
          `).join("")}
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 800; margin-top: 1rem; color: var(--text);">
          <span>Total Paid</span>
          <span>$${order.total.toFixed(2)}</span>
        </div>
      </div>
    `;
  },

  openOrderHistoryModal() {
    const modal = document.getElementById("order-history-modal");
    const container = document.getElementById("order-history-container");
    const orders = AppState.getOrders();

    if (orders.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <p style="font-size: 3rem; margin-bottom: 1rem;">📜</p>
          <h3>No past orders yet</h3>
          <p style="color: var(--text-muted); margin-top: 0.5rem;">Once you checkout an order, you can view details and easily re-order with 1-click.</p>
        </div>
      `;
    } else {
      container.innerHTML = orders.map(o => `
        <div style="background: var(--bg); border: 1px solid var(--surface-border); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1rem; box-shadow: var(--shadow-sm);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <div>
              <h4 style="font-size: 1.1rem;">${o.restaurantName}</h4>
              <span style="font-size: 0.85rem; color: var(--text-muted);">${o.date} • #${o.id}</span>
            </div>
            <span class="role-badge" style="background: ${o.status === 'Delivered' ? 'var(--success)' : 'var(--primary)'}">${o.status}</span>
          </div>

          <p style="font-size: 0.9rem; margin-bottom: 0.8rem; color: var(--text-muted);">
            ${o.items.map(i => `${i.qty}x ${i.name}`).join(", ")}
          </p>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--surface-border); padding-top: 0.8rem;">
            <span style="font-weight: 800; font-size: 1.05rem;">$${o.total.toFixed(2)}</span>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-sm btn-secondary" onclick="UI.openOrderTracking('${o.id}')">Track</button>
              <button class="btn btn-sm btn-primary" onclick="UI.reorderItems('${o.id}')">🔄 Reorder</button>
            </div>
          </div>
        </div>
      `).join("");
    }

    modal.classList.add("open");
  },

  reorderItems(orderId) {
    const orders = AppState.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    AppState.saveCart([...order.items]);
    document.getElementById("order-history-modal").classList.remove("open");
    this.openCartDrawer();
    this.showToast(`Reordered items from ${order.restaurantName}!`, "success");
  },

  openProfileModal() {
    const modal = document.getElementById("profile-modal");
    const user = AppState.getUser();

    document.getElementById("prof-name-input").value = user.name;
    document.getElementById("prof-email-input").value = user.email;
    document.getElementById("prof-phone-input").value = user.phone;
    document.getElementById("prof-role-select").value = user.role;

    const addrContainer = document.getElementById("prof-addresses-list");
    addrContainer.innerHTML = user.addresses.map((a, i) => `
      <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg); padding: 0.6rem 0.9rem; border-radius: var(--radius-sm); border: 1px solid var(--surface-border); margin-bottom: 0.4rem;">
        <span style="font-size: 0.9rem;">📍 ${a}</span>
        <button onclick="UI.removeAddress(${i})" style="background:none;border:none;color:var(--danger);cursor:pointer;font-weight:bold;">✕</button>
      </div>
    `).join("");

    modal.classList.add("open");
  },

  saveProfile(e) {
    e.preventDefault();
    const user = AppState.getUser();
    user.name = document.getElementById("prof-name-input").value.trim();
    user.email = document.getElementById("prof-email-input").value.trim();
    user.phone = document.getElementById("prof-phone-input").value.trim();
    user.role = document.getElementById("prof-role-select").value;

    AppState.saveUser(user);
    this.showToast("Profile details updated successfully!", "success");
    document.getElementById("profile-modal").classList.remove("open");
  },

  addAddress() {
    const input = document.getElementById("new-address-input");
    if (!input || !input.value.trim()) return;

    const user = AppState.getUser();
    user.addresses.push(input.value.trim());
    AppState.saveUser(user);
    input.value = "";
    this.openProfileModal();
    this.showToast("New delivery address added!", "success");
  },

  removeAddress(index) {
    const user = AppState.getUser();
    user.addresses.splice(index, 1);
    AppState.saveUser(user);
    this.openProfileModal();
  },

  openAuthModal(isRegister = false) {
    const modal = document.getElementById("auth-modal");
    const loginView = document.getElementById("auth-login-view");
    const regView = document.getElementById("auth-register-view");

    if (isRegister) {
      loginView.style.display = "none";
      regView.style.display = "block";
    } else {
      loginView.style.display = "block";
      regView.style.display = "none";
    }

    modal.classList.add("open");
  },

  handleAuthSubmit(e, isRegister = false) {
    e.preventDefault();
    if (isRegister) {
      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const role = document.getElementById("reg-role").value;

      AppState.saveUser({
        name: name || "Demo User",
        email: email || "user@example.com",
        role: role,
        phone: "+1 (555) 019-2834",
        addresses: ["123 Innovation Way, Suite 400"]
      });
      this.showToast(`Account registered as ${role}!`, "success");
    } else {
      const email = document.getElementById("login-email").value.trim();
      const role = document.getElementById("login-role").value;
      const user = AppState.getUser();
      user.email = email;
      user.role = role;
      AppState.saveUser(user);
      this.showToast(`Logged in successfully as ${role}!`, "success");
    }

    document.getElementById("auth-modal").classList.remove("open");
  },

  openDashboardModal() {
    const modal = document.getElementById("dashboard-modal");
    const user = AppState.getUser();

    document.getElementById("dash-user-role").textContent = user.role;
    this.renderDashboardMenuTable();
    this.renderDashboardOrdersTable();

    modal.classList.add("open");
  },

  renderDashboardMenuTable() {
    const container = document.getElementById("dash-menu-table-body");
    const restaurants = AppState.getRestaurants();
    let allMenuItems = [];

    restaurants.forEach(r => {
      r.menu.forEach(m => {
        allMenuItems.push({ ...m, restId: r.id, restName: r.name });
      });
    });

    container.innerHTML = allMenuItems.map(item => `
      <tr style="border-bottom: 1px solid var(--surface-border);">
        <td style="padding: 0.75rem;"><img src="${item.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;" /></td>
        <td style="padding: 0.75rem; font-weight: 600;">${item.name}</td>
        <td style="padding: 0.75rem;">${item.restName}</td>
        <td style="padding: 0.75rem;">${item.category}</td>
        <td style="padding: 0.75rem; font-weight: 700; color: var(--primary);">$${item.price.toFixed(2)}</td>
        <td style="padding: 0.75rem;">
          <button class="btn btn-sm btn-danger" onclick="UI.deleteMenuItem(${item.restId}, ${item.id})">Delete</button>
        </td>
      </tr>
    `).join("");
  },

  renderDashboardOrdersTable() {
    const container = document.getElementById("dash-orders-table-body");
    const orders = AppState.getOrders();

    if (orders.length === 0) {
      container.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 2rem;">No customer orders placed yet.</td></tr>`;
      return;
    }

    container.innerHTML = orders.map(o => `
      <tr style="border-bottom: 1px solid var(--surface-border);">
        <td style="padding: 0.75rem; font-weight: 700;">#${o.id}</td>
        <td style="padding: 0.75rem;">${o.restaurantName}</td>
        <td style="padding: 0.75rem; font-weight: 700;">$${o.total.toFixed(2)}</td>
        <td style="padding: 0.75rem;">
          <select onchange="UI.updateDashboardOrderStatus('${o.id}', this.value)" class="form-control" style="padding: 0.2rem 0.5rem; font-size: 0.85rem;">
            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Preparing" ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
            <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td style="padding: 0.75rem;">
          <button class="btn btn-sm btn-secondary" onclick="UI.openOrderTracking('${o.id}')">View</button>
        </td>
      </tr>
    `).join("");
  },

  updateDashboardOrderStatus(orderId, newStatus) {
    const orders = AppState.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      AppState.saveOrders(orders);
      BackendSync.updateOrderStatusOnBackend(orderId, newStatus);
      this.showToast(`Order #${orderId} marked as ${newStatus}!`, "info");
    }
  },

  addDashboardMenuItem(e) {
    e.preventDefault();
    const name = document.getElementById("new-item-name").value.trim();
    const category = document.getElementById("new-item-category").value;
    const price = parseFloat(document.getElementById("new-item-price").value);
    const restId = parseInt(document.getElementById("new-item-restaurant").value);

    const restaurants = AppState.getRestaurants();
    const targetRest = restaurants.find(r => r.id === restId);
    if (!targetRest) return;

    const newItem = {
      id: Date.now(),
      name: name,
      category: category,
      price: price,
      description: "Freshly prepared chef special made on demand.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80",
      rating: 5.0
    };

    targetRest.menu.push(newItem);
    AppState.saveRestaurants(restaurants);
    this.renderRestaurants();
    this.renderDashboardMenuTable();
    this.showToast(`New item "${name}" added to ${targetRest.name}!`, "success");

    document.getElementById("add-menu-form").reset();
  },

  deleteMenuItem(restId, itemId) {
    const restaurants = AppState.getRestaurants();
    const targetRest = restaurants.find(r => r.id === restId);
    if (!targetRest) return;

    targetRest.menu = targetRest.menu.filter(m => m.id !== itemId);
    AppState.saveRestaurants(restaurants);
    this.renderRestaurants();
    this.renderDashboardMenuTable();
    this.showToast("Menu item removed!", "info");
  },

  setupEventListeners() {
    // Search bar input
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.activeSearch = e.target.value;
        this.renderRestaurants();
      });
    }

    // Modal close triggers
    document.querySelectorAll(".close-btn, .modal-close-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("open"));
      });
    });

    // Close modal when clicking outside of modal card
    document.querySelectorAll(".modal-overlay").forEach(modal => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    });

    // Address selector change in checkout
    const addrSelect = document.getElementById("checkout-address-select");
    const customAddrWrap = document.getElementById("custom-address-wrapper");
    if (addrSelect && customAddrWrap) {
      addrSelect.addEventListener("change", (e) => {
        customAddrWrap.style.display = e.target.value === "new" ? "block" : "none";
      });
    }
  }
};

// Initialize Application once DOM is fully parsed
document.addEventListener("DOMContentLoaded", () => {
  UI.init();
});
