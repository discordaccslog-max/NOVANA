# NOVANA

A simple static storefront for NOVANA, an independent streetwear label.
Plain HTML, CSS and vanilla JavaScript — no build step, no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

Then visit http://localhost:8000

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup — header, hero, shop, about, footer, cart drawer |
| `styles.css` | All styling |
| `products.js` | The product catalogue (name, price, sizes, description, image) |
| `app.js` | Grid rendering, category filters, quick view, cart |
| `images/` | Product photography |

## Editing products

Everything lives in `products.js`. Add or change an entry and the grid,
filters and cart pick it up on reload.

## Notes

The cart is stored in the browser's `localStorage`. Checkout is not wired to a
payment provider — the button shows a notice instead.
