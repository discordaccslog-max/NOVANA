/* NOVANA — business details and shared page chrome.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  EVERY business detail on this site is read from SITE below. Change a
 *  value here and it updates the header, footer, policy pages, contact
 *  page and checkout at once.
 *
 *  Three fields must be your real, verifiable details before you accept
 *  live payments. They are the ones a card processor checks and a
 *  customer needs in order to reach you. They are marked REPLACE.
 * ─────────────────────────────────────────────────────────────────────
 */
const SITE = {
  name: "NOVANA",
  tagline: "Photography equipment, chosen and tested.",

  // REPLACE — a mailbox you actually monitor.
  email: "support@novana.photo",

  // REPLACE — the legal entity that takes the money. If you trade as a
  // sole proprietor this is your own name, optionally "trading as NOVANA".
  legalName: "NOVANA",

  // REPLACE — your registered business address. A real postal address is
  // required by card network rules and by consumer law in the US, UK and
  // EU. Deliberately left as a marker: a plausible invented address would
  // go live unnoticed, and a wrong one is worse than an obvious gap.
  address: "[REGISTERED BUSINESS ADDRESS — REPLACE BEFORE TAKING PAYMENTS]",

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
  currency: "USD"
};

/* ── shared header and footer ───────────────────────────────────────── */

function navLink(href, label, current) {
  return '<a href="' + href + '"' + (href === current ? ' aria-current="page"' : '') + '>' + label + '</a>';
}

function renderChrome() {
  var page = document.body.getAttribute("data-page") || "";

  var header = document.querySelector("[data-site-header]");
  if (header) {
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

document.addEventListener("DOMContentLoaded", function () {
  renderChrome();
  fillSiteValues();
});
