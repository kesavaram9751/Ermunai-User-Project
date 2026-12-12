# Ermunai Organic Farm Foods — Storefront (HTML/CSS/JS)

Open `index.html` in a browser (or serve the folder: `python3 -m http.server`).

## Pages
index · shop (filters, sort, search, wishlist) · product (`product.html?id=...`) · cart · checkout · about · recipes · contact

## Edit content
- **Products, prices, pack sizes, contact details:** `assets/js/data.js`
  (catalogue is SAMPLE data — replace with the live catalogue; fill phone/WhatsApp/email TODOs)
- **Theme colours & fonts:** top of `assets/css/style.css` (`:root` variables)
- Header, footer, cart drawer and search are injected by `assets/js/app.js` (edit once, applies to all pages).

## Notes for backend integration
- Cart/wishlist use localStorage; swap `addToCart` / checkout submit in `app.js` for your API + Razorpay.
- **Images:** real photography mapped in `assets/js/data.js` (`IMG`, plus per-product/per-category mapping). Change one key to swap a photo everywhere. If any image fails to load, the branded pouch illustration shows instead. See IMAGE-CREDITS.md and IMAGE-PROMPTS.md.
- Coupon `HERITAGE10` and PIN-code delivery check are front-end demos.
