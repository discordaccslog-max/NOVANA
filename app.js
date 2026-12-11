/* NOVANA — shop page: grid, filters, product detail, cart drawer. */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var grid, filters, overlay, modal, cartEl, toastEl;
  var current = null, toastTimer = null;

  function text(tag, cls, value) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  }

  /* ---------- grid ---------- */
  function renderGrid(category) {
    var list = category === "All"
      ? PRODUCTS
      : PRODUCTS.filter(function (p) { return p.category === category; });

    grid.innerHTML = "";

    list.forEach(function (p) {
      var card = document.createElement("button");
      card.className = "card";
      card.type = "button";
      card.setAttribute("aria-label", "View details for " + p.name);

      var wrap = text("div", "card-img");
      var img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      wrap.appendChild(img);

      card.appendChild(wrap);
      card.appendChild(text("p", "card-cat", p.category));
      card.appendChild(text("p", "card-name", p.name));
      card.appendChild(text("p", "card-blurb", p.blurb));
      card.appendChild(text("p", "card-price", Cart.money(p.price)));

      card.addEventListener("click", function () { openModal(p); });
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
      b.type = "button";
      b.textContent = c;
      if (i === 0) b.className = "active";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(filters.children, function (el) { el.className = ""; });
        b.className = "active";
        renderGrid(c);
      });
      filters.appendChild(b);
    });
  }

  /* ---------- product detail ---------- */
  function openModal(p) {
    current = p;

    $("modalImg").src = p.image;
    $("modalImg").alt = p.name;
    $("modalCat").textContent = p.category;
    $("modalTitle").textContent = p.name;
    $("modalPrice").textContent = Cart.money(p.price);
    $("modalDesc").textContent = p.desc;

    var specs = $("modalSpecs");
    specs.innerHTML = "";
    p.specs.forEach(function (pair) {
      var tr = document.createElement("tr");
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = pair[0];
      tr.appendChild(th);
      tr.appendChild(text("td", null, pair[1]));
      specs.appendChild(tr);
    });

    var box = $("modalInBox");
    box.innerHTML = "";
    p.inBox.forEach(function (line) { box.appendChild(text("li", null, line)); });

    modal.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    if (!cartEl.classList.contains("open")) release();
  }

  function release() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------- cart drawer ---------- */
  function renderCart() {
    var items = Cart.all();
    var box = $("cartItems");
    box.innerHTML = "";

    $("cartCount").textContent = Cart.count();
    $("cartTotal").textContent = Cart.money(Cart.subtotal());
    $("checkoutBtn").setAttribute("aria-disabled", items.length === 0 ? "true" : "false");
    $("checkoutBtn").style.pointerEvents = items.length === 0 ? "none" : "";
    $("checkoutBtn").style.opacity = items.length === 0 ? ".45" : "";

    var remaining = SITE.freeShippingOver - Cart.subtotal();
    $("cartShipNote").textContent = items.length === 0
      ? "Shipping calculated at checkout."
      : (remaining > 0
          ? "Add " + Cart.money(remaining) + " for free shipping."
          : "Your order ships free.");

    if (items.length === 0) {
      box.appendChild(text("p", "cart-empty", "Your cart is empty."));
      return;
    }

    items.forEach(function (it) {
      var row = text("div", "cart-row");

      var img = document.createElement("img");
      img.src = it.image;
      img.alt = it.name;

      var mid = document.createElement("div");
      mid.appendChild(text("div", "n", it.name));

      var qty = text("div", "qty");
      var minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", "Decrease quantity of " + it.name);
      var num = text("span", null, it.qty);
      var plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "Increase quantity of " + it.name);

      minus.addEventListener("click", function () { Cart.setQty(it.id, it.qty - 1); renderCart(); });
      plus.addEventListener("click", function () { Cart.setQty(it.id, it.qty + 1); renderCart(); });

      qty.appendChild(minus); qty.appendChild(num); qty.appendChild(plus);
      mid.appendChild(qty);

      row.appendChild(img);
      row.appendChild(mid);
      row.appendChild(text("div", "p", Cart.money(it.price * it.qty)));
      box.appendChild(row);
    });
  }

  function openCart() {
    cartEl.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    cartEl.classList.remove("open");
    if (!modal.classList.contains("open")) release();
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ---------- start ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    grid = $("grid"); filters = $("filters"); overlay = $("overlay");
    modal = $("modal"); cartEl = $("cart"); toastEl = $("toast");

    Cart.load();

    renderFilters();
    renderGrid("All");
    renderCart();

    $("modalClose").addEventListener("click", closeModal);
    $("cartClose").addEventListener("click", closeCart);
    $("cartBtn").addEventListener("click", openCart);
    overlay.addEventListener("click", function () { closeModal(); closeCart(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); closeCart(); }
    });

    $("modalAdd").addEventListener("click", function () {
      if (!current) return;
      Cart.add(current.id, 1);
      renderCart();
      toast(current.name + " added to cart");
      closeModal();
      openCart();
    });
  });
})();
