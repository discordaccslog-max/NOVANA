# NOVANA

A static storefront for NOVANA, a photography equipment shop.
Plain HTML, CSS and vanilla JavaScript — no build step, no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

Then visit http://localhost:8000

## Before taking real payments

Three values in `site.js` must be replaced with your real details. They are
marked `REPLACE` in that file. Card networks require a real postal address and
a monitored contact address, and the policy pages read from these values:

| Field | What it must be |
| --- | --- |
| `SITE.email` | A mailbox you actually monitor |
| `SITE.legalName` | The legal entity that receives the money |
| `SITE.address` | Your registered business address |

The address is deliberately left as a visible marker rather than a plausible
invented address, so it cannot go live unnoticed.

Payment is not wired to any provider. The checkout collects contact, shipping
and billing details, then stops at a payment step that states plainly that no
card details are taken and nothing is charged.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home and shop — hero, product grid, detail modal, cart drawer |
| `checkout.html` | Five-step checkout: contact, shipping, billing, review, payment |
| `returns.html` `shipping.html` `privacy.html` `terms.html` `contact.html` | Policy and contact pages |
| `site.js` | Business details, shared header and footer, policy value filling |
| `products.js` | The catalogue — name, price, specifications, what's in the box |
| `cart.js` | Cart state and totals, shared by the shop and the checkout |
| `app.js` | Shop page behaviour |
| `checkout.js` | Checkout steps and validation |
| `chrome-cart.js` | Cart button on pages without the drawer |
| `images/` | Product photography |

## Editing the catalogue

Everything is in `products.js`. The `id` doubles as the image filename stem,
so a product with `id: "lumen-p1-led-panel"` expects
`images/lumen-p1-led-panel.jpg`. Add or change an entry and the grid, the
category filters, the cart and the checkout all pick it up on reload.

## Shipping and returns settings

`SITE.freeShippingOver`, `SITE.flatShipping`, `SITE.returnDays` and
`SITE.warrantyYears` in `site.js` drive both the checkout maths and the wording
on the policy pages, so the two can never drift apart.

## Notes

The cart lives in the browser's `localStorage`. On load it is checked against
the catalogue: items that no longer exist are dropped, and name, price and
image are re-read from `products.js`, so a stale price can never be charged.
