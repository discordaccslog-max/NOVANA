# NOVANA

A static storefront for NOVANA, a photography equipment shop.
Plain HTML, CSS and vanilla JavaScript — no build step, no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

Then visit http://localhost:8000

## Business details

Three values in `site.js` are the ones a card processor checks and a customer
needs in order to reach you. All three are set. The header, footer, contact
page and all four policy pages read from them, so change a value here and the
whole site follows:

| Field | Current value |
| --- | --- |
| `SITE.email` | fuusefnshop@gmail.com |
| `SITE.legalName` | NOVANA |
| `SITE.address` | 111 E Pigeon Plum Dr, Apt 102, Jupiter, FL 33458 |

The support address is published on the contact page and in the returns,
shipping, privacy and terms pages as the route for returns, complaints and
data requests, so it needs to be a mailbox that is actually read.

## Before taking real payments

Payment is not wired to any provider. The checkout collects contact, shipping
and billing details, then stops at a payment step that states plainly that no
card details are taken and nothing is charged.

The card fields on the payment step are disabled placeholders that lay out
the page. When a provider is connected, replace them with the provider's own
hosted card fields rather than enabling these inputs, so card numbers never
pass through this site's code.

## Card brand logos

Visa, Mastercard, American Express and Discover marks appear in the footer of
every page, under "Add to cart" in the product detail view, under the cart
drawer's checkout button, on the first (contact) and last (payment) checkout
steps and in the checkout's order summary. The list lives in `SITE.cardBrands` in `site.js`
and each entry uses `images/cards/<key>.svg`. Once a provider is connected,
trim the list to the brands it actually accepts for your account.

## Secure checkout page

`checkout.html` uses a focused header (logo, a "Secure checkout" badge and a
link back to the shop) instead of the store navigation. The order summary
carries a secure checkout box with returns, warranty and contact points. Its
line about an encrypted connection only appears when the page is served over
HTTPS, so it is never claimed on a plain-HTTP copy.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home and shop — hero, product grid, detail modal, cart drawer |
| `checkout.html` | Secure five-step checkout: contact, shipping, billing, review, payment |
| `returns.html` `shipping.html` `privacy.html` `terms.html` `contact.html` | Policy and contact pages |
| `site.js` | Business details, shared header and footer, policy value filling |
| `products.js` | The catalogue — name, price, specifications, what's in the box |
| `cart.js` | Cart state and totals, shared by the shop and the checkout |
| `app.js` | Shop page behaviour |
| `checkout.js` | Checkout steps and validation |
| `chrome-cart.js` | Cart button on pages without the drawer |
| `images/` | Product photography |
| `images/cards/` | Card brand marks used by `SITE.cardBrands` |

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
