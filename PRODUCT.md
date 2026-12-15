# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Colombia who reach Lumi mostly from a shared link (WhatsApp, Instagram, Facebook), usually on a phone. Three confirmed jobs:

- **Gift buyers:** looking for a handmade present (birthdays, babies, Christmas, couples).
- **Custom orders:** want a piece made to their idea: their pet, a character, specific colors.
- **Small details:** keychains, keepsakes, or favors for events, often in quantity.

## Product Purpose

A one-page catalog for Lumi, a handmade crochet business in Colombia. It shows what Lumi can make and turns interest into a WhatsApp conversation. Success means a visitor finds a piece (or an idea) they like and opens WhatsApp to order it.

## Positioning

- **Everything is made to order.** Nothing sits in stock; each piece is knitted when someone asks for it.
- **Personalization.** Colors, sizes, and details can change per order.
- **Direct contact.** The buyer talks straight to the person who knits, over WhatsApp, not through a checkout.

## Operating Context

- Ordering happens entirely in WhatsApp. Each product card opens a prefilled message naming the product, sent to the number in `js/productos.js` (`WHATSAPP`).
- No cart, checkout, payment, or accounts on the site.
- The catalog is maintained by hand by a non-technical owner: one line per product in `js/productos.js`; photos in `img/amigurumis/`. That editing flow (described in README.md) must stay simple.

## Capabilities and Constraints

- Static HTML, CSS, and vanilla JavaScript with no build step or dependencies; opens directly from `index.html`. Fonts load from Google Fonts.
- Spanish (Colombia) only; prices in COP via `toLocaleString("es-CO")`.
- A product with `precio: null` shows "Precio a consultar". Today every product is priced this way.
- Single category in use today ("Amigurumis"); the data supports more.
- **Undecided / not yet provided:** the "Sobre Lumi" and "Contacto" sections are empty. Unknown: who is behind Lumi, city, shipping and delivery areas, production times, payment methods, social handles. Do not invent any of these.

## Brand Commitments

- Name: **Lumi**. Tagline in use: "Crochet hecho a mano con amor".
- Voice: warm, simple, plain Spanish, speaking directly to the buyer.
- Existing asset: `img/favicon.svg`.

## Evidence on Hand

- 21 product photos in `img/amigurumis/`. **All are reference photos of other people's work, not pieces knitted by Lumi.** They will be replaced with Lumi's own photos later. The site already says "Las fotos son de referencia"; that disclaimer must stay as long as reference photos are used, and no copy may imply these specific pieces were made by Lumi.
- No testimonials, reviews, order counts, press, or real prices exist. Do not fabricate them.

## Product Principles

1. **WhatsApp is the finish line.** Every path should lead to an easy, prefilled message to Lumi.
2. **Made to order, said honestly.** Be clear that pieces are knitted on request and that current photos are references.
3. **Invite custom ideas.** Customization is a core reason to buy; the site should make asking for one feel welcome, not only ordering catalog items.
4. **Easy for the owner to update.** Adding a product or swapping a photo must stay a one-line edit.
