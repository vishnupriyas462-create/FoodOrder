# FoodOrder – Complete Online Food Ordering Platform
**Web Development Internship Project Submission**

---

## 📌 Project Overview
**FoodOrder** is a modern, responsive, and feature-complete online food ordering and delivery web application built using **HTML5, CSS3, and JavaScript**. It follows an appetising Amber/Gold theme (`#F59E0B`, `#FFFFFF`, `#FEF3C7`), featuring responsive card layouts, rich food imagery, real-time simulated order progression, multi-role user workflows, and complete local persistence using browser `localStorage` (no backend or SQL database required).

---

## 🚀 Key Features Implemented

### 1. Homepage & Discovery
- **Hero Section**: Catchy headlines, search bar, active promo announcement banner, and floating visual badges.
- **Search Bar**: Real-time filtering across restaurant names, descriptions, and individual menu item dishes.
- **Food Categories Bar**: Interactive category chips:
  - 🍕 Pizza
  - 🍔 Burgers
  - 🍣 Sushi
  - 🍜 Noodles
  - 🥗 Salads
  - 🍰 Desserts
  - 🍹 Beverages
- **Restaurant Listings**: Rich cards showing category tag, star rating, delivery time, minimum order, and descriptions.

### 2. Restaurant Details & Menu Browsing
- Dynamic restaurant modal with cover photo, badges, and categorized menu filter tabs.
- Detailed menu items with high-resolution food images, item descriptions, prices, and one-click **+ Add to Cart**.
- **Customer Ratings & Reviews**: Interactive 5-star rating selector with review submission and past testimonials.

### 3. Shopping Cart Drawer
- Slide-over cart drawer with quantity increments (`+` / `−`), live subtotal calculation, standard delivery fee ($2.99), and item deletion.
- **Promo Code Engine**: Supports coupon codes with discounts (e.g., `FOOD10`, `GOLD20`, and `INTERN50` for 50% discount).

### 4. Checkout System
- Saved delivery address selection from user profile or custom new address input.
- Multiple payment method options:
  - 💳 Credit Card
  - 📱 UPI / QR Code / PhonePe
  - 🏦 Debit Card
  - 💵 Cash on Delivery
- Generates a unique tracking order number (e.g., `#ORD-729183`).

### 5. Real-Time Order Tracking
- Visual timeline with animated progress nodes:
  - ⏳ **Pending** (Order Placed)
  - 🍳 **Preparing** (Kitchen in progress)
  - 🛵 **Out for Delivery** (Courier on the way)
  - ✅ **Delivered** (Completed)
- Background simulation automatically advances the status every few seconds to demonstrate live updates during evaluations.

### 6. Order History & 1-Click Reordering
- View all completed and in-flight orders with items, dates, and amounts.
- **Reorder Button**: Quickly re-populates the cart with previous order items.

### 7. Customer Profile & Saved Addresses
- Manage profile information (Name, Email, Phone).
- Add and delete multiple delivery addresses.
- Role switcher to test different perspectives.

### 8. Multi-Role Authentication (Customer, Restaurant Owner, Admin)
- Modal with **Sign In** and **Register** views.
- Role-based capabilities (unlocks the **Restaurant Dashboard** for Admin and Restaurant Owner accounts).

### 9. Restaurant Dashboard (Admin & Owner)
- **Menu Management**: Form to add new menu items with custom prices, categories, and restaurant assignments.
- **Inventory Table**: Live list of dishes with instant delete action.
- **Live Platform Orders Table**: Change and manage live order statuses in real time.

### 10. Bonus & Modern Enhancements
- **Dark Mode Toggle**: One-click theme switcher (`☀️` / `🌙`) saved in `localStorage`.
- **Toast Notifications**: Non-intrusive floating alert messages for all user interactions.

---

## 📁 Project Structure
```
FoodOrderSite/
├── index.html        # Main single-page application structure with all modals and views
├── style.css         # Modern styling, Amber/Gold palette, CSS variables, dark theme & animations
├── script.js         # Complete application engine: State, UI, Cart, Checkout, Dashboard & Timers
└── README.md         # Comprehensive project documentation
```

---

## 💻 How to Run the Website Locally

### Direct in Browser:
1. Open the file directly:
   ```text
   C:\Users\ELCOT\.gemini\antigravity\scratch\FoodOrderSite\index.html
   ```
2. Or in Command Prompt:
   ```cmd
   start "" "C:\Users\ELCOT\.gemini\antigravity\scratch\FoodOrderSite\index.html"
   ```

---

## 🌐 Hosting Instructions (Live Website Submission)
This website is 100% static client-side and is ready for instant free hosting:
1. **GitHub Pages**:
   - Push this folder to a GitHub repository.
   - Go to **Settings > Pages > Branch: main / root > Save**.
2. **Netlify / Vercel**:
   - Drag and drop the `FoodOrderSite` folder directly into [Netlify Drop](https://app.netlify.com/drop).
