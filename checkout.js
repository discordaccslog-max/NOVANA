/* NOVANA — multi-step checkout.
   Steps are validated one at a time; nothing leaves the browser. */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };

  var STEPS = [
    { key: "contact",  label: "Contact" },
    { key: "shipping", label: "Shipping" },
    { key: "billing",  label: "Billing" },
    { key: "review",   label: "Review" },
    { key: "payment",  label: "Payment" }
  ];

  var COUNTRIES = [
    "United States", "Canada", "United Kingdom", "Ireland", "Australia",
    "New Zealand", "Germany", "France", "Netherlands", "Belgium", "Spain",
    "Italy", "Portugal", "Austria", "Switzerland", "Denmark", "Sweden",
    "Norway", "Finland", "Poland", "Czechia", "Japan", "Singapore"
  ];

  var currentStep = "contact";
  var furthest = 0;

  /* ---------- validation ---------- */

  function setError(input, message) {
    var field = input.closest(".field") || input.parentNode;
    var existing = field.querySelector(".err");
    if (existing) existing.remove();

    if (message) {
      input.setAttribute("aria-invalid", "true");
      var span = document.createElement("span");
      span.className = "err";
      span.textContent = message;
      field.appendChild(span);
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function requireValue(id, message) {
    var el = $(id);
    var ok = el.value.trim() !== "";
    setError(el, ok ? null : (message || "This field is required."));
    return ok;
  }

  function requireEmail(id) {
    var el = $(id);
    var v = el.value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    setError(el, ok ? null : (v === "" ? "Enter your email address." : "Enter a valid email address."));
    return ok;
  }

  function requirePhone(id) {
    var el = $(id);
    var v = el.value.trim();
    var digits = v.replace(/[^0-9]/g, "");
    var ok = digits.length >= 7 && digits.length <= 15;
    setError(el, ok ? null : (v === "" ? "Enter a phone number." : "Enter a valid phone number."));
    return ok;
  }

  function validate(step) {
    if (step === "contact") {
      var a = requireEmail("email");
      var b = requirePhone("phone");
      return a && b;
    }

    if (step === "shipping") {
      var ids = ["ship-first", "ship-last", "ship-line1", "ship-city", "ship-state", "ship-zip", "ship-country"];
      return ids.map(function (id) { return requireValue(id); }).every(Boolean);
    }

    if (step === "billing") {
      if ($("same-as-shipping").checked) return true;
      var b2 = ["bill-first", "bill-last", "bill-line1", "bill-city", "bill-state", "bill-zip", "bill-country"];
      return b2.map(function (id) { return requireValue(id); }).every(Boolean);
    }

    if (step === "review") {
      var agreed = $("agree").checked;
      $("agree-err").hidden = agreed;
      return agreed;
    }

    return true;
  }

  /* ---------- navigation ---------- */

  function indexOf(key) {
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].key === key) return i;
    return 0;
  }

  function show(key) {
    STEPS.forEach(function (s) {
      $("step-" + s.key).hidden = s.key !== key;
    });
    currentStep = key;
    furthest = Math.max(furthest, indexOf(key));
    if (key === "review") fillReview();
    renderSteps();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSteps() {
    var nav = $("steps");
    nav.innerHTML = "";
    var now = indexOf(currentStep);

    STEPS.forEach(function (s, i) {
      var pip = document.createElement(i <= furthest ? "button" : "span");
      pip.className = "step-pip" + (i === now ? " active" : (i < now ? " done" : ""));
      if (i <= furthest) {
        pip.type = "button";
        pip.addEventListener("click", function () {
          if (i <= now || validateUpTo(i)) show(s.key);
        });
      }
      var num = document.createElement("span");
      num.className = "num";
      num.textContent = String(i + 1);
      pip.appendChild(num);
      pip.appendChild(document.createTextNode(s.label));
      nav.appendChild(pip);
    });
  }

  function validateUpTo(target) {
    for (var i = 0; i < target; i++) {
      if (!validate(STEPS[i].key)) { show(STEPS[i].key); return false; }
    }
    return true;
  }

  /* ---------- review ---------- */

  function shipAddress() {
    var parts = [
      [$("ship-first").value.trim(), $("ship-last").value.trim()].filter(Boolean).join(" "),
      $("ship-company").value.trim(),
      $("ship-line1").value.trim(),
      $("ship-line2").value.trim(),
      [$("ship-city").value.trim(), $("ship-state").value.trim(), $("ship-zip").value.trim()].filter(Boolean).join(", "),
      $("ship-country").value
    ];
    return parts.filter(Boolean).join("\n");
  }

  function billAddress() {
    if ($("same-as-shipping").checked) return "Same as shipping address";
    var parts = [
      [$("bill-first").value.trim(), $("bill-last").value.trim()].filter(Boolean).join(" "),
      $("bill-line1").value.trim(),
      $("bill-line2").value.trim(),
      [$("bill-city").value.trim(), $("bill-state").value.trim(), $("bill-zip").value.trim()].filter(Boolean).join(", "),
      $("bill-country").value
    ];
    return parts.filter(Boolean).join("\n");
  }

  function fillReview() {
    var contact = $("email").value.trim() + "\n" + $("phone").value.trim();
    $("rev-contact").textContent = contact;
    $("rev-contact").style.whiteSpace = "pre-line";

    $("rev-shipping").textContent = shipAddress();
    $("rev-shipping").style.whiteSpace = "pre-line";

    $("rev-billing").textContent = billAddress();
    $("rev-billing").style.whiteSpace = "pre-line";

    $("rev-items").textContent = Cart.all().map(function (it) {
      return it.qty + " × " + it.name + " — " + Cart.money(it.price * it.qty);
    }).join("\n");
    $("rev-items").style.whiteSpace = "pre-line";
  }

  /* ---------- summary ---------- */

  function renderSummary() {
    var items = Cart.all();
    var box = $("sum-items");
    box.innerHTML = "";

    items.forEach(function (it) {
      var row = document.createElement("div");
      row.className = "sum-row";

      var img = document.createElement("img");
      img.src = it.image;
      img.alt = it.name;

      var mid = document.createElement("div");
      var n = document.createElement("div");
      n.className = "n";
      n.textContent = it.name;
      var q = document.createElement("div");
      q.className = "q";
      q.textContent = "Qty " + it.qty;
      mid.appendChild(n); mid.appendChild(q);

      var p = document.createElement("div");
      p.className = "p";
      p.textContent = Cart.money(it.price * it.qty);

      row.appendChild(img); row.appendChild(mid); row.appendChild(p);
      box.appendChild(row);
    });

    // The shared header is rendered by site.js and has no drawer here,
    // so keep its badge in step with the summary.
    var badge = $("cartCount");
    if (badge) badge.textContent = Cart.count();

    var ship = Cart.shipping();
    $("sum-subtotal").textContent = Cart.money(Cart.subtotal());
    $("sum-shipping").textContent = items.length === 0 ? "—" : (ship === 0 ? "Free" : Cart.money(ship));
    $("sum-total").textContent = Cart.money(Cart.total());

    // Shown on the disabled placeholder pay button, for layout only.
    var payTotal = $("pay-total");
    if (payTotal) payTotal.textContent = Cart.money(Cart.total());
    $("sum-note").textContent =
      "Dispatched within " + SITE.dispatchTime + ". " +
      SITE.returnDays + "-day returns. Sales tax, and any import duty outside the United States, " +
      "is added at the payment step.";
  }

  /* ---------- start ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    Cart.load();

    if (Cart.count() === 0) {
      document.querySelector(".checkout").innerHTML =
        '<div class="panel" style="grid-column:1/-1;text-align:center">' +
          '<h2>Your cart is empty</h2>' +
          '<p class="sub" style="margin-bottom:22px">Add some equipment before checking out.</p>' +
          '<a class="btn" href="index.html">Browse the range</a>' +
        '</div>';
      return;
    }

    [$("ship-country"), $("bill-country")].forEach(function (sel) {
      COUNTRIES.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        sel.appendChild(opt);
      });
      sel.value = "United States";
    });

    $("same-as-shipping").addEventListener("change", function () {
      $("billing-fields").hidden = this.checked;
    });

    document.addEventListener("click", function (e) {
      var next = e.target.getAttribute && e.target.getAttribute("data-next");
      var back = e.target.getAttribute && e.target.getAttribute("data-back");
      if (next && validate(currentStep)) show(next);
      if (back) show(back);
    });

    $("agree").addEventListener("change", function () {
      if (this.checked) $("agree-err").hidden = true;
    });

    // On this page the cart button goes back to the shop to add more.
    var cartBtn = $("cartBtn");
    if (cartBtn) {
      cartBtn.setAttribute("aria-label", "Back to the shop");
      cartBtn.addEventListener("click", function () { window.location.href = "index.html"; });
    }

    renderSummary();
    show("contact");
  });
})();
