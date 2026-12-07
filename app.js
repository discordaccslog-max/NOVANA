/* NOVANA storefront */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return "$" + n.toFixed(2); };

  var grid = $("grid");
  var filters = $("filters");
  var overlay = $("overlay");
  var modal = $("modal");
  var cartEl = $("cart");
  var toastEl = $("toast");

  var cart = [];
  var current = null;        // product open in the modal
  var currentSize = null;
  var toastTimer = null;

  /* ---------- storage ---------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem("novana-cart");
      cart = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(cart)) cart = [];
    } catch (e) { cart = []; }

    // Drop saved items for products no longer in the catalogue, so a
    // discontinued piece can't sit in an old cart with a dead image.
    var before = cart.length;
    cart = cart.filter(function (it) {
      return PRODUCTS.some(function (p) { return p.id === it.id; });
    });
    if (cart.length !== before) saveCart();
  }
  function saveCart() {
    try { localStorage.setItem("novana-cart", JSON.stringify(cart)); } catch (e) {}
  }

  /* ---------- product grid ---------- */
  function renderGrid(category) {
    var list = category === "All"
      ? PRODUCTS
      : PRODUCTS.filter(function (p) { return p.category === category; });

    grid.innerHTML = "";

    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "View " + p.name);

      var imgWrap = document.createElement("div");
      imgWrap.className = "card-img";

      var img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      imgWrap.appendChild(img);

      var quick = document.createElement("div");
      quick.className = "quick";
      quick.textContent = "Quick view";
      imgWrap.appendChild(quick);

      var body = document.createElement("div");
      body.className = "card-body";

      var left = document.createElement("div");
      var name = document.createElement("div");
      name.className = "card-name";
      name.textContent = p.name;
      var cat = document.createElement("div");
      cat.className = "card-cat";
      cat.textContent = p.category;
      left.appendChild(name);
      left.appendChild(cat);

      var price = document.createElement("div");
      price.className = "card-price";
      price.textContent = money(p.price);

      body.appendChild(left);
      body.appendChild(price);

      card.appendChild(imgWrap);
      card.appendChild(body);

      card.addEventListener("click", function () { openModal(p); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(p); }
      });

      grid.appendChild(card);
    });
  }

  function renderFilters() {
    var cats = ["All"];
    PRODUCTS.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });

    cats.forEach(function (c, i) {
      var b = document.createElement("button");
      b.textContent = c;
      if (i === 0) b.className = "active";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(filters.children, function (el) {
          el.className = "";
        });
        b.className = "active";
        renderGrid(c);
      });
      filters.appendChild(b);
    });
  }

  /* ---------- modal ---------- */
  function openModal(p) {
    current = p;
    currentSize = p.sizes[0];

    $("modalImg").src = p.image;
    $("modalImg").alt = p.name;
    $("modalCat").textContent = p.category;
    $("modalTitle").textContent = p.name;
    $("modalPrice").textContent = money(p.price);
    $("modalDesc").textContent = p.desc;

    // A product with a Whop listing checks out there — Whop takes the size
    // and the payment, so the on-site size picker would only ask twice.
    var external = Boolean(p.buyUrl);
    $("modalSizeLabel").hidden = external;
    $("modalSizes").hidden = external;
    $("modalAdd").textContent = external ? "Buy now on Whop" : "Add to cart";

    var box = $("modalSizes");
    box.innerHTML = "";
    p.sizes.forEach(function (s, i) {
      var b = document.createElement("button");
      b.textContent = s;
      if (i === 0) b.className = "active";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(box.children, function (el) { el.className = ""; });
        b.className = "active";
        currentSize = s;
      });
      box.appendChild(b);
    });

    modal.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    if (!cartEl.classList.contains("open")) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  /* ---------- cart ---------- */
  function addToCart(p, size) {
    var existing = null;
    cart.forEach(function (it) {
      if (it.id === p.id && it.size === size) existing = it;
    });
    if (existing) existing.qty += 1;
    else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, size: size, qty: 1 });

    saveCart();
    renderCart();
    toast(p.name + " added to cart");
  }

  function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function renderCart() {
    var items = $("cartItems");
    items.innerHTML = "";

    var count = 0, total = 0;
    cart.forEach(function (it) { count += it.qty; total += it.price * it.qty; });

    $("cartCount").textContent = count;
    $("cartTotal").textContent = money(total);
    $("checkoutBtn").disabled = cart.length === 0;

    if (cart.length === 0) {
      var empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = "Your cart is empty.";
      items.appendChild(empty);
      return;
    }

    cart.forEach(function (it, i) {
      var row = document.createElement("div");
      row.className = "cart-row";

      var img = document.createElement("img");
      img.src = it.image;
      img.alt = it.name;

      var mid = document.createElement("div");
      var n = document.createElement("div");
      n.className = "n";
      n.textContent = it.name;
      var s = document.createElement("div");
      s.className = "s";
      s.textContent = "Size " + it.size;

      var qty = document.createElement("div");
      qty.className = "qty";
      var minus = document.createElement("button");
      minus.textContent = "−";
      minus.setAttribute("aria-label", "Decrease quantity");
      var num = document.createElement("span");
      num.textContent = it.qty;
      var plus = document.createElement("button");
      plus.textContent = "+";
      plus.setAttribute("aria-label", "Increase quantity");
      minus.addEventListener("click", function () { changeQty(i, -1); });
      plus.addEventListener("click", function () { changeQty(i, 1); });
      qty.appendChild(minus);
      qty.appendChild(num);
      qty.appendChild(plus);

      mid.appendChild(n);
      mid.appendChild(s);
      mid.appendChild(qty);

      var p = document.createElement("div");
      p.className = "p";
      p.textContent = money(it.price * it.qty);

      row.appendChild(img);
      row.appendChild(mid);
      row.appendChild(p);
      items.appendChild(row);
    });
  }

  function openCart() {
    cartEl.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    cartEl.classList.remove("open");
    if (!modal.classList.contains("open")) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ---------- wiring ---------- */
  $("modalClose").addEventListener("click", closeModal);
  $("cartClose").addEventListener("click", closeCart);
  $("cartBtn").addEventListener("click", openCart);

  overlay.addEventListener("click", function () { closeModal(); closeCart(); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); closeCart(); }
  });

  $("modalAdd").addEventListener("click", function () {
    if (!current) return;
    if (current.buyUrl) {
      window.open(current.buyUrl, "_blank", "noopener,noreferrer");
      return;
    }
    addToCart(current, currentSize);
    closeModal();
    openCart();
  });

  $("checkoutBtn").addEventListener("click", function () {
    toast("Checkout isn't connected yet.");
  });

  loadCart();
  renderFilters();
  renderGrid("All");
  renderCart();
})();
