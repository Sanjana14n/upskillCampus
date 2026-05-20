<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My Store</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- NAVBAR -->
<nav class="navbar">
  <div class="nav-brand">🛒 My Store</div>
  <div class="nav-right">
    <span class="nav-user" id="user">Welcome</span>
    <button class="btn-cart" onclick="toggleCart()">
      <span>🛍</span> Cart <span class="cart-badge" id="count">0</span>
    </button>
    <button class="btn-logout" onclick="logout()">Logout</button>
  </div>
</nav>

<div class="layout">

  <!-- SIDEBAR -->
  <aside class="sidebar">
    <p class="sidebar-label">Navigation</p>
    <ul>
      <li class="nav-item active" id="nav-dashboard" onclick="showSection('dashboard')">
        <span class="nav-icon">🏠</span> Dashboard
      </li>
      <li class="nav-item" id="nav-products" onclick="showSection('products')">
        <span class="nav-icon">🛍️</span> Products
      </li>
      <li class="nav-item" id="nav-orders" onclick="showSection('orders')">
        <span class="nav-icon">🧾</span> Orders
      </li>
    </ul>
  </aside>

  <!-- MAIN CONTENT -->
  <main class="content">

    <!-- Dashboard -->
    <section id="dashboardSection">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p class="page-sub">Welcome back! Here's your store at a glance.</p>
      </div>
      <div class="dashboard-cards">
        <div class="dash-card">
          <div class="dash-icon">📦</div>
          <div class="dash-info">
            <span class="dash-label">Products</span>
            <span class="dash-val" id="dash-products">—</span>
          </div>
        </div>
        <div class="dash-card">
          <div class="dash-icon">🧾</div>
          <div class="dash-info">
            <span class="dash-label">Your Orders</span>
            <span class="dash-val" id="dash-orders">—</span>
          </div>
        </div>
        <div class="dash-card">
          <div class="dash-icon">🛒</div>
          <div class="dash-info">
            <span class="dash-label">In Cart</span>
            <span class="dash-val" id="dash-cart">0</span>
          </div>
        </div>
      </div>
      <div class="dashboard-cta">
        <p>Ready to shop?</p>
        <button onclick="showSection('products')">Browse Products →</button>
      </div>
    </section>

    <!-- Products -->
    <section id="productsSection" style="display:none">
      <div class="page-header">
        <h1>Products</h1>
        <p class="page-sub">Browse our collection</p>
      </div>
      <div class="search-wrap">
        <span class="search-icon">🔍</span>
        <input type="text" id="search" placeholder="Search products…" oninput="searchProducts()">
      </div>
      <div class="products" id="products">
        <div class="loading">Loading products…</div>
      </div>
    </section>

    <!-- Orders -->
    <section id="ordersSection" style="display:none">
      <div class="page-header">
        <h1>Your Orders</h1>
        <p class="page-sub">Track what you've purchased</p>
      </div>
      <div id="orders"></div>
    </section>

  </main>
</div>

<!-- CART DRAWER -->
<div class="cart-overlay" id="cartOverlay" onclick="toggleCart()"></div>
<div class="cart-drawer" id="cartDrawer">
  <div class="cart-header">
    <h3>Your Cart</h3>
    <button class="cart-close" onclick="toggleCart()">✕</button>
  </div>
  <div id="cart" class="cart-items"></div>
  <div class="cart-footer">
    <div class="cart-total" id="total">Total: ₹0</div>
    <button class="btn-checkout" onclick="checkout()">Checkout</button>
    <button class="btn-clear" onclick="clearCart()">Clear Cart</button>
  </div>
</div>

<script src="script.js"></script>
</body>
</html>
