# Store name: clickable prototype

A clickable prototype of a Shopify store that resells La Pradera's Argentine beef, pork and chicken.

This is a design mockup, not a working store:

- Photos are simulated stand-ins made in Canva, not La Pradera product photos.
- Prices, weights, dates and FAQ answers are sample copy to confirm before launch.
- "Store name" is a placeholder for the brand.
- Checkout collects no payment details. On the real store, Shopify hosts checkout.

## Pages

| File | Screen |
| --- | --- |
| `index.html` | Homepage |
| `shop.html` | Shop all, with working category filters |
| `product.html` | Product page (The Asado Box) |
| `cart.html` | Cart with quantity, free-shipping bar and chorizo upsell |
| `checkout.html` | Shopify-style checkout |
| `confirmed.html` | Order confirmed |
| `cut-guide.html` | Argentine cut guide with the cow diagram |
| `asado-guide.html` | Asado guide |

The "Show Shopify labels" button in the corner shows which Shopify section each block maps to.

## View it

Open `index.html` in a browser. No build step or server is needed.

## Version 2 (Dec 13)

- **Product pages:** every product has its own page (`product-<cut>.html`; the Asado Box stays at `product.html`).
- **Cart that remembers:** Add to cart saves to the browser (localStorage), so the cart, checkout summary and header count stay in step across pages. Order confirmed clears it.
- **Build a box:** `box.html` lets shoppers pick 6 to 10 packs with 10% off the box.
- **Brand options:** `brand.html` shows three name and logo directions. Koty chose Corte & Leña on Dec 13, and it now replaces the "Store name" placeholder.
- **Spanish:** the Español button in the header switches every page to Spanish and remembers the choice. Translations live in `es.js`.

## For the client presentation

- `present.html`: short presentation (research, brand, page map, next steps)
- `plan.html`: Shopify build plan with apps and monthly costs
- **Demo mode** button (bottom right) hides the mockup notes while presenting
