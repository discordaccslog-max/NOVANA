/* NOVANA — cart state, shared by the shop and the checkout.
   Stored in localStorage under one key; totals are derived here so the
   drawer and the checkout summary can never disagree. */
var Cart = (function () {
  "use strict";

  var KEY = "novana-cart";
  var items = [];

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      items = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items)) items = [];
    } catch (e) { items = []; }

    // Drop anything no longer in the catalogue, and re-read name, price
    // and image from it, so a price change here is never charged stale.
    var before = JSON.stringify(items);
    items = items.reduce(function (keep, it) {
      var p = null;
      PRODUCTS.forEach(function (c) { if (c.id === it.id) p = c; });
      if (!p) return keep;
      var qty = Math.max(1, Math.min(99, parseInt(it.qty, 10) || 1));
      keep.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty: qty });
      return keep;
    }, []);
    if (JSON.stringify(items) !== before) save();

    return items;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
  }

  function all() { return items.slice(); }

  function count() {
    return items.reduce(function (n, it) { return n + it.qty; }, 0);
  }

  function subtotal() {
    return round(items.reduce(function (n, it) { return n + it.price * it.qty; }, 0));
  }

  function shipping() {
    if (items.length === 0) return 0;
    return subtotal() >= SITE.freeShippingOver ? 0 : SITE.flatShipping;
  }

  function total() { return round(subtotal() + shipping()); }

  function round(n) { return Math.round(n * 100) / 100; }

  function add(id, qty) {
    var p = null;
    PRODUCTS.forEach(function (c) { if (c.id === id) p = c; });
    if (!p) return false;

    var existing = null;
    items.forEach(function (it) { if (it.id === id) existing = it; });

    if (existing) existing.qty = Math.min(99, existing.qty + (qty || 1));
    else items.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty: qty || 1 });

    save();
    return true;
  }

  function setQty(id, qty) {
    items = items.reduce(function (keep, it) {
      if (it.id !== id) { keep.push(it); return keep; }
      var q = Math.min(99, qty);
      if (q > 0) { it.qty = q; keep.push(it); }
      return keep;
    }, []);
    save();
  }

  function clear() { items = []; save(); }

  function money(n) {
    return "$" + Number(n).toFixed(2);
  }

  return {
    load: load, all: all, count: count,
    subtotal: subtotal, shipping: shipping, total: total,
    add: add, setQty: setQty, clear: clear, money: money
  };
})();
