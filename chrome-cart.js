/* NOVANA — cart button behaviour on pages without the shop drawer.
   Shows the live count and sends the shopper to the right place. */
document.addEventListener("DOMContentLoaded", function () {
  Cart.load();

  var count = document.getElementById("cartCount");
  var btn = document.getElementById("cartBtn");
  if (!count || !btn) return;

  count.textContent = Cart.count();
  btn.setAttribute("aria-label", Cart.count() === 0
    ? "Cart is empty, go to the shop"
    : "Go to checkout, " + Cart.count() + " item(s) in cart");

  btn.addEventListener("click", function () {
    window.location.href = Cart.count() === 0 ? "index.html" : "checkout.html";
  });
});
