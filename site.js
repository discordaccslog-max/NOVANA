/* NOVANA — business details and shared page chrome.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  EVERY business detail on this site is read from SITE below. Change a
 *  value here and it updates the header, footer, policy pages, contact
 *  page and checkout at once.
 *
 *  email, legalName and address are the details a card processor checks
 *  and a customer needs in order to reach you. They are set to real
 *  values. If any of them changes, change it here and the whole site
 *  follows.
 * ─────────────────────────────────────────────────────────────────────
 */
const SITE = {
  name: "NOVANA",
  tagline: "Photography equipment, chosen and tested.",

  email: "fuusefnshop@gmail.com",

  legalName: "NOVANA",

  address: "111 E Pigeon Plum Dr, Apt 102, Jupiter, FL 33458, United States",

  supportHours: "Monday to Friday, 9am – 5pm Eastern Time",
  responseTime: "one business day",

  // Governing law for the Terms. Change if you are not incorporated in
  // the United States.
  jurisdiction: "the State of Florida, United States",

  returnDays: 30,
  warrantyYears: 2,
  freeShippingOver: 75,
  flatShipping: 6.95,
  dispatchTime: "one business day",
  currency: "USD",

  // Card brands shown as "We accept" marks in the footer, cart and
  // checkout. Each key needs images/cards/<key>.svg. When a payment
  // provider is connected, keep this list to the brands it accepts.
  cardBrands: [
    { key: "visa",       name: "Visa" },
    { key: "mastercard", name: "Mastercard" },
    { key: "amex",       name: "American Express" },
    { key: "discover",   name: "Discover" }
  ]
};

/* ── card brand marks ───────────────────────────────────────────────── */

function cardBrandsHTML(extraClass) {
  var names = SITE.cardBrands.map(function (b) { return b.name; }).join(", ");
  return '<ul class="card-brands' + (extraClass ? " " + extraClass : "") +
      '" aria-label="Cards we accept: ' + names + '">' +
    SITE.cardBrands.map(function (b) {
      return '<li><img src="images/cards/' + b.key + '.svg" alt="' + b.name +
        '" title="' + b.name + '" width="38" height="24" loading="lazy"></li>';
    }).join("") +
  '</ul>';
}

var LOCK_ICON =
  '<svg class="lock" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 4 15h8a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 12 6h-.5V4.5A3.5 3.5 0 0 0 8 1zm2 5H6V4.5a2 2 0 1 1 4 0V6zm-2 3a1.25 1.25 0 0 1 .75 2.25V12.5h-1.5v-1.25A1.25 1.25 0 0 1 8 9z"/>' +
  '</svg>';

/* ── shared header and footer ───────────────────────────────────────── */

function navLink(href, label, current) {
  return '<a href="' + href + '"' + (href === current ? ' aria-current="page"' : '') + '>' + label + '</a>';
}

function renderChrome() {
  var page = document.body.getAttribute("data-page") || "";

  var header = document.querySelector("[data-site-header]");
  if (header && header.getAttribute("data-site-header") === "secure") {
    // Checkout: a focused header with no store navigation, so the only
    // ways out are an explicit "back to shop" or finishing the order.
    header.innerHTML =
      '<div class="wrap header-inner">' +
        '<a href="index.html" class="logo">' + SITE.name + '</a>' +
        '<span class="secure-badge">' + LOCK_ICON + 'Secure checkout</span>' +
        '<a class="back-link" href="index.html">&larr; Back to shop</a>' +
      '</div>';
  } else if (header) {
    header.innerHTML =
      '<div class="wrap header-inner">' +
        '<a href="index.html" class="logo">' + SITE.name + '</a>' +
        '<nav class="nav">' +
          navLink("index.html", "Shop", page) +
          navLink("shipping.html", "Shipping", page) +
          navLink("returns.html", "Returns", page) +
          navLink("contact.html", "Contact", page) +
        '</nav>' +
        '<button class="cart-btn" id="cartBtn" aria-label="Open cart">' +
          '<span>Cart</span> <span class="cart-count" id="cartCount">0</span>' +
        '</button>' +
      '</div>';
  }

  var footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap footer-inner">' +
        '<div class="footer-col">' +
          '<p class="logo">' + SITE.name + '</p>' +
          '<p class="muted">' + SITE.tagline + '</p>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Customer care</h4>' +
          '<a href="shipping.html">Shipping</a>' +
          '<a href="returns.html">Returns &amp; refunds</a>' +
          '<a href="contact.html">Contact us</a>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Legal</h4>' +
          '<a href="terms.html">Terms of service</a>' +
          '<a href="privacy.html">Privacy policy</a>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Reach us</h4>' +
          '<p class="muted"><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></p>' +
          '<p class="muted">' + SITE.supportHours + '</p>' +
          '<p class="muted address">' + SITE.address + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="wrap footer-pay">' +
        '<span class="footer-pay-label">We accept</span>' + cardBrandsHTML() +
      '</div>' +
      '<p class="copyright">© ' + new Date().getFullYear() + ' ' + SITE.legalName +
        '. All rights reserved. Prices in ' + SITE.currency + '.</p>';
  }
}

/* ── fill SITE values into page copy ────────────────────────────────
   Any element marked data-site-<key> gets the matching value, so the
   policy pages never hold a second copy of a business detail. On an
   <a> the email key also sets a working mailto: href. */
function fillSiteValues() {
  var map = {
    "data-site-email": SITE.email,
    "data-site-legal": SITE.legalName,
    "data-site-address": SITE.address,
    "data-site-hours": SITE.supportHours,
    "data-site-response": SITE.responseTime,
    "data-site-dispatch": SITE.dispatchTime,
    "data-site-jurisdiction": SITE.jurisdiction,
    "data-site-returndays": String(SITE.returnDays),
    "data-site-warranty": String(SITE.warrantyYears),
    "data-site-freeship": "$" + SITE.freeShippingOver.toFixed(2),
    "data-site-flatship": "$" + SITE.flatShipping.toFixed(2)
  };

  Object.keys(map).forEach(function (attr) {
    var nodes = document.querySelectorAll("[" + attr + "]");
    Array.prototype.forEach.call(nodes, function (el) {
      el.textContent = map[attr];
      if (attr === "data-site-email" && el.tagName === "A") {
        el.href = "mailto:" + SITE.email;
      }
    });
  });
}

/* Any element marked data-card-brands gets the row of card marks. */
function fillCardBrands() {
  var nodes = document.querySelectorAll("[data-card-brands]");
  Array.prototype.forEach.call(nodes, function (el) {
    el.innerHTML = cardBrandsHTML(el.getAttribute("data-card-brands"));
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderChrome();
  fillSiteValues();
  fillCardBrands();
});
